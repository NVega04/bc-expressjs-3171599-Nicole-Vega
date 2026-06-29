// src/schemas/projects.schema.ts — Validación Zod para proyectos de construcción
// Dominio: Construimos SAS

import { z } from 'zod';

// Schema para crear un nuevo proyecto de obra
export const createProjectSchema = z.object({
  name: z
    .string()
    .min(1, 'El nombre del proyecto es obligatorio')
    .max(200, 'El nombre no debe exceder 200 caracteres'),
  code: z
    .string()
    .min(1, 'El código de proyecto es obligatorio')
    .max(50, 'El código no debe exceder 50 caracteres')
    .regex(/^PROY-\d{4}-\d{3}$/, 'Formato esperado: PROY-AAAA-NNN (ej. PROY-2025-001)'),
  description: z.string().max(1000).optional(),
  budget: z.number().positive('El presupuesto debe ser un valor positivo'),
  location: z
    .string()
    .min(1, 'La ubicación es obligatoria')
    .max(200, 'La ubicación no debe exceder 200 caracteres'),
  startDate: z.coerce.date({ message: 'Fecha de inicio inválida' }),
  endDate: z.coerce.date({ message: 'Fecha de finalización inválida' }).optional(),
  status: z
    .enum(['PLANNED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'])
    .default('PLANNED'),
  clientId: z
    .number()
    .int('El ID del cliente debe ser un número entero')
    .positive('El ID del cliente debe ser positivo'),
});

// Schema para actualizar un proyecto existente (todos los campos opcionales)
export const updateProjectSchema = createProjectSchema.partial();

// Tipos inferidos para los DTOs
export type CreateProjectDto = z.infer<typeof createProjectSchema>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
