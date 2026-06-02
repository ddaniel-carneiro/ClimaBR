import { Request, Response } from 'express';
import { CidadesListResponse } from '../types/index.js';
import { IBGEService } from '../services/ibgeService.js';

export class CidadesController {
  static async obterCidadesPorUF(req: Request, res: Response): Promise<void> {
    try {
      const { sigla_uf } = req.params;
      const limite = parseInt(req.query.limite as string) || 5;

      if (!sigla_uf || typeof sigla_uf !== 'string') {
        res.status(400).json({ erro: 'Sigla UF inválida' });
        return;
      }

      const uf = sigla_uf.toUpperCase();

      if (!/^[A-Z]{2}$/.test(uf)) {
        res.status(400).json({ erro: 'UF deve conter 2 letras maiúsculas' });
        return;
      }

      if (isNaN(limite) || limite < 1 || limite > 100) {
        res.status(400).json({ erro: 'Limite deve estar entre 1 e 100' });
        return;
      }

      console.log(`Buscando cidades para UF: ${uf}, limite: ${limite}`);

      const cidades = await IBGEService.obterCidadesPorEstado(uf, limite);

      if (cidades.length === 0) {
        res.status(404).json({ erro: 'UF não encontrada' });
        return;
      }

      const response: CidadesListResponse = {
        estado: cidades[0].estado || uf,
        sigla: uf,
        cidades,
        total: cidades.length
      };

      res.status(200).json(response);
    } catch (error: any) {
      console.error('Erro em obterCidadesPorUF:', error);

      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        res.status(503).json({ erro: 'Serviço externo indisponível (timeout)' });
        return;
      }

      if (error.message === 'UF inválida') {
        res.status(400).json({ erro: 'UF inválida' });
        return;
      }

      res.status(503).json({ erro: 'Serviço externo indisponível' });
    }
  }
}
