import { Router, Request, Response } from 'express';
import { summaryController } from '../controllers/summaryController';

const router = Router();

// GET /api/summary - Get AI-generated activity summary
router.get('/', async (req: Request, res: Response) => {
  try {
    const { userId, days = '7' } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const summary = await summaryController.generateSummary(
      userId as string,
      parseInt(days as string)
    );

    res.json({ summary });
  } catch (error: any) {
    console.error('Error generating summary:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
