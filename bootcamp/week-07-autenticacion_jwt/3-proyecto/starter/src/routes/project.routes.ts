import { Router } from 'express';
import * as projectController from '../controllers/project.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

// ============================================
// RUTAS DE PROYECTO — Construimos SAS
// ============================================
// Rutas CRUD protegidas para proyectos de
// construcción. Montadas en /api/v1/projects
// desde app.ts.

const router = Router();

// Todas las rutas de proyecto requieren autenticación
router.use(authMiddleware);

router.get('/', projectController.getAll);
router.get('/:id', projectController.getById);
router.post('/', projectController.create);
router.patch('/:id', projectController.update);
router.delete('/:id', projectController.remove);

export default router;
