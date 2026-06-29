// ============================================
// MODELO: Proyecto de construcción (referencia a Category)
// Dominio: Construimos SAS — Construcción
// ============================================

import { Schema, model, Types } from 'mongoose';

interface IProject {
  name: string;
  description?: string;
  location: string;
  budget: number;
  startDate: Date;
  endDate?: Date;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  category: Types.ObjectId;
}

const projectSchema = new Schema<IProject>(
  {
    name: {
      type: String,
      required: [true, 'El nombre del proyecto es requerido'],
      trim: true,
      maxlength: 150,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    location: {
      type: String,
      required: [true, 'La ubicación del proyecto es requerida'],
      trim: true,
    },
    budget: {
      type: Number,
      required: [true, 'El presupuesto es requerido'],
      min: [0, 'El presupuesto no puede ser negativo'],
    },
    startDate: {
      type: Date,
      required: [true, 'La fecha de inicio es requerida'],
    },
    endDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: {
        values: ['planned', 'in_progress', 'completed', 'cancelled'],
        message: 'El estado {VALUE} no es válido. Usar: planned, in_progress, completed, cancelled',
      },
      default: 'planned',
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'La categoría del proyecto es requerida'],
    },
  },
  { timestamps: true },
);

export const Project = model<IProject>('Project', projectSchema);
