import { Router, Request, Response } from 'express';
import { screenshotsController } from '../controllers/screenshotsController';

const router = Router();

// POST /api/screenshots - Receive screenshots
router.post('/', async (req: Request, res: Response) => {
  try {
    const { userId, url, title, dataUrl, timestamp } = req.body;

    if (!dataUrl) {
      return res.status(400).json({ error: 'Screenshot dataUrl is required' });
    }

    const result = await screenshotsController.createScreenshot({
      userId,
      url,
      title,
      dataUrl,
      timestamp,
    });

    res.json(result);
  } catch (error: any) {
    console.error('Error creating screenshot:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
