// prisma/seed.ts — Datos iniciales para Construimos SAS
// Dominio: construcción — clientes y proyectos de obra
// Ejecutar con: pnpm dlx prisma db seed

import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env['DATABASE_URL']!,
  }),
});

async function main(): Promise<void> {
  console.log('Iniciando seed de Construimos SAS...');

  // Eliminar datos existentes para garantizar idempotencia
  await prisma.project.deleteMany();
  await prisma.client.deleteMany();

  // Crear clientes (recurso secundario)
  const clienteA = await prisma.client.create({
    data: {
      name: 'Inversiones del Valle S.A.',
      email: 'contacto@inversionesvalle.com',
      phone: '+57 301 234 5678',
      address: 'Calle 80 #45-23, Bogotá D.C.',
    },
  });

  const clienteB = await prisma.client.create({
    data: {
      name: 'Grupo Horizonte Urbano',
      email: 'proyectos@horizonteurbano.co',
      phone: '+57 310 876 5432',
      address: 'Cra 43A #1 Sur-150, Medellín',
    },
  });

  const clienteC = await prisma.client.create({
    data: {
      name: 'Constructora Andes Pacífico',
      email: 'licitaciones@andespacifico.com',
      phone: '+57 315 678 9012',
      address: 'Av. Roosevelt #36-02, Cali',
    },
  });

  console.log('3 clientes creados');

  // Crear proyectos de obra (recurso principal — mínimo 5)
  const result = await prisma.project.createMany({
    data: [
      {
        name: 'Torre Empresarial Centro Norte',
        code: 'PROY-2025-001',
        description:
          'Edificio de oficinas de 15 pisos con sótano de parqueaderos y local comercial en primer nivel.',
        budget: 8_500_000_000,
        location: 'Bogotá D.C. — Zona Norte',
        startDate: new Date('2025-02-01'),
        endDate: new Date('2026-08-15'),
        status: 'IN_PROGRESS',
        clientId: clienteA.id,
      },
      {
        name: 'Conjunto Residencial Bosques del Lago',
        code: 'PROY-2025-002',
        description:
          'Urbanización de 120 apartamentos con zonas verdes, piscina y salón social.',
        budget: 6_200_000_000,
        location: 'Medellín — Sector El Poblado',
        startDate: new Date('2025-05-10'),
        endDate: new Date('2027-01-20'),
        status: 'IN_PROGRESS',
        clientId: clienteB.id,
      },
      {
        name: 'Centro Comercial Plaza del Río',
        code: 'PROY-2025-003',
        description:
          'Centro comercial de 3 niveles con 80 locales, plazoleta de comidas y cine.',
        budget: 12_000_000_000,
        location: 'Cali — Zona Sur',
        startDate: new Date('2025-08-01'),
        status: 'PLANNED',
        clientId: clienteC.id,
      },
      {
        name: 'Ampliación Hospital San Vicente',
        code: 'PROY-2024-004',
        description:
          'Nueva torre de hospitalización con 6 pisos, UCI y área de urgencias.',
        budget: 4_300_000_000,
        location: 'Bogotá D.C. — Chapinero',
        startDate: new Date('2024-09-15'),
        endDate: new Date('2025-11-30'),
        status: 'COMPLETED',
        clientId: clienteA.id,
      },
      {
        name: 'Bodegas Industriales Zona Franca',
        code: 'PROY-2026-005',
        description:
          'Complejo de 10 bodegas modulares de 500 m² con muelles de carga.',
        budget: 3_800_000_000,
        location: 'Barranquilla — Zona Franca',
        startDate: new Date('2026-03-01'),
        endDate: new Date('2027-06-30'),
        status: 'PLANNED',
        clientId: clienteC.id,
      },
      {
        name: 'Colegio Campestre Horizontes',
        code: 'PROY-2025-006',
        description:
          'Sede educativa con 30 aulas, laboratorios, cancha sintética y biblioteca.',
        budget: 2_800_000_000,
        location: 'Medellín — Corregimiento Santa Elena',
        startDate: new Date('2025-01-20'),
        status: 'CANCELLED',
        clientId: clienteB.id,
      },
    ],
  });

  console.log(`${result.count} proyectos de obra creados`);
  console.log('Seed completado exitosamente.');
}

main()
  .catch((err: unknown) => {
    console.error('Error en seed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
