import type { Project, CreateProjectDto, UpdateProjectDto } from './types.js';

// ============================================
// STORE EN MEMORIA — Proyectos de construcción
// ============================================
// Simula una base de datos sin persistencia.
// Los proyectos se pierden al reiniciar el servidor.
// A partir de week-05 se usará una base de datos real.

// Datos semilla — proyectos de Construimos SAS precargados para pruebas
const projects: Project[] = [
  {
    id: 1,
    name: 'Torres del Parque',
    location: 'Cra. 7 #32-56, Bogotá',
    budget: 2_500_000_000,
    status: 'in_progress',
    startDate: '2025-02-01',
    clientName: 'Inversiones Bolívar',
  },
  {
    id: 2,
    name: 'Centro Comercial Andino',
    location: 'Cl. 85 #12-34, Medellín',
    budget: 5_800_000_000,
    status: 'planning',
    startDate: '2025-06-15',
    clientName: 'Grupo Éxito',
  },
  {
    id: 3,
    name: 'Puente La Unidad',
    location: 'Km 5 Vía al Llano, Villavicencio',
    budget: 1_200_000_000,
    status: 'completed',
    startDate: '2025-01-10',
    clientName: 'Gobernación del Meta',
  },
  {
    id: 4,
    name: 'Colegio San Nicolás',
    location: 'Av. 30 #45-67, Cali',
    budget: 4_300_000_000,
    status: 'on_hold',
    startDate: '2024-11-20',
    clientName: 'Fundación Educar',
  },
  {
    id: 5,
    name: 'Conjunto Residencial Las Palmas',
    location: 'Km 10 Vía Las Palmas, Envigado',
    budget: 3_100_000_000,
    status: 'in_progress',
    startDate: '2025-03-01',
    clientName: 'Constructora Capital',
  },
];
let nextId = 6;

// Retorna todos los proyectos registrados
export function getAll(): Project[] {
  return projects;
}

// Busca un proyecto por su id; retorna undefined si no existe
export function getById(id: number): Project | undefined {
  return projects.find((p) => p.id === id);
}

// Crea un nuevo proyecto con id autoincremental y lo retorna
export function create(data: CreateProjectDto): Project {
  const newProject: Project = { id: nextId++, ...data };
  projects.push(newProject);
  return newProject;
}

// Actualiza un proyecto existente; retorna undefined si no se encuentra
export function update(id: number, data: UpdateProjectDto): Project | undefined {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return undefined;

  projects[index] = { ...projects[index], ...data };
  return projects[index];
}

// Elimina un proyecto por su id; retorna true si se eliminó, false si no existía
export function remove(id: number): boolean {
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return false;

  projects.splice(index, 1);
  return true;
}
