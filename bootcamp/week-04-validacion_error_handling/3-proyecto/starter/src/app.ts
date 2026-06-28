// ============================================
// APP — Configuración de Express para Construimos SAS
// Orden correcto: middlewares → rutas → notFound → errorHandler
// ============================================
import express from 'express';
import { morganMiddleware } from './config/logger';
import projectsRouter from './routes/projects.routes';
import { notFound } from './middlewares/notFound';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

// 1. Middlewares generales: parseo JSON y logging HTTP
app.use(express.json());
app.use(morganMiddleware);

// Health check — endpoint de monitoreo
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

// 2. Rutas del dominio: proyectos de construcción
app.use('/api/v1/projects', projectsRouter);

// 3. Middleware 404 — captura rutas no definidas
app.use(notFound);

// 4. Manejador centralizado de errores — siempre al final (4 parámetros)
app.use(errorHandler);

export default app;
