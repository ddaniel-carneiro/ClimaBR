import axios from 'axios';
import { ClimaData } from '../types/index.js';

const OPEN_METEO_API = 'https://api.open-meteo.com/v1/forecast';

const condicaoMap: { [key: number]: string } = {
  0: 'Céu Limpo',
  1: 'Céu Limpo',
  2: 'Parcialmente Nublado',
  3: 'Nublado',
  45: 'Nevoeiro',
  48: 'Nevoeiro com Gelo',
  51: 'Chuvisco Leve',
  53: 'Chuvisco Moderado',
  55: 'Chuvisco Pesado',
  61: 'Chuva Leve',
  63: 'Chuva Moderada',
  65: 'Chuva Pesada',
  71: 'Neve Leve',
  73: 'Neve Moderada',
  75: 'Neve Pesada',
  80: 'Pancadas Leves',
  81: 'Pancadas Moderadas',
  82: 'Pancadas Pesadas',
  85: 'Neve em Pancadas Leve',
  86: 'Neve em Pancadas Pesada',
  95: 'Trovoada',
  96: 'Trovoada com Granizo Leve',
  99: 'Trovoada com Granizo Pesado'
};

export class ClimaService {
  static mapearCondicao(wmoCode: number): string {
    return condicaoMap[wmoCode] || 'Condição Desconhecida';
  }

  static async obterClima(latitude: number, longitude: number): Promise<ClimaData> {
    try {
      console.log(`Buscando clima para coordenadas: ${latitude}, ${longitude}`);
      
      const response = await axios.get(OPEN_METEO_API, {
        params: {
          latitude,
          longitude,
          current: 'temperature_2m,weather_code,wind_speed_10m',
          timezone: 'America/Fortaleza'
        },
        timeout: 5000
      });

      if (!response.data || !response.data.current) {
        throw new Error('Dados de clima inválidos');
      }

      const { current } = response.data;

      return {
        temperatura: Math.round(current.temperature_2m),
        velocidade_vento: Math.round(current.wind_speed_10m),
        condicao: this.mapearCondicao(current.weather_code)
      };
    } catch (error) {
      console.error('Erro ao buscar clima Open-Meteo:', error);
      throw error;
    }
  }
}
