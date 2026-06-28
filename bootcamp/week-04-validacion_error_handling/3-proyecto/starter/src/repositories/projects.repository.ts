// ============================================
// REPOSITORY — Capa de acceso a datos (en memoria)
// Almacena proyectos de construcción de Construimos SAS
// ============================================
import { Project } from '../types';

export type CreateProjectRepoDto = Omit<Project, 'id' | 'createdAt'>;
export type UpdateProjectRepoDto = Partial<CreateProjectRepoDto>;

// Datos semilla: proyectos emblemáticos de Construimos SAS
let projects: Project[] = [
  {
    id: 1,
    name: 'Torres del Parque',
    description: 'Edificio residencial de 20 pisos con zonas verdes y piscina',
    location: 'Cra 45 #26-33, Medellín',
    budget: 8500000000,
    startDate: '2026-01-15',
    status: 'in_progress',
    createdAt: new Date(),
  },
  {
    id: 2,
    name: 'Centro Empresarial Andino',
    description: 'Complejo de oficinas premium con certificación LEED',
    location: 'Calle 100 #14-20, Bogotá',
    budget: 12000000000,
    startDate: '2026-03-01',
    status: 'planning',
    createdAt: new Date(),
  },
  {
    id: 3,
    name: 'Puente La Esperanza',
    description: 'Puente vehicular de 300m sobre el río Cauca',
    location: 'Km 24 vía Panamericana, Valle del Cauca',
    budget: 5200000000,
    startDate: '2023-11-10',
    status: 'completed',
    createdAt: new Date(),
  },
];

let nextId = 4;

// Retorna todos los proyectos (copia defensiva del array)
export async function findAll(): Promise<Project[]> {
  return [...projects];
}

// Busca un proyecto por id — retorna copia defensiva o undefined
export async function findById(id: number): Promise<Project | undefined> {
  const project = projects.find((p) => p.id === id);
  return project ? { ...project } : undefined;
}

// Crea un nuevo proyecto con id autoincremental y fecha actual
export async function create(dto: CreateProjectRepoDto): Promise<Project> {
  const project: Project = { id: nextId++, ...dto, createdAt: new Date() };
  projects.push(project);
  return { ...project };
}

// Actualiza un proyecto existente — aplica cambios parciales
export async function update(id: number, dto: UpdateProjectRepoDto): Promise<Project | undefined> {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return undefined;
  projects[index] = { ...projects[index]!, ...dto };
  return { ...projects[index]! };
}

// Elimina un proyecto por id — retorna true si existía
export async function remove(id: number): Promise<boolean> {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return false;
  projects.splice(index, 1);
  return true;
}
