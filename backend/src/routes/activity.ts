import { Router, Request, Response } from 'express';
import { activityController } from '../controllers/activityController';

const router = Router();

// GET /api/activity - Get user activity history
router.get('/', async (req: Request, res: Response) => {
  try {
    const { userId, limit = '100', offset = '0' } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const activities = await activityController.getActivities(
      userId as string,
      parseInt(limit as string),
      parseInt(offset as string)
    );

    res.json({ activities });
  } catch (error: any) {
    console.error('Error fetching activities:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/activity/stats - Get activity statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const stats = await activityController.getActivityStats(userId as string);
    res.json(stats);
  } catch (error: any) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
