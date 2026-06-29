// src/lib/prisma.ts — Singleton de PrismaClient para Construimos SAS
// Evita múltiples instancias en desarrollo por hot-reload de tsx.
// Prisma 7+: usa adapter pg para conexión directa a PostgreSQL.

import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

function createPrisma(): PrismaClient {
  const adapter = new PrismaPg({
    connectionString: process.env['DATABASE_URL']!,
  });

  return new PrismaClient({
    adapter,
    log: process.env['NODE_ENV'] === 'production' ? ['warn', 'error'] : ['query', 'warn', 'error'],
  });
}

export const prisma =
  globalForPrisma.prisma ?? createPrisma();

if (process.env['NODE_ENV'] !== 'production') {
  globalForPrisma.prisma = prisma;
}
