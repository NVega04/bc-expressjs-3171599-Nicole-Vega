// src/services/projects.service.ts — Lógica de negocio de Construimos SAS
// Capa de servicio: orquesta las operaciones del repositorio y aplica reglas de negocio

import type { Project } from '@prisma/client';
import * as repo from '../repositories/projects.repository';
import { AppError } from '../errors/AppError';
import type { CreateProjectDto, UpdateProjectDto } from '../schemas/projects.schema';
import type { PaginatedResult } from '../repositories/projects.repository';

/**
 * Lista los proyectos de obra con paginación.
 */
export async function listProjects(page: number, limit: number): Promise<PaginatedResult> {
  return repo.findAll(page, limit);
}

/**
 * Obtiene el detalle de un proyecto de construcción por su ID.
 * Lanza AppError(404) si el proyecto no existe en la base de datos.
 */
export async function getProject(id: number): Promise<Project> {
  const project = await repo.findById(id);
  if (!project) {
    throw new AppError(404, 'Proyecto de obra no encontrado');
  }
  return project;
}

/**
 * Registra un nuevo proyecto de construcción en el sistema.
 * El repositorio se encarga de validar códigos duplicados (P2002 → 409).
 */
export async function createProject(data: CreateProjectDto): Promise<Project> {
  return repo.create(data);
}

/**
 * Actualiza los datos de un proyecto de obra existente.
 * El repositorio maneja P2025 (no encontrado) y P2002 (código duplicado).
 */
export async function updateProject(id: number, data: UpdateProjectDto): Promise<Project> {
  return repo.update(id, data);
}

/**
 * Elimina un proyecto de construcción del sistema.
 * El repositorio lanza AppError(404) si el proyecto no existe.
 */
export async function deleteProject(id: number): Promise<void> {
  return repo.remove(id);
}
