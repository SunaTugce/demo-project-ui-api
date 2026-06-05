import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction): void {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    status: 500,
    message: 'An internal server error occurred'
  });
}

export function notFoundHandler(req: Request, res: Response): void {
  res.status(404).json({
    success: false,
    status: 404,
    message: `Route ${req.method} ${req.path} not found`
  });
}
