import { useState } from 'react';
import { ClimaResponse } from '../types/api';

interface UseClimaState {
  data: ClimaResponse | null;
  loading: boolean;
  error: string | null;
}

export function useClima() {
  const [state, setState] = useState<UseClimaState>({
    data: null,
    loading: false,
    error: null
  });

  const buscarClima = async (nomeCidade: string, uf: string) => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(
        `/api/v1/clima/${encodeURIComponent(nomeCidade)}?uf=${uf.toUpperCase()}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.erro || 'Erro ao buscar clima');
      }

      const data = await response.json();
      setState({ data, loading: false, error: null });
      return data;
    } catch (error: any) {
      const errorMessage = error.message || 'Erro ao buscar dados de clima';
      setState({ data: null, loading: false, error: errorMessage });
      throw error;
    }
  };

  return { ...state, buscarClima };
}
