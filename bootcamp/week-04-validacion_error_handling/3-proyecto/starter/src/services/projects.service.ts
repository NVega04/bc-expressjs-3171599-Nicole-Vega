// ============================================
// SERVICE — Lógica de negocio de Construimos SAS
// Orquesta operaciones sobre proyectos de construcción
// ============================================
import { Project, PaginatedResponse } from '../types';
import * as repo from '../repositories/projects.repository';
import { AppError } from '../errors/AppError';

interface FindAllOptions {
  page: number;
  limit: number;
}

// Lista proyectos con paginación offset
// Calcula slice según página y límite, retorna respuesta paginada
export async function findAll(opts: FindAllOptions): Promise<PaginatedResponse<Project>> {
  const { page, limit } = opts;
  const all = await repo.findAll();
  const start = (page - 1) * limit;
  const data = all.slice(start, start + limit);
  return { data, total: all.length, page, limit };
}

// Busca proyecto por id — lanza AppError 404 si no existe en la base
export async function findById(id: number): Promise<Project> {
  const project = await repo.findById(id);
  if (!project) throw new AppError(404, `Proyecto ${id} no encontrado`);
  return project;
}

// Crea un nuevo proyecto de construcción
// La validación de datos ocurre en el controlador con Zod
export async function create(dto: repo.CreateProjectRepoDto): Promise<Project> {
  return repo.create(dto);
}

// Actualiza un proyecto existente — valida existencia antes de modificar
export async function update(id: number, dto: repo.UpdateProjectRepoDto): Promise<Project> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Proyecto ${id} no encontrado`);
  const updated = await repo.update(id, dto);
  return updated!;
}

// Elimina un proyecto — verifica existencia antes de borrar
export async function remove(id: number): Promise<void> {
  const exists = await repo.findById(id);
  if (!exists) throw new AppError(404, `Proyecto ${id} no encontrado`);
  await repo.remove(id);
}
