export interface CidadeResponse {
  nome: string;
  estado: string;
  sigla: string;
  latitude: number;
  longitude: number;
}

export interface ClimaData {
  temperatura: number;
  velocidade_vento: number;
  condicao: string;
}

export interface ClimaResponse {
  nome: string;
  estado: string;
  clima: ClimaData;
  coordenadas: {
    latitude: number;
    longitude: number;
  };
  consultado_em: string;
}

export interface CidadesListResponse {
  estado: string;
  sigla: string;
  cidades: CidadeResponse[];
  total: number;
}

export interface HealthResponse {
  status: string;
  versao: string;
  timestamp: string;
}
