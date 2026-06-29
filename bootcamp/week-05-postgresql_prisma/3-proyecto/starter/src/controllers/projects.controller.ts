// src/controllers/projects.controller.ts — Capa HTTP de Construimos SAS
// Controladores: reciben la petición, validan entrada y delegan al servicio

import type { Request, Response, NextFunction } from 'express';
import * as service from '../services/projects.service';
import { createProjectSchema, updateProjectSchema } from '../schemas/projects.schema';

/**
 * GET /api/v1/projects?page=1&limit=10
 * Lista todos los proyectos de obra con paginación.
 */
export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Math.max(1, Number(req.query['page']) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query['limit']) || 10));

    const result = await service.listProjects(page, limit);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/v1/projects/:id
 * Obtiene el detalle de un proyecto de construcción específico.
 */
export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params['id']);
    const project = await service.getProject(id);
    res.json(project);
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/v1/projects
 * Crea un nuevo proyecto de obra. Valida el cuerpo con Zod antes de crear.
 */
export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = createProjectSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        status: 'error',
        message: 'Datos inválidos para el proyecto',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const project = await service.createProject(parsed.data);
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/v1/projects/:id
 * Actualiza un proyecto de obra existente. Valida el cuerpo con Zod.
 */
export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = updateProjectSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        status: 'error',
        message: 'Datos inválidos para actualizar el proyecto',
        errors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const id = Number(req.params['id']);
    const project = await service.updateProject(id, parsed.data);
    res.json(project);
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/v1/projects/:id
 * Elimina un proyecto de obra del sistema.
 */
export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const id = Number(req.params['id']);
    await service.deleteProject(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
