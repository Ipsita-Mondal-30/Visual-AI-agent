import { PrismaClient } from '@prisma/client';
import { aiService } from '../services/aiService';

const prisma = new PrismaClient();

export class SummaryController {
  async generateSummary(userId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Get activities
    const activities = await prisma.activity.findMany({
      where: {
        userId,
        createdAt: { gte: startDate },
      },
      orderBy: { createdAt: 'desc' },
    });

    // Get screenshots with AI descriptions
    const screenshots = await prisma.screenshot.findMany({
      where: {
        userId,
        createdAt: { gte: startDate },
        aiDescription: { not: null },
      },
      orderBy: { createdAt: 'desc' },
      take: 20, // Limit to recent screenshots
    });

    // Generate summary using AI
    const summary = await aiService.generateActivitySummary(activities, screenshots);

    return summary;
  }
}

export const summaryController = new SummaryController();
