import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes';
import projectRouter from './routes/project.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app = express();

app.use(express.json());
app.use(cookieParser());

// Rutas de autenticación
app.use('/api/v1/auth', authRouter);

// Rutas de proyectos de construcción — Construimos SAS
app.use('/api/v1/projects', projectRouter);

// Middlewares de errores (siempre al final)
app.use(notFound);
app.use(errorHandler);
