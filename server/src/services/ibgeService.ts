import axios from 'axios';
import { CidadeResponse } from '../types/index.js';

const IBGE_API = 'https://servicodados.ibge.gov.br/api/v1';

export class IBGEService {
  static async obterCidadesPorEstado(sigla: string, limite: number = 5): Promise<CidadeResponse[]> {
    try {
      const uf = sigla.toUpperCase();
      
      // Validar sigla
      if (!/^[A-Z]{2}$/.test(uf)) {
        throw new Error('UF inválida');
      }

      console.log(`Buscando cidades para UF: ${uf}`);
      
      const response = await axios.get(
        `${IBGE_API}/localidades/estados/${uf}/municipios`,
        { timeout: 5000 }
      );

      if (!Array.isArray(response.data)) {
        throw new Error('Resposta inválida da API IBGE');
      }

      const cidades = response.data
        .slice(0, limite)
        .map((municipio: any) => ({
          nome: municipio.nome,
          estado: municipio.microrregiao?.mesorregiao?.estado?.nome || '',
          sigla: uf,
          latitude: 0, // IBGE não fornece coordenadas
          longitude: 0
        }));

      return cidades;
    } catch (error) {
      console.error('Erro ao buscar cidades IBGE:', error);
      throw error;
    }
  }

  static async obterCoordenadasCidade(nomeCidade: string, uf: string): Promise<{ lat: number; lon: number }> {
    try {
      console.log(`Buscando coordenadas para: ${nomeCidade}, ${uf}`);
      
      // Usar API OpenStreetMap Nominatim como fallback
      const response = await axios.get(
        'https://nominatim.openstreetmap.org/search',
        {
          params: {
            q: `${nomeCidade}, ${uf}, Brazil`,
            format: 'json',
            limit: 1
          },
          timeout: 5000,
          headers: {
            'User-Agent': 'ClimaBR-API/1.0'
          }
        }
      );

      if (!response.data || response.data.length === 0) {
        throw new Error('Cidade não encontrada');
      }

      return {
        lat: parseFloat(response.data[0].lat),
        lon: parseFloat(response.data[0].lon)
      };
    } catch (error) {
      console.error('Erro ao buscar coordenadas:', error);
      throw error;
    }
  }

  static async validarCidade(nomeCidade: string, uf: string): Promise<boolean> {
    try {
      const cidades = await this.obterCidadesPorEstado(uf, 100);
      const existe = cidades.some(c => c.nome.toLowerCase() === nomeCidade.toLowerCase());
      return existe;
    } catch (error) {
      console.error('Erro ao validar cidade:', error);
      return false;
    }
  }
}
