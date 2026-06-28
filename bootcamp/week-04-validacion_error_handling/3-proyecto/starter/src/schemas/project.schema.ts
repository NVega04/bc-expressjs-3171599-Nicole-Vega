// ============================================
// SCHEMAS — Validación de proyectos Construimos SAS
// Esquemas Zod para creación y actualización de proyectos de construcción
// ============================================
import { z } from 'zod';

// Schema de creación de proyecto
// Requiere: nombre, ubicación, presupuesto y fecha de inicio
// Opcional: descripción (default vacío), estado (default 'planning')
export const createProjectSchema = z.object({
  name: z
    .string({ error: 'El nombre del proyecto es obligatorio' })
    .min(1, 'El nombre del proyecto no puede estar vacío')
    .trim(),
  description: z.string().trim().default(''),
  location: z
    .string({ error: 'La ubicación de la obra es obligatoria' })
    .min(1, 'La ubicación no puede estar vacía')
    .trim(),
  budget: z
    .number({ error: 'El presupuesto es obligatorio' })
    .positive('El presupuesto debe ser mayor a 0'),
  startDate: z
    .string({ error: 'La fecha de inicio es obligatoria' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato YYYY-MM-DD'),
  status: z
    .enum(['planning', 'in_progress', 'completed', 'on_hold'], {
      message: 'El estado debe ser: planning, in_progress, completed u on_hold',
    })
    .default('planning'),
});

// Schema de actualización parcial — todos los campos son opcionales
export const updateProjectSchema = createProjectSchema.partial();

// Tipos inferidos desde los schemas (single source of truth)
export type CreateProjectDto = z.infer<typeof createProjectSchema>;
export type UpdateProjectDto = z.infer<typeof updateProjectSchema>;
