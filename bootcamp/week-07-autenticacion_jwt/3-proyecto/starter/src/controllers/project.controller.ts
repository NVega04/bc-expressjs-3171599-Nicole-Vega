import { Request, Response, NextFunction } from 'express';
import * as projectService from '../services/project.service';
import {
  createProjectSchema,
  updateProjectSchema,
} from '../schemas/project.schema';

// ============================================
// CONTROLADOR DE PROYECTO — Construimos SAS
// ============================================
// Handlers HTTP para el CRUD de proyectos.
// Cada handler valida el body con Zod, obtiene
// el usuario autenticado desde req.user y
// delega la operación al servicio.

export async function getAll(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const projects = await projectService.getAll();
    res.status(200).json(projects);
  } catch (err) {
    next(err);
  }
}

export async function getById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    const project = await projectService.getById(id);
    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
}

export async function create(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const dto = createProjectSchema.parse(req.body);
    const userId = req.user!.sub;
    const project = await projectService.create(dto, userId);
    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
}

export async function update(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const dto = updateProjectSchema.parse(req.body);
    const id = req.params.id as string;
    const project = await projectService.update(id, dto);
    res.status(200).json(project);
  } catch (err) {
    next(err);
  }
}

export async function remove(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = req.params.id as string;
    await projectService.remove(id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}
