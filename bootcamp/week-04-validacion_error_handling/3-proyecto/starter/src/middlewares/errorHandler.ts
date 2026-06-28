// ============================================
// MIDDLEWARE — Error Handler centralizado (4 parámetros)
// ⚠️ Express identifica error handlers por la firma de 4 params.
//    Con 3 params se trataría como middleware normal.
// Distingue: ZodError (400), AppError (statusCode), genérico (500)
// ============================================
import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/AppError';
import { logger } from '../config/logger';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isProduction = process.env['NODE_ENV'] === 'production';

  // 1. Error de validación de Zod → 400 con issues detallados
  if (err instanceof ZodError) {
    const issues = err.issues.map((issue) => ({
      field: issue.path.join('.') || 'unknown',
      message: issue.message,
    }));
    res.status(400).json({
      error: 'Validation Error',
      message: 'Datos inválidos en la solicitud',
      issues,
    });
    return;
  }

  // 2. Error operacional (AppError) → código de estado definido
  //    Se registra con warn ya que es un error esperado
  if (err instanceof AppError) {
    logger.warn(`[AppError] ${err.statusCode} - ${err.message}`);
    res.status(err.statusCode).json({
      error: 'Application Error',
      message: err.message,
    });
    return;
  }

  // 3. Error inesperado → 500 (bug o fallo no controlado)
  //    Stack solo se envía en desarrollo, se oculta en producción
  //    Se registra con error para trazabilidad
  const message = err instanceof Error ? err.message : 'Error interno del servidor';
  logger.error(`[Unexpected] ${message}`);

  res.status(500).json({
    error: 'Internal Server Error',
    message: isProduction ? 'Error interno del servidor' : message,
    ...(isProduction ? {} : { stack: err instanceof Error ? err.stack : undefined }),
  });
}
