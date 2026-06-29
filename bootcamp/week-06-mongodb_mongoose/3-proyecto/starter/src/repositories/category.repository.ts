// ============================================
// REPOSITORY: Categoría de obra (CRUD)
// Dominio: Construimos SAS — Construcción
// ============================================

import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { Category } from '../models/category.model';
import { AppError } from '../errors/AppError';
import type { CreateCategoryDto, UpdateCategoryDto } from '../schemas/category.schema';

export async function findAll() {
  return Category.find().sort({ name: 1 }).lean();
}

export async function findById(id: string) {
  try {
    const item = await Category.findById(id).lean();
    if (!item) {
      throw new AppError(404, `Categoría con ID "${id}" no encontrada`);
    }
    return item;
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de categoría inválido: "${id}"`);
    }
    throw err;
  }
}

export async function create(dto: CreateCategoryDto) {
  try {
    const item = await Category.create(dto);
    return item.toJSON();
  } catch (err: unknown) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, `Ya existe una categoría con ese nombre`);
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateCategoryDto) {
  try {
    const item = await Category.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).lean();
    if (!item) {
      throw new AppError(404, `Categoría con ID "${id}" no encontrada`);
    }
    return item;
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de categoría inválido: "${id}"`);
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, `Ya existe una categoría con ese nombre`);
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const item = await Category.findByIdAndDelete(id);
    if (!item) {
      throw new AppError(404, `Categoría con ID "${id}" no encontrada`);
    }
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de categoría inválido: "${id}"`);
    }
    throw err;
  }
}
