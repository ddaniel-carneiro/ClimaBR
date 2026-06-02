import { Router } from 'express';
import { ClimaController } from '../controllers/climaController.js';

const router = Router();

router.get('/clima/:nome_cidade', ClimaController.obterClimaCidade);

export default router;
