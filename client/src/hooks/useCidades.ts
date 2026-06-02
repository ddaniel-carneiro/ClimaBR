import { useState } from 'react';
import { CidadesListResponse } from '../types/api';

interface UseCidadesState {
  data: CidadesListResponse | null;
  loading: boolean;
  error: string | null;
}

export function useCidades() {
  const [state, setState] = useState<UseCidadesState>({
    data: null,
    loading: false,
    error: null
  });

  const buscarCidades = async (uf: string, limite: number = 5) => {
    setState({ data: null, loading: true, error: null });

    try {
      const response = await fetch(
        `/api/v1/cidades/${uf.toUpperCase()}?limite=${limite}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.erro || 'Erro ao buscar cidades');
      }

      const data = await response.json();
      setState({ data, loading: false, error: null });
      return data;
    } catch (error: any) {
      const errorMessage = error.message || 'Erro ao buscar cidades';
      setState({ data: null, loading: false, error: errorMessage });
      throw error;
    }
  };

  return { ...state, buscarCidades };
}
