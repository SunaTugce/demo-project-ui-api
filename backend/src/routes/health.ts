import { Router, Request, Response } from 'express';

const router = Router();

const startTime = Date.now();

router.get('/', (req: Request, res: Response) => {
  const uptimeMs = Date.now() - startTime;
  const uptimeSeconds = Math.floor(uptimeMs / 1000);

  res.json({
    success: true,
    status: 200,
    message: 'Notes API is Running',
    data: {
      status: 'UP',
      uptime: `${uptimeSeconds}s`,
      timestamp: new Date().toISOString()
    }
  });
});

export default router;
