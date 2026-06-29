// src/routes/projects.routes.ts — Definición de rutas de proyectos de construcción
// Dominio: Construimos SAS

import { Router } from 'express';
import * as ctrl from '../controllers/projects.controller';

const router = Router();

// GET    /api/v1/projects     → Listar proyectos (paginado)
router.get('/', ctrl.getAll);

// GET    /api/v1/projects/:id → Detalle de un proyecto
router.get('/:id', ctrl.getById);

// POST   /api/v1/projects     → Crear nuevo proyecto de obra
router.post('/', ctrl.create);

// PUT    /api/v1/projects/:id → Actualizar proyecto
router.put('/:id', ctrl.update);

// DELETE /api/v1/projects/:id → Eliminar proyecto
router.delete('/:id', ctrl.remove);

export default router;
