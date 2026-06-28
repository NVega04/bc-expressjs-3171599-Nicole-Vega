// ============================================
// MIDDLEWARE — notFound (404 para rutas no definidas)
// Se registra después de todas las rutas y antes del errorHandler
// ============================================
import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

// Captura cualquier ruta que no coincida con los endpoints registrados
// y genera un AppError 404 descriptivo incluyendo método y path
export function notFound(req: Request, _res: Response, next: NextFunction): void {
  next(new AppError(404, `Ruta ${req.method} ${req.path} no encontrada en Construimos SAS API`));
}
