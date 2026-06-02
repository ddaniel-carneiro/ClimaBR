import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Loader2 } from "lucide-react";

interface SearchFormProps {
  onSearch: (nomeCidade: string, uf: string) => void;
  loading: boolean;
}

const ESTADOS_BRASIL = [
  { sigla: "AC", nome: "Acre" },
  { sigla: "AL", nome: "Alagoas" },
  { sigla: "AP", nome: "Amapá" },
  { sigla: "AM", nome: "Amazonas" },
  { sigla: "BA", nome: "Bahia" },
  { sigla: "CE", nome: "Ceará" },
  { sigla: "DF", nome: "Distrito Federal" },
  { sigla: "ES", nome: "Espírito Santo" },
  { sigla: "GO", nome: "Goiás" },
  { sigla: "MA", nome: "Maranhão" },
  { sigla: "MT", nome: "Mato Grosso" },
  { sigla: "MS", nome: "Mato Grosso do Sul" },
  { sigla: "MG", nome: "Minas Gerais" },
  { sigla: "PA", nome: "Pará" },
  { sigla: "PB", nome: "Paraíba" },
  { sigla: "PR", nome: "Paraná" },
  { sigla: "PE", nome: "Pernambuco" },
  { sigla: "PI", nome: "Piauí" },
  { sigla: "RJ", nome: "Rio de Janeiro" },
  { sigla: "RN", nome: "Rio Grande do Norte" },
  { sigla: "RS", nome: "Rio Grande do Sul" },
  { sigla: "RO", nome: "Rondônia" },
  { sigla: "RR", nome: "Roraima" },
  { sigla: "SC", nome: "Santa Catarina" },
  { sigla: "SP", nome: "São Paulo" },
  { sigla: "SE", nome: "Sergipe" },
  { sigla: "TO", nome: "Tocantins" }
];

export function SearchForm({ onSearch, loading }: SearchFormProps) {
  const [nomeCidade, setNomeCidade] = useState("");
  const [uf, setUf] = useState("SP");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nomeCidade.trim()) {
      onSearch(nomeCidade, uf);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col gap-3 md:flex-row md:gap-2">
        <Input
          type="text"
          placeholder="Digite o nome da cidade..."
          value={nomeCidade}
          onChange={(e) => setNomeCidade(e.target.value)}
          disabled={loading}
          className="flex-1 h-10 md:h-12"
        />
        
        <Select value={uf} onValueChange={setUf} disabled={loading}>
          <SelectTrigger className="w-full md:w-32 h-10 md:h-12">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ESTADOS_BRASIL.map((estado) => (
              <SelectItem key={estado.sigla} value={estado.sigla}>
                {estado.sigla}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          type="submit"
          disabled={loading || !nomeCidade.trim()}
          className="w-full md:w-auto h-10 md:h-12 gap-2 bg-blue-600 hover:bg-blue-700"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Buscando...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Buscar
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
