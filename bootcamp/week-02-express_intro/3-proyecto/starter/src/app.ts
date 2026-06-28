import express from 'express';
import type { Application, Request, Response, NextFunction } from 'express';
import { projectsRouter } from './routes/projects.routes.js';

// ============================================
// APP: Configuración de Express con middlewares
// ============================================
// Orden de registro:
// 1. express.json() — parseo de body
// 2. Logger — registro de cada petición
// 3. Health check
// 4. Rutas del recurso principal
// 5. Handler 404
// 6. Error handler global (siempre el último)

export function createApp(): Application {
  const app = express();

  // 1. Parseo de body JSON (requerido para POST y PUT)
  app.use(express.json());

  // 2. Logger personalizado: registra método, URL, status y tiempo de respuesta
  app.use((req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();

    res.on('finish', () => {
      const elapsed = Date.now() - start;
      console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${elapsed}ms)`,
      );
    });

    next();
  });

  // 3. Health check para monitoreo
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // 4. Rutas del dominio — proyectos de construcción
  app.use('/api/v1/projects', projectsRouter);

  // 5. Handler para rutas no encontradas (404)
  app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
  });

  // 6. Error handler global — captura errores no controlados
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(`[ERROR] ${err.message}`);
    res.status(500).json({ error: 'Error interno del servidor' });
  });

  return app;
}
