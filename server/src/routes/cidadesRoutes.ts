import { Router } from 'express';
import { CidadesController } from '../controllers/cidadesController.js';

const router = Router();

router.get('/cidades/:sigla_uf', CidadesController.obterCidadesPorUF);

export default router;
