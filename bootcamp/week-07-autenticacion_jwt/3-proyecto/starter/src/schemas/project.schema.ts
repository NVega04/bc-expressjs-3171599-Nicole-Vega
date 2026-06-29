import { z } from 'zod';

// ============================================
// SCHEMA DE PROYECTO — Construimos SAS
// ============================================
// Schemas Zod para validar la creación y
// actualización de proyectos de construcción.
// Las fechas se reciben como ISO 8601 y se
// convierten a Date en el servicio.

export const createProjectSchema = z.object({
  name: z.string().min(2, 'El nombre del proyecto debe tener al menos 2 caracteres'),
  location: z.string().min(2, 'La ubicación debe tener al menos 2 caracteres'),
  client: z.string().min(2, 'El cliente debe tener al menos 2 caracteres'),
  budget: z.number().positive('El presupuesto debe ser mayor a 0'),
  status: z
    .enum(['planning', 'in_progress', 'completed', 'on_hold'])
    .optional()
    .default('planning'),
  startDate: z.string().datetime({
    message: 'La fecha de inicio debe ser una fecha ISO 8601 válida',
  }),
  endDate: z
    .string()
    .datetime({ message: 'La fecha de finalización debe ser una fecha ISO 8601 válida' })
    .optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
