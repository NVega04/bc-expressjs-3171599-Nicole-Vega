// ============================================
// SERVICE: Proyecto de construcción — delega al repositorio
// Dominio: Construimos SAS — Construcción
// ============================================

import * as repo from '../repositories/project.repository';
import type { CreateProjectDto, UpdateProjectDto } from '../schemas/project.schema';

export async function getAll(page: number, limit: number, search?: string) {
  return repo.findAll(page, limit, search);
}

export async function getById(id: string) {
  return repo.findById(id);
}

export async function createProject(dto: CreateProjectDto) {
  return repo.create(dto);
}

export async function updateProject(id: string, dto: UpdateProjectDto) {
  return repo.update(id, dto);
}

export async function deleteProject(id: string) {
  return repo.remove(id);
}
