// ============================================
// SCHEMA ZOD: Proyecto de construcción (ref a Category)
// Dominio: Construimos SAS — Construcción
// ============================================

import { z } from 'zod';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'ID inválido — debe ser un ObjectId de 24 caracteres hexadecimales');

const projectStatuses = ['planned', 'in_progress', 'completed', 'cancelled'] as const;

export const createProjectSchema = z.object({
  name: z.string().min(1, 'El nombre del proyecto es requerido').max(150, 'Máximo 150 caracteres'),
  description: z.string().max(1000, 'Máximo 1000 caracteres').optional(),
  location: z.string().min(1, 'La ubicación es requerida'),
  budget: z.number().min(0, 'El presupuesto no puede ser negativo'),
  startDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Fecha de inicio inválida — usar formato ISO 8601 (YYYY-MM-DD)',
  }),
  endDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Fecha de finalización inválida — usar formato ISO 8601 (YYYY-MM-DD)',
    })
    .optional(),
  status: z.enum(projectStatuses, 'Estado inválido. Usar: planned, in_progress, completed, cancelled').optional().default('planned'),
  category: z.string().regex(objectIdRegex, 'ID de categoría inválido'),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectDto = z.infer<typeof createProjectSchema>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
