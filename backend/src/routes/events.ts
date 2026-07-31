import { Router, Request, Response } from 'express';
import { eventsController } from '../controllers/eventsController';

const router = Router();

// POST /api/events - Receive browser activity events
router.post('/', async (req: Request, res: Response) => {
  try {
    const { userId, events } = req.body;

    if (!events || !Array.isArray(events)) {
      return res.status(400).json({ error: 'Events array is required' });
    }

    const result = await eventsController.createEvents(userId, events);
    res.json(result);
  } catch (error: any) {
    console.error('Error creating events:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
