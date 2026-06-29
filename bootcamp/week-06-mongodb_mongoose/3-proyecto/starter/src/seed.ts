// ============================================
// SEED — Datos de prueba para Construimos SAS
// ============================================
//
// Paso A: Insertar categorías de obra (secundaria primero)
// Paso B: Insertar proyectos de construcción referenciando las categorías

import 'dotenv/config';
import { connectDB, disconnectDB } from './lib/mongoose';
import { Category } from './models/category.model';
import { Project } from './models/project.model';

async function seed(): Promise<void> {
  await connectDB();

  // Limpiar colecciones — primero los proyectos, luego categorías
  await Project.deleteMany({});
  await Category.deleteMany({});
  console.log('Colecciones limpiadas');

  // Paso A — Insertar categorías de obra
  const [residencial, comercial, industrial, infraestructura] = await Category.insertMany([
    {
      name: 'Residencial',
      description: 'Obras de vivienda unifamiliar y multifamiliar, conjuntos residenciales y apartamentos',
    },
    {
      name: 'Comercial',
      description: 'Edificios de oficinas, centros comerciales, locales y espacios de retail',
    },
    {
      name: 'Industrial',
      description: 'Naves industriales, bodegas, plantas de producción y centros logísticos',
    },
    {
      name: 'Infraestructura',
      description: 'Obras civiles, puentes, vías, acueductos y redes de servicios públicos',
    },
  ]);
  console.log('Categorías de obra insertadas');

  // Paso B — Insertar proyectos referenciando las categorías
  await Project.insertMany([
    {
      name: 'Torres del Parque',
      description: 'Conjunto residencial de 120 apartamentos con zonas verdes, piscina y gimnasio',
      location: 'Carrera 45 #78-23, Medellín',
      budget: 8500000000,
      startDate: new Date('2025-03-01'),
      endDate: new Date('2026-08-15'),
      status: 'in_progress',
      category: residencial._id,
    },
    {
      name: 'Centro Empresarial Nexus',
      description: 'Edificio de oficinas clase A de 15 pisos con certificación LEED',
      location: 'Calle 100 #15-30, Bogotá',
      budget: 12000000000,
      startDate: new Date('2025-06-15'),
      endDate: new Date('2027-02-28'),
      status: 'in_progress',
      category: comercial._id,
    },
    {
      name: 'Planta Logística Zona Franca',
      description: 'Centro de distribución de 20.000 m² con muelles de carga y oficinas administrativas',
      location: 'Km 5 Vía Yumbo, Cali',
      budget: 15000000000,
      startDate: new Date('2025-09-01'),
      status: 'planned',
      category: industrial._id,
    },
    {
      name: 'Viviendas del Sol',
      description: 'Urbanización de 80 casas de interés social con parque central y salón comunal',
      location: 'Vereda El Placer, Pereira',
      budget: 4200000000,
      startDate: new Date('2024-11-01'),
      endDate: new Date('2025-12-20'),
      status: 'in_progress',
      category: residencial._id,
    },
    {
      name: 'Puente Peatonal La Estación',
      description: 'Puente metálico de 45 metros sobre la vía férrea con rampas de accesibilidad',
      location: 'Calle 26 con Av. Caracas, Bogotá',
      budget: 950000000,
      startDate: new Date('2025-01-10'),
      endDate: new Date('2025-05-30'),
      status: 'completed',
      category: infraestructura._id,
    },
    {
      name: 'Hotel Boutique El Campestre',
      description: 'Hotel de 40 habitaciones con restaurante, spa y salones de eventos',
      location: 'Vereda La Esperanza, Armenia',
      budget: 3800000000,
      startDate: new Date('2025-07-01'),
      status: 'planned',
      category: comercial._id,
    },
    {
      name: 'Bodega Frigorífica Norte',
      description: 'Bodega de almacenamiento refrigerado de 5.000 m² para productos perecederos',
      location: 'Autopista Norte #200-15, Bogotá',
      budget: 6200000000,
      startDate: new Date('2025-04-01'),
      endDate: new Date('2026-01-30'),
      status: 'in_progress',
      category: industrial._id,
    },
    {
      name: 'Condominio Altos del Lago',
      description: 'Edificio de 60 apartamentos de lujo frente al lago con acabados premium',
      location: 'Av. El Poblado #20-45, Medellín',
      budget: 9800000000,
      startDate: new Date('2026-02-01'),
      status: 'planned',
      category: residencial._id,
    },
  ]);
  console.log('Proyectos de construcción insertados');

  console.log('Seed completado exitosamente');
  await disconnectDB();
}

seed().catch((err: unknown) => {
  console.error('Seed fallido:', err);
  process.exit(1);
});
