// ============================================
// MODELO: Categoría de obra (sin referencias)
// Dominio: Construimos SAS — Construcción
// ============================================

import { Schema, model } from 'mongoose';

interface ICategory {
  name: string;
  description?: string;
}

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'El nombre de la categoría es requerido'],
      trim: true,
      maxlength: 100,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true },
);

export const Category = model<ICategory>('Category', categorySchema);
