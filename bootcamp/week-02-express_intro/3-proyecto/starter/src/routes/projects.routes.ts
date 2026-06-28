import { Router } from 'express';
import * as store from '../store.js';
import type { CreateProjectDto, UpdateProjectDto } from '../types.js';

// ============================================
// RUTAS: Proyectos de construcción (Construimos SAS)
// ============================================
// Endpoints CRUD para gestionar proyectos de obra

export const projectsRouter = Router();

// GET /projects — Listar todos los proyectos
// Status: 200 con el array de proyectos
projectsRouter.get('/', (_req, res) => {
  const projects = store.getAll();
  res.json(projects);
});

// GET /projects/:id — Obtener un proyecto por su id
// Status: 200 si existe | 404 si no se encuentra
projectsRouter.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const project = store.getById(id);

  if (!project) {
    res.status(404).json({ error: 'Proyecto no encontrado' });
    return;
  }

  res.json(project);
});

// POST /projects — Crear un nuevo proyecto de construcción
// Status: 201 con el proyecto creado
projectsRouter.post('/', (req, res) => {
  const dto = req.body as CreateProjectDto;
  const project = store.create(dto);
  res.status(201).json(project);
});

// PUT /projects/:id — Actualizar un proyecto existente (reemplazo completo)
// Status: 200 con el proyecto actualizado | 404 si no existe
projectsRouter.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const dto = req.body as UpdateProjectDto;
  const updated = store.update(id, dto);

  if (!updated) {
    res.status(404).json({ error: 'Proyecto no encontrado' });
    return;
  }

  res.json(updated);
});

// DELETE /projects/:id — Eliminar un proyecto
// Status: 204 sin body | 404 si no existe
projectsRouter.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const removed = store.remove(id);

  if (!removed) {
    res.status(404).json({ error: 'Proyecto no encontrado' });
    return;
  }

  res.status(204).send();
});
