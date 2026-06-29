import { IProject } from '../models/project.model';
import * as projectRepository from '../repositories/project.repository';
import type { CreateProjectData } from '../repositories/project.repository';
import { CreateProjectDto, UpdateProjectDto } from '../schemas/project.schema';
import { AppError } from '../errors/AppError';

// ============================================
// SERVICIO DE PROYECTO — Construimos SAS
// ============================================
// Lógica de negocio para proyectos de construcción.
// Convierte fechas de string ISO a Date, asigna el
// usuario creador y valida la existencia del recurso.

export async function getAll(): Promise<IProject[]> {
  return projectRepository.findAll();
}

export async function getById(id: string): Promise<IProject> {
  const project = await projectRepository.findById(id);
  if (!project) throw new AppError(404, 'Proyecto no encontrado');
  return project;
}

export async function create(
  dto: CreateProjectDto,
  userId: string
): Promise<IProject> {
  // Convertir fechas de string ISO a instancias Date
  const projectData: CreateProjectData = {
    ...dto,
    startDate: new Date(dto.startDate),
    endDate: dto.endDate ? new Date(dto.endDate) : undefined,
    createdBy: userId,
  };

  return projectRepository.create(projectData);
}

export async function update(
  id: string,
  dto: UpdateProjectDto
): Promise<IProject> {
  // Verificar que el proyecto existe antes de actualizar
  await getById(id);

  // Convertir fechas si vienen incluidas en el DTO de actualización
  const updateData: Record<string, unknown> = { ...dto };
  if (dto.startDate) updateData.startDate = new Date(dto.startDate);
  if (dto.endDate) updateData.endDate = new Date(dto.endDate);

  const project = await projectRepository.updateById(
    id,
    updateData as UpdateProjectDto
  );
  return project!;
}

export async function remove(id: string): Promise<void> {
  // Verificar que el proyecto existe antes de eliminar
  await getById(id);
  await projectRepository.deleteById(id);
}
