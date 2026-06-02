import { useState } from "react";
import { SearchForm } from "../components/SearchForm";
import { ClimaCard } from "../components/ClimaCard";
import { CidadesList } from "../components/CidadesList";
import { useClima } from "../hooks/useClima";
import { useCidades } from "../hooks/useCidades";
import { Cloud } from "lucide-react";

export function HomePage() {
  const [ufSelecionado, setUfSelecionado] = useState("SP");
  const { data: climaData, loading: climaLoading, error: climaError, buscarClima } = useClima();
  const { data: cidadesData, loading: cidadesLoading, error: cidadesError, buscarCidades } = useCidades();

  const handleBuscarClima = async (nomeCidade: string, uf: string) => {
    try {
      await buscarClima(nomeCidade, uf);
      setUfSelecionado(uf);
      // Carrega cidades do mesmo estado
      await buscarCidades(uf, 5);
    } catch (error) {
      console.error("Erro ao buscar clima:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Cloud className="w-10 h-10 text-cyan-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">ClimaBR</h1>
          </div>
          <p className="text-cyan-200 text-lg">
            Agregação de Dados Climáticos e Geográficos de Cidades Brasileiras
          </p>
        </div>

        {/* Search Section */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 mb-8">
          <SearchForm onSearch={handleBuscarClima} loading={climaLoading} />
        </div>

        {/* Error Message */}
        {climaError && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded-lg">
            <p className="text-red-200 font-semibold">Erro na Busca</p>
            <p className="text-red-100 text-sm mt-1">{climaError}</p>
          </div>
        )}

        {/* Results Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Clima Card */}
          <div>
            {climaLoading && (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 text-center">
                <p className="text-cyan-200">Carregando dados de clima...</p>
              </div>
            )}
            {climaData && <ClimaCard data={climaData} />}
            {!climaLoading && !climaData && (
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 border border-white/20 text-center">
                <Cloud className="w-12 h-12 text-cyan-400 mx-auto mb-3 opacity-50" />
                <p className="text-cyan-300">Busque uma cidade para ver o clima</p>
              </div>
            )}
          </div>

          {/* Cidades List */}
          <div>
            <CidadesList
              data={cidadesData}
              loading={cidadesLoading}
              error={cidadesError}
              uf={ufSelecionado}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-cyan-300 text-sm">
            API v1.0 | Dados fornecidos por IBGE, Nominatim e Open-Meteo
          </p>
        </div>
      </div>
    </div>
  );
}
