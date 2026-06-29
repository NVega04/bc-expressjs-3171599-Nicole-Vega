// ============================================
// ROUTES: Proyectos de construcción (/api/v1/projects)
// Dominio: Construimos SAS — Construcción
// ============================================

import { Router } from 'express';
import * as ctrl from '../controllers/project.controller';

const router = Router();

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

export default router;
