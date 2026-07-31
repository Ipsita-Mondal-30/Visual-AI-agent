import { PrismaClient } from '@prisma/client';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

export class EventsController {
  async createEvents(userId: string | undefined, events: any[]) {
    // Create user if not exists
    let finalUserId = userId;
    
    if (!finalUserId) {
      const newUser = await prisma.user.create({
        data: {},
      });
      finalUserId = newUser.id;
    } else {
      // Ensure user exists
      await prisma.user.upsert({
        where: { id: finalUserId },
        update: {},
        create: { id: finalUserId },
      });
    }

    // Create activities
    const activities = await prisma.activity.createMany({
      data: events.map((event) => ({
        userId: finalUserId!,
        type: event.type,
        url: event.url || '',
        title: event.title,
        element: event.element,
        metadata: event.metadata || {},
        createdAt: event.timestamp ? new Date(event.timestamp) : new Date(),
      })),
    });

    return {
      success: true,
      userId: finalUserId,
      count: activities.count,
    };
  }
}

export const eventsController = new EventsController();
