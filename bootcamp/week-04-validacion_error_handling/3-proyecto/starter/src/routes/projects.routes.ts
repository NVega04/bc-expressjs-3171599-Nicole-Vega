// ============================================
// ROUTES — Endpoints de proyectos Construimos SAS
// Prefijo base: /api/v1/projects
// ============================================
import { Router } from 'express';
import * as controller from '../controllers/projects.controller';

const router = Router();

// CRUD completo de proyectos de construcción
router.get('/', controller.getAll);
router.get('/:id', controller.getById);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

export default router;
