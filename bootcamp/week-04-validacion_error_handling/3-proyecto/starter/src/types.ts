// ============================================
// TYPES — Entidad Project para Construimos SAS
// Dominio: construcción, gestión de proyectos de obra
// ============================================

// Entidad principal: proyecto de construcción
export interface Project {
  id: number;
  name: string;           // Nombre del proyecto (ej: "Torres del Parque")
  description: string;    // Descripción de la obra
  location: string;       // Ubicación de la construcción
  budget: number;         // Presupuesto asignado en COP
  startDate: string;      // Fecha de inicio estimada (YYYY-MM-DD)
  status: ProjectStatus;  // Estado actual del proyecto
  createdAt: Date;
}

// Estados posibles de un proyecto de construcción
export type ProjectStatus = 'planning' | 'in_progress' | 'completed' | 'on_hold';

// Tipos de respuesta genéricos — no necesitan cambio
export interface SingleResponse<T> {
  data: T;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ValidationErrorResponse {
  error: string;
  message: string;
  issues: Array<{ field: string; message: string }>;
}

export interface ErrorResponse {
  error: string;
  message: string;
  stack?: string;
}
