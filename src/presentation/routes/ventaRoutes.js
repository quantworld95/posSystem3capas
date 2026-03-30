import { Router } from 'express';
import * as ventaController from '../controllers/ventaController.js';

const router = Router();

router.get('/', ventaController.listar);
router.get('/:id', ventaController.obtenerPorId);
router.post('/', ventaController.generar);

export default router;
