// ============================================
// TYPES: Interfaz del recurso principal
// ============================================
// Dominio: Construimos SAS — gestión de proyectos de construcción
//
// Campos de un proyecto:
// - name:       nombre del proyecto
// - location:   ubicación de la obra
// - budget:     presupuesto asignado en COP
// - status:     estado actual del proyecto
// - startDate:  fecha de inicio (ISO 8601)
// - clientName: nombre del cliente que contrató la obra

export type ProjectStatus = 'planning' | 'in_progress' | 'completed' | 'on_hold';

export interface Project {
  id: number;
  name: string;
  location: string;
  budget: number;
  status: ProjectStatus;
  startDate: string;
  clientName: string;
}

// DTO usado para crear un nuevo proyecto (sin id, se genera automáticamente)
export type CreateProjectDto = Omit<Project, 'id'>;

// DTO para actualización parcial de un proyecto
export type UpdateProjectDto = Partial<CreateProjectDto>;
