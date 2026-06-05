import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/status-codes/:code
router.get('/status-codes/:code', (req: Request, res: Response) => {
  const code = parseInt(req.params.code);
  const validCodes = [200, 201, 204, 301, 302, 400, 401, 403, 404, 405, 408, 429, 500, 502, 503];

  if (!validCodes.includes(code)) {
    res.status(400).json({
      success: false,
      status: 400,
      message: `Invalid status code. Valid codes: ${validCodes.join(', ')}`
    });
    return;
  }

  const messages: Record<number, string> = {
    200: 'OK',
    201: 'Created',
    204: 'No Content',
    301: 'Moved Permanently',
    302: 'Found',
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    405: 'Method Not Allowed',
    408: 'Request Timeout',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable'
  };

  if (code === 204) {
    res.status(204).send();
    return;
  }

  res.status(code).json({
    success: code < 400,
    status: code,
    message: messages[code]
  });
});

// GET /api/random-number
router.get('/random-number', (req: Request, res: Response) => {
  const min = parseInt(req.query.min as string) || 1;
  const max = parseInt(req.query.max as string) || 100;
  const number = Math.floor(Math.random() * (max - min + 1)) + min;

  res.json({
    success: true,
    status: 200,
    data: { number, min, max }
  });
});

// GET /api/my-ip
router.get('/my-ip', (req: Request, res: Response) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

  res.json({
    success: true,
    status: 200,
    data: { ip: Array.isArray(ip) ? ip[0] : ip.split(',')[0].trim() }
  });
});

// GET /api/dynamic-data
router.get('/dynamic-data', (req: Request, res: Response) => {
  const count = Math.min(parseInt(req.query.count as string) || 10, 100);
  const delay = Math.min(parseInt(req.query.delay as string) || 0, 10000);

  const generateRow = () => ({
    id: Math.random().toString(36).substring(2, 10),
    name: ['Alice', 'Bob', 'Charlie', 'Diana', 'Edward', 'Fiona', 'George', 'Hannah'][Math.floor(Math.random() * 8)],
    age: Math.floor(Math.random() * 50) + 20,
    email: `user${Math.floor(Math.random() * 1000)}@example.com`,
    city: ['New York', 'London', 'Paris', 'Tokyo', 'Berlin', 'Sydney', 'Toronto', 'Mumbai'][Math.floor(Math.random() * 8)],
    salary: Math.floor(Math.random() * 90000) + 30000,
    department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance'][Math.floor(Math.random() * 5)],
    active: Math.random() > 0.3
  });

  const data = Array.from({ length: count }, generateRow);

  if (delay > 0) {
    setTimeout(() => {
      res.json({ success: true, status: 200, data });
    }, delay);
  } else {
    res.json({ success: true, status: 200, data });
  }
});

// GET /api/http-headers
router.get('/http-headers', (req: Request, res: Response) => {
  res.json({
    success: true,
    status: 200,
    data: req.headers
  });
});

export default router;
