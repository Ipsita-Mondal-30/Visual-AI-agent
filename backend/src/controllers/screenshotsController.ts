import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { aiService } from '../services/aiService';

const prisma = new PrismaClient();

interface ScreenshotData {
  userId?: string;
  url: string;
  title: string;
  dataUrl: string;
  timestamp?: string;
}

export class ScreenshotsController {
  async createScreenshot(data: ScreenshotData) {
    // Create user if not exists
    let finalUserId = data.userId;
    
    if (!finalUserId) {
      const newUser = await prisma.user.create({
        data: {},
      });
      finalUserId = newUser.id;
    } else {
      await prisma.user.upsert({
        where: { id: finalUserId },
        update: {},
        create: { id: finalUserId },
      });
    }

    // Save image to disk
    const imageUrl = await this.saveScreenshotImage(data.dataUrl, finalUserId);

    // Generate AI description
    let aiDescription: string | null = null;
    try {
      aiDescription = await aiService.analyzeScreenshot(data.dataUrl, data.url, data.title);
    } catch (error) {
      console.error('Failed to generate AI description:', error);
    }

    // Save screenshot metadata to database
    const screenshot = await prisma.screenshot.create({
      data: {
        userId: finalUserId,
        url: data.url,
        title: data.title,
        imageUrl,
        aiDescription,
        createdAt: data.timestamp ? new Date(data.timestamp) : new Date(),
      },
    });

    return {
      success: true,
      userId: finalUserId,
      screenshotId: screenshot.id,
      aiDescription,
    };
  }

  private async saveScreenshotImage(dataUrl: string, userId: string): Promise<string> {
    // Extract base64 data
    const matches = dataUrl.match(/^data:image\/(\w+);base64,(.+)$/);
    if (!matches) {
      throw new Error('Invalid data URL format');
    }

    const [, extension, base64Data] = matches;
    const buffer = Buffer.from(base64Data, 'base64');

    // Create user directory
    const uploadDir = process.env.UPLOAD_DIR || './uploads';
    const userDir = path.join(uploadDir, userId);
    
    if (!fs.existsSync(userDir)) {
      fs.mkdirSync(userDir, { recursive: true });
    }

    // Save file
    const filename = `screenshot-${Date.now()}.${extension}`;
    const filepath = path.join(userDir, filename);
    fs.writeFileSync(filepath, buffer);

    // Return relative URL
    return `/uploads/${userId}/${filename}`;
  }
}

export const screenshotsController = new ScreenshotsController();
