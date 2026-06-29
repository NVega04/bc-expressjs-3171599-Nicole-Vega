# Proyecto Semana 06 — API REST con MongoDB + Mongoose

## Dominio

**Construimos SAS** — Empresa de construcción colombiana que gestiona proyectos de obra civil y arquitectónica.

## Entidades

### Categoría de Obra (`Category`) — Entidad Secundaria (sin referencias)

| Campo | Tipo | Requerido | Único | Descripción |
|-------|------|-----------|-------|-------------|
| `name` | `String` | Sí | Sí | Nombre de la categoría (máx. 100 caracteres) |
| `description` | `String` | No | No | Descripción de la categoría (máx. 500 caracteres) |

### Proyecto (`Project`) — Entidad Principal (referencia a Category)

| Campo | Tipo | Requerido | Descripción |
|-------|------|-----------|-------------|
| `name` | `String` | Sí | Nombre del proyecto (máx. 150 caracteres) |
| `description` | `String` | No | Descripción del proyecto (máx. 1000 caracteres) |
| `location` | `String` | Sí | Ubicación de la obra |
| `budget` | `Number` | Sí | Presupuesto en pesos colombianos (mín. 0) |
| `startDate` | `Date` | Sí | Fecha de inicio del proyecto |
| `endDate` | `Date` | No | Fecha estimada de finalización |
| `status` | `Enum` | No (default: `planned`) | `planned`, `in_progress`, `completed`, `cancelled` |
| `category` | `ObjectId` → `Category` | Sí | Categoría de obra a la que pertenece |

## Endpoints

### Categorías — `/api/v1/categories`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/v1/categories` | Listar todas las categorías (ordenadas por nombre) |
| `GET` | `/api/v1/categories/:id` | Obtener categoría por ID |
| `POST` | `/api/v1/categories` | Crear categoría |
| `PUT` | `/api/v1/categories/:id` | Actualizar categoría |
| `DELETE` | `/api/v1/categories/:id` | Eliminar categoría |

### Proyectos — `/api/v1/projects`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/v1/projects` | Listar proyectos (paginado + populate de categoría) |
| `GET` | `/api/v1/projects/:id` | Obtener proyecto por ID (con populate) |
| `POST` | `/api/v1/projects` | Crear proyecto |
| `PUT` | `/api/v1/projects/:id` | Actualizar proyecto |
| `DELETE` | `/api/v1/projects/:id` | Eliminar proyecto |

### Paginación

```
GET /api/v1/projects?page=1&limit=10&search=torres
```

Respuesta:
```json
{
  "data": [...],
  "total": 8,
  "page": 1,
  "totalPages": 1
}
```

## Manejo de Errores

| Código | Caso |
|--------|------|
| `400` | ID inválido (CastError) |
| `404` | Entidad no encontrada |
| `409` | Nombre duplicado (error 11000) |

## Seed

```bash
pnpm seed
```

Inserta **4 categorías** (Residencial, Comercial, Industrial, Infraestructura) y **8 proyectos** con datos realistas de construcción.

## Stack Técnico

```
Node.js 22   |   Express 5.1.0   |   TypeScript 5.8.3
Mongoose 9.4.1   |   MongoDB 7 (Docker)   |   Zod 4.3.6
```

## Inicio Rápido

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm seed
pnpm dev
```
