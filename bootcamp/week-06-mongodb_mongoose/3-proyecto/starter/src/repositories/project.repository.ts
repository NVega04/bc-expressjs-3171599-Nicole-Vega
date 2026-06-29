// ============================================
// REPOSITORY: Proyecto de construcción (CRUD + populate + paginación)
// Dominio: Construimos SAS — Construcción
// ============================================

import { MongoServerError } from 'mongodb';
import mongoose from 'mongoose';
import { Project } from '../models/project.model';
import { AppError } from '../errors/AppError';
import type { CreateProjectDto, UpdateProjectDto } from '../schemas/project.schema';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export async function findAll(
  page: number,
  limit: number,
  search?: string,
): Promise<PaginatedResult<unknown>> {
  const skip = (page - 1) * limit;
  const filter = search
    ? { name: { $regex: search, $options: 'i' } }
    : {};

  const [data, total] = await Promise.all([
    Project.find(filter)
      .populate('category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Project.countDocuments(filter),
  ]);

  return { data, total, page, totalPages: Math.ceil(total / limit) };
}

export async function findById(id: string) {
  try {
    const item = await Project.findById(id).populate('category').lean();
    if (!item) {
      throw new AppError(404, `Proyecto con ID "${id}" no encontrado`);
    }
    return item;
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de proyecto inválido: "${id}"`);
    }
    throw err;
  }
}

export async function create(dto: CreateProjectDto) {
  try {
    const item = await Project.create(dto);
    const populated = await item.populate('category');
    return populated.toJSON();
  } catch (err: unknown) {
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, `Ya existe un proyecto con ese valor único`);
    }
    throw err;
  }
}

export async function update(id: string, dto: UpdateProjectDto) {
  try {
    const item = await Project.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    })
      .populate('category')
      .lean();
    if (!item) {
      throw new AppError(404, `Proyecto con ID "${id}" no encontrado`);
    }
    return item;
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de proyecto inválido: "${id}"`);
    }
    if (err instanceof MongoServerError && err.code === 11000) {
      throw new AppError(409, `Ya existe un proyecto con ese valor único`);
    }
    throw err;
  }
}

export async function remove(id: string): Promise<void> {
  try {
    const item = await Project.findByIdAndDelete(id);
    if (!item) {
      throw new AppError(404, `Proyecto con ID "${id}" no encontrado`);
    }
  } catch (err: unknown) {
    if (err instanceof AppError) throw err;
    if (err instanceof mongoose.Error.CastError) {
      throw new AppError(400, `ID de proyecto inválido: "${id}"`);
    }
    throw err;
  }
}
