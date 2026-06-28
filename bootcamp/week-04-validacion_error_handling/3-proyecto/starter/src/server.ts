import app from './app';
import { logger } from './config/logger';

const PORT = process.env['PORT'] ? Number(process.env['PORT']) : 3000;

app.listen(PORT, () => {
  // Arranque del servidor de Construimos SAS
  logger.info(`Construimos SAS API corriendo en http://localhost:${PORT}`);
  logger.info(`Ambiente: ${process.env['NODE_ENV'] ?? 'development'}`);
});
