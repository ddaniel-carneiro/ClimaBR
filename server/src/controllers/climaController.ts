import { Request, Response } from 'express';
import { ClimaResponse } from '../types/index.js';
import { ClimaService } from '../services/climaService.js';
import { IBGEService } from '../services/ibgeService.js';

export class ClimaController {
  static async obterClimaCidade(req: Request, res: Response): Promise<void> {
    try {
      const { nome_cidade } = req.params;

      if (!nome_cidade || typeof nome_cidade !== 'string' || nome_cidade.trim() === '') {
        res.status(400).json({ erro: 'Nome de cidade inválido' });
        return;
      }

      // Extrair UF do query param (obrigatório para validação)
      const uf = (req.query.uf as string)?.toUpperCase() || '';
      
      if (!uf || !/^[A-Z]{2}$/.test(uf)) {
        res.status(400).json({ erro: 'UF obrigatória e deve conter 2 letras' });
        return;
      }

      console.log(`Buscando clima para: ${nome_cidade}, ${uf}`);

      // Validar se a cidade existe
      const cidadeExiste = await IBGEService.validarCidade(nome_cidade, uf);
      if (!cidadeExiste) {
        res.status(404).json({ erro: 'Cidade não encontrada' });
        return;
      }

      // Obter coordenadas
      const coordenadas = await IBGEService.obterCoordenadasCidade(nome_cidade, uf);

      // Obter dados de clima
      const clima = await ClimaService.obterClima(coordenadas.lat, coordenadas.lon);

      const response: ClimaResponse = {
        nome: nome_cidade,
        estado: uf,
        clima,
        coordenadas: {
          latitude: coordenadas.lat,
          longitude: coordenadas.lon
        },
        consultado_em: new Date().toISOString()
      };

      res.status(200).json(response);
    } catch (error: any) {
      console.error('Erro em obterClimaCidade:', error);

      if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
        res.status(503).json({ erro: 'Serviço externo indisponível (timeout)' });
        return;
      }

      if (error.message === 'Cidade não encontrada') {
        res.status(404).json({ erro: 'Cidade não encontrada' });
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
