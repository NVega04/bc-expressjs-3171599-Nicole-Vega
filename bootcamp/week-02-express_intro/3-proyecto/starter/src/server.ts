import { createApp } from './app.js';

// ============================================
// ENTRY POINT: Arranque del servidor
// ============================================
// Implementa graceful shutdown para cerrar
// el servidor limpiamente ante SIGTERM o SIGINT.

const PORT = Number(process.env.PORT ?? '3000');
const app = createApp();

const server = app.listen(PORT, () => {
  console.log(`🚧 Construimos SAS API corriendo en http://localhost:${PORT}`);
});

// Cierre controlado del servidor (graceful shutdown)
function shutdown(signal: string) {
  console.log(`\n[${signal}] Cerrando servidor...`);
  server.close(() => {
    console.log('Servidor cerrado.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
