import { ProjectModel, IProject } from '../models/project.model';
import { UpdateProjectDto } from '../schemas/project.schema';

// ============================================
// REPOSITORIO DE PROYECTO — Construimos SAS
// ============================================
// Operaciones de base de datos para proyectos
// de construcción. Encapsula las consultas
// Mongoose y retorna documentos tipados.

// Datos de entrada para crear un proyecto (ya convertidos a tipos nativos)
export interface CreateProjectData {
  name: string;
  location: string;
  client: string;
  budget: number;
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  startDate: Date;
  endDate?: Date;
  createdBy: string;
}

export async function findAll(): Promise<IProject[]> {
  return ProjectModel.find().populate('createdBy', 'name email');
}

export async function findById(id: string): Promise<IProject | null> {
  return ProjectModel.findById(id).populate('createdBy', 'name email');
}

export async function create(data: CreateProjectData): Promise<IProject> {
  return ProjectModel.create(data);
}

export async function updateById(
  id: string,
  data: UpdateProjectDto
): Promise<IProject | null> {
  return ProjectModel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
}

export async function deleteById(id: string): Promise<boolean> {
  const result = await ProjectModel.findByIdAndDelete(id);
  return result !== null;
}
