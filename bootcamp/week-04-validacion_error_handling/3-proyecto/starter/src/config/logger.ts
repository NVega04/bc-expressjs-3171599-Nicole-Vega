// ============================================
// CONFIG — Logger de Winston + Morgan integrado
// Logging profesional para Construimos SAS API
// ============================================
import { createLogger, format, transports } from 'winston';
import morgan from 'morgan';

const isDev = process.env['NODE_ENV'] !== 'production';

// Logger de Winston configurado por ambiente
// - Desarrollo: nivel http, salida colorizada con timestamp
// - Producción: nivel warn, salida JSON, archivo de errores
export const logger = createLogger({
  level: isDev ? 'http' : 'warn',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    isDev
      ? format.combine(
          format.colorize(),
          format.printf(({ timestamp, level, message }) => `${timestamp} [${level}]: ${message}`)
        )
      : format.json()
  ),
  transports: [
    new transports.Console(),
    // En producción: archivo dedicado para errores críticos
    ...(isDev ? [] : [new transports.File({ filename: 'logs/error.log', level: 'error' })]),
  ],
});

// Stream que redirige la salida de Morgan al logger de Winston (nivel http)
const morganStream = {
  write: (message: string) => logger.http(message.trim()),
};

// Middleware de Morgan: formato 'dev' en desarrollo, 'combined' en producción
const morganFormat = isDev ? 'dev' : 'combined';
export const morganMiddleware = morgan(morganFormat, { stream: morganStream });
