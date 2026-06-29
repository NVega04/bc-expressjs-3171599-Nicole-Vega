// prisma.config.ts — Configuración de migraciones para Construimos SAS
// Prisma 7+: las URLs de conexión se definen aquí, no en schema.prisma

import 'dotenv/config';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  datasource: {
    url: process.env['DATABASE_URL']!,
  },
  migrations: {
    seed: 'tsx ./prisma/seed.ts',
  },
});
