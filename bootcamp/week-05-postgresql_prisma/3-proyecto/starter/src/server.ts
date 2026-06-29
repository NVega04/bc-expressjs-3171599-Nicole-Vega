// src/server.ts — Entry point del servidor de Construimos SAS
// Arranca el servidor HTTP y gestiona el cierre graceful

import 'dotenv/config';
import { app } from './app';
import { logger } from './config/logger';
import { prisma } from './lib/prisma';

const PORT = Number(process.env['PORT']) || 3000;

const server = app.listen(PORT, () => {
  logger.info(`Servidor de Construimos SAS corriendo en http://localhost:${PORT}`);
  logger.info(`Entorno: ${process.env['NODE_ENV'] ?? 'development'}`);
});

// Cierre graceful: desconectar Prisma antes de salir
function gracefulShutdown(signal: string): void {
  logger.info(`Señal ${signal} recibida — cerrando servidor...`);
  server.close(async () => {
    await prisma.$disconnect();
    logger.info('Servidor detenido. Conexión a base de datos cerrada.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
