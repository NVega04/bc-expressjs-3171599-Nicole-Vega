// ============================================
// ERRORS — AppError
// Clase base para errores operacionales de la aplicación
// Se usa para fallos esperados: recurso no encontrado (404),
// conflicto de datos (409), validación de negocio (422), etc.
// ============================================

// Error operacional: esperado y manejable por el errorHandler
// Se distingue de errores inesperados (bugs) por su propiedad isOperational
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;

    // Restaura la cadena de prototipos (necesario al extender Error en TS)
    Object.setPrototypeOf(this, new.target.prototype);

    // Captura el stack trace omitiendo el constructor del error
    Error.captureStackTrace(this, this.constructor);
  }
}

// Type guard: verifica en runtime si un error es AppError
// Útil en catch blocks para distinguir errores operacionales de bugs
export function isAppError(err: unknown): err is AppError {
  return err instanceof AppError;
}
