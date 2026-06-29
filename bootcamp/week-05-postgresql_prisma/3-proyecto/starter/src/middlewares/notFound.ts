import { Request, Response } from 'express';

export function notFound(req: Request, res: Response): void {
  res.status(404).json({
    status: 'error',
    message: `La ruta ${req.method} ${req.path} no existe`,
  });
}
