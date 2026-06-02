import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { CidadesListResponse } from "../types/api";
import { MapPin, Loader2 } from "lucide-react";

interface CidadesListProps {
  data: CidadesListResponse | null;
  loading: boolean;
  error: string | null;
  uf: string;
}

export function CidadesList({ data, loading, error, uf }: CidadesListProps) {
  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <p className="text-red-700 font-semibold">Erro ao carregar cidades</p>
          <p className="text-red-600 text-sm mt-1">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-blue-600" />
          <span className="text-gray-600">Carregando cidades...</span>
        </CardContent>
      </Card>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          Principais Cidades de {data.sigla}
        </CardTitle>
        <p className="text-sm text-gray-500 mt-2">Total: {data.total} cidades</p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-2">
          {data.cidades.map((cidade, index) => (
            <div
              key={index}
              className="p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-100 hover:border-blue-300 transition-colors"
            >
              <p className="font-semibold text-gray-900">{cidade.nome}</p>
              <p className="text-xs text-gray-500 mt-1">
                Estado: {cidade.sigla}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
