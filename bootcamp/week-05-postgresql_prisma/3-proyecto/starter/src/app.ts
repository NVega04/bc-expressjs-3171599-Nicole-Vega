// src/app.ts — Configuración de la aplicación Express de Construimos SAS
// Dominio: Gestión de proyectos de construcción

import express from 'express';
import projectsRouter from './routes/projects.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rutas del dominio — Construimos SAS
app.use('/api/v1/projects', projectsRouter);

// Manejo de rutas no encontradas y errores globales
app.use(notFound);
app.use(errorHandler);

export { app };
