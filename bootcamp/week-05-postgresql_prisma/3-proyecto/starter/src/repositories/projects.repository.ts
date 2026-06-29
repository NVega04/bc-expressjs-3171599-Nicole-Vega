// src/repositories/projects.repository.ts — Acceso a datos de proyectos de construcción
// Capa de repositorio: interactúa directamente con Prisma y traduce errores a AppError

import type { Project } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { AppError } from '../errors/AppError';
import type { CreateProjectDto, UpdateProjectDto } from '../schemas/projects.schema';

export interface PaginatedResult {
  data: Project[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Obtiene todos los proyectos con paginación e incluye la relación con el cliente.
 */
export async function findAll(page: number, limit: number): Promise<PaginatedResult> {
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    prisma.project.findMany({
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { client: true },
    }),
    prisma.project.count(),
  ]);

  return { data, total, page, limit };
}

/**
 * Busca un proyecto de obra por su ID, incluyendo los datos del cliente asociado.
 * Retorna null si no existe; el servicio lanza el AppError 404.
 */
export async function findById(id: number): Promise<Project | null> {
  return prisma.project.findUnique({
    where: { id },
    include: { client: true },
  });
}

/**
 * Crea un nuevo proyecto de construcción.
 * Captura P2002 (violación de unicidad) → 409 si el código ya existe.
 */
export async function create(data: CreateProjectDto): Promise<Project> {
  try {
    return await prisma.project.create({
      data: data as Prisma.ProjectUncheckedCreateInput,
      include: { client: true },
    });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2002'
    ) {
      throw new AppError(409, 'Ya existe un proyecto con ese código de obra');
    }
    throw err;
  }
}

/**
 * Actualiza los datos de un proyecto existente.
 * Captura P2025 (registro no encontrado) → 404.
 * Captura P2002 (violación de unicidad) → 409 si se intenta cambiar el código a uno ya usado.
 */
export async function update(id: number, data: UpdateProjectDto): Promise<Project> {
  try {
    return await prisma.project.update({
      where: { id },
      data: data as Prisma.ProjectUncheckedUpdateInput,
      include: { client: true },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === 'P2025') {
        throw new AppError(404, 'Proyecto de obra no encontrado');
      }
      if (err.code === 'P2002') {
        throw new AppError(409, 'Ya existe un proyecto con ese código de obra');
      }
    }
    throw err;
  }
}

/**
 * Elimina un proyecto de construcción por su ID.
 * Captura P2025 (registro no encontrado) → 404.
 */
export async function remove(id: number): Promise<void> {
  try {
    await prisma.project.delete({ where: { id } });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === 'P2025'
    ) {
      throw new AppError(404, 'Proyecto de obra no encontrado');
    }
    throw err;
  }
}
