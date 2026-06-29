import mongoose, { Document, Schema } from 'mongoose';

// ============================================
// MODELO DE PROYECTO — Construimos SAS
// ============================================
// Representa un proyecto de construcción gestionado
// por la empresa. Cada proyecto tiene nombre,
// ubicación, cliente, presupuesto, estado y fechas.
// Está vinculado al usuario que lo registró.

export interface IProject extends Document {
  name: string;
  location: string;
  client: string;
  budget: number;
  status: 'planning' | 'in_progress' | 'completed' | 'on_hold';
  startDate: Date;
  endDate?: Date;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del proyecto es requerido'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'La ubicación de la obra es requerida'],
      trim: true,
    },
    client: {
      type: String,
      required: [true, 'El cliente es requerido'],
      trim: true,
    },
    budget: {
      type: Number,
      required: [true, 'El presupuesto es requerido'],
      min: [0, 'El presupuesto no puede ser negativo'],
    },
    status: {
      type: String,
      enum: {
        values: ['planning', 'in_progress', 'completed', 'on_hold'],
        message: 'El estado debe ser: planning, in_progress, completed u on_hold',
      },
      default: 'planning',
    },
    startDate: {
      type: Date,
      required: [true, 'La fecha de inicio es requerida'],
    },
    endDate: {
      type: Date,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'El usuario creador es requerido'],
    },
  },
  { timestamps: true }
);

export const ProjectModel = mongoose.model<IProject>('Project', projectSchema);
