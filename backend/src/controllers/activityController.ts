import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class ActivityController {
  async getActivities(userId: string, limit: number = 100, offset: number = 0) {
    const activities = await prisma.activity.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });

    return activities;
  }

  async getActivityStats(userId: string) {
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Total events
    const totalEvents = await prisma.activity.count({
      where: { userId },
    });

    // Events today
    const eventsToday = await prisma.activity.count({
      where: {
        userId,
        createdAt: { gte: oneDayAgo },
      },
    });

    // Events this week
    const eventsThisWeek = await prisma.activity.count({
      where: {
        userId,
        createdAt: { gte: oneWeekAgo },
      },
    });

    // Most visited sites
    const activities = await prisma.activity.findMany({
      where: {
        userId,
        type: { in: ['page_load', 'tab_change'] },
      },
      select: { url: true },
    });

    const urlCounts = activities.reduce((acc: any, activity) => {
      try {
        const domain = new URL(activity.url).hostname;
        acc[domain] = (acc[domain] || 0) + 1;
      } catch (e) {
        // Invalid URL, skip
      }
      return acc;
    }, {});

    const topSites = Object.entries(urlCounts)
      .sort((a: any, b: any) => b[1] - a[1])
      .slice(0, 10)
      .map(([domain, count]) => ({ domain, count }));

    // Activity by type
    const activityByType = await prisma.activity.groupBy({
      by: ['type'],
      where: { userId },
      _count: true,
    });

    return {
      totalEvents,
      eventsToday,
      eventsThisWeek,
      topSites,
      activityByType: activityByType.map((item) => ({
        type: item.type,
        count: item._count,
      })),
    };
  }
}

export const activityController = new ActivityController();
