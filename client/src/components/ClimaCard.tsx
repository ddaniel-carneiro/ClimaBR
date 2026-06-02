import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ClimaResponse } from "../types/api";
import { Cloud, Droplets, MapPin, Wind } from "lucide-react";

interface ClimaCardProps {
  data: ClimaResponse;
}

export function ClimaCard({ data }: ClimaCardProps) {
  return (
    <Card className="w-full bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <MapPin className="w-6 h-6 text-blue-600" />
          {data.nome}, {data.estado}
        </CardTitle>
        <p className="text-xs text-gray-500 mt-2">
          Atualizado: {new Date(data.consultado_em).toLocaleString("pt-BR")}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <div className="p-4 bg-white rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 mb-2">
              <Cloud className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-semibold text-gray-600">Condição</span>
            </div>
            <p className="text-lg font-bold text-gray-900">{data.clima.condicao}</p>
          </div>

          <div className="p-4 bg-white rounded-lg border border-red-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🌡️</span>
              <span className="text-sm font-semibold text-gray-600">Temperatura</span>
            </div>
            <p className="text-lg font-bold text-red-600">{data.clima.temperatura}°C</p>
          </div>

          <div className="p-4 bg-white rounded-lg border border-amber-100">
            <div className="flex items-center gap-2 mb-2">
              <Wind className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-semibold text-gray-600">Vento</span>
            </div>
            <p className="text-lg font-bold text-amber-600">{data.clima.velocidade_vento} km/h</p>
          </div>

          <div className="col-span-2 md:col-span-1 p-4 bg-white rounded-lg border border-green-100">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="w-5 h-5 text-green-600" />
              <span className="text-sm font-semibold text-gray-600">Coordenadas</span>
            </div>
            <p className="text-xs font-mono text-green-700 leading-relaxed">
              {data.coordenadas.latitude.toFixed(2)}°<br/>
              {data.coordenadas.longitude.toFixed(2)}°
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
