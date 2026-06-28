// ============================================
// CONTROLLER — Capa delgada, maneja req/res
// Valida entradas con Zod y delega al servicio de proyectos
// ============================================
import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import * as service from '../services/projects.service';
import {
  createProjectSchema,
  updateProjectSchema,
  CreateProjectDto,
  UpdateProjectDto,
} from '../schemas/project.schema';
import { SingleResponse, PaginatedResponse } from '../types';

// Schema para validar el parámetro :id — coerce a número entero positivo
const idSchema = z.coerce.number().int().positive({
  message: 'El id debe ser un número entero positivo',
});

// Convierte issues de ZodError a formato { field, message } para la respuesta
function formatIssues(error: z.ZodError): Array<{ field: string; message: string }> {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || 'id',
    message: issue.message,
  }));
}

// GET /api/v1/projects — Lista proyectos con paginación
export async function getAll(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const page = Number(req.query['page']) || 1;
    const limit = Number(req.query['limit']) || 10;
    const result = await service.findAll({ page, limit });
    res.json(result satisfies PaginatedResponse<typeof result.data[number]>);
  } catch (err) {
    next(err);
  }
}

// GET /api/v1/projects/:id — Obtiene proyecto por id
export async function getById(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = idSchema.safeParse(req.params['id']);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Parámetro de ruta inválido',
        issues: formatIssues(parsed.error),
      });
      return;
    }
    const project = await service.findById(parsed.data);
    res.json({ data: project } satisfies SingleResponse<typeof project>);
  } catch (err) {
    next(err);
  }
}

// POST /api/v1/projects — Crea un nuevo proyecto de construcción
export async function create(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const result = createProjectSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Datos del proyecto inválidos',
        issues: formatIssues(result.error),
      });
      return;
    }
    const dto: CreateProjectDto = result.data;
    const project = await service.create(dto);
    res.status(201).json({ data: project } satisfies SingleResponse<typeof project>);
  } catch (err) {
    next(err);
  }
}

// PUT /api/v1/projects/:id — Actualiza parcialmente un proyecto
export async function update(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsedId = idSchema.safeParse(req.params['id']);
    if (!parsedId.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Parámetro de ruta inválido',
        issues: formatIssues(parsedId.error),
      });
      return;
    }
    const result = updateProjectSchema.safeParse(req.body);
    if (!result.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Datos de actualización inválidos',
        issues: formatIssues(result.error),
      });
      return;
    }
    const dto: UpdateProjectDto = result.data;
    const project = await service.update(parsedId.data, dto);
    res.json({ data: project } satisfies SingleResponse<typeof project>);
  } catch (err) {
    next(err);
  }
}

// DELETE /api/v1/projects/:id — Elimina un proyecto
export async function remove(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const parsed = idSchema.safeParse(req.params['id']);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation Error',
        message: 'Parámetro de ruta inválido',
        issues: formatIssues(parsed.error),
      });
      return;
    }
    await service.remove(parsed.data);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
