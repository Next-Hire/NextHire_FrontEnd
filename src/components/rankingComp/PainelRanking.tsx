"use client";

import { Funnel, Search } from "lucide-react";
import CardRanking from "@/components/cardRanking/cardRanking";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectItem,
} from "@/components/select/select";
import {
  CandidatoComPosicao,
  DESCRICAO_FILTRO,
  TipoFiltro,
  obterDadosNotaCard,
} from "./rankingUtils";

type PainelRankingProps = {
  candidatos: CandidatoComPosicao[];
  totalCandidatos: number;
  candidatoSelecionadoId?: number;
  pesquisa: string;
  onPesquisaChange: (valor: string) => void;
  filter: TipoFiltro;
  onFilterChange: (valor: TipoFiltro) => void;
  onSelecionarCandidato: (candidatoId: number) => void;
};

export default function PainelRanking({candidatos, totalCandidatos, candidatoSelecionadoId, pesquisa, onPesquisaChange, filter, onFilterChange, onSelecionarCandidato}: PainelRankingProps) {
  return (
    <section className="card flex flex-col gap-5 w-full min-h-0 lg:h-0 lg:min-h-full lg:overflow-hidden">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl text-blue-950 font-bold font-(family-name:--font-instrument-sans) flex gap-2 items-center">
          Ranking
          <span className="font-medium text-xl text-blue-950">
            ({candidatos.length}
            {pesquisa.trim() ? ` de ${totalCandidatos}` : ""} candidatos)
          </span>
        </h2>
        <p className="text-base font-medium text-gray-600 font-(family-name:--font-jost)">
          {DESCRICAO_FILTRO[filter]}
        </p>
      </div>

      {/* Barra de busca + filtro */}
      <div className="flex items-center gap-2 w-full">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute inset-y-0 left-3.5 my-auto h-4 w-4 text-current" />
          <input
            type="text"
            value={pesquisa}
            onChange={(e) => onPesquisaChange(e.target.value)}
            placeholder="Buscar candidato..."
            className="inputFiltro w-full h-10 pl-10!"
          />
        </div>

        <SelectRoot<TipoFiltro>
          value={filter}
          onValueChange={(val) => {
            if (val) onFilterChange(val);
          }}
        >
          <SelectTrigger
            aria-label="Filtrar candidatos"
            className="w-14! h-10! flex items-center justify-center"
          >
            <Funnel className="h-4 w-4 shrink-0" />
            <span className="sr-only">
              <SelectValue placeholder="Filtro" />
            </span>
          </SelectTrigger>

          <SelectPortal>
            <SelectPositioner align="end">
              <SelectPopup className="min-w-40">
                <SelectItem value="Geral">Geral</SelectItem>
                <SelectItem value="Soft-skill">Soft-skill</SelectItem>
                <SelectItem value="Hard-skill">Hard-skill</SelectItem>
                <SelectItem value="Situacao">Situação</SelectItem>
              </SelectPopup>
            </SelectPositioner>
          </SelectPortal>
        </SelectRoot>
      </div>

      {/* Lista de cards */}
      <div className="flex flex-col gap-3 min-h-0 lg:overflow-y-auto lg:flex-1 pr-1">
        {candidatos.length > 0 ? (
          candidatos.map((candidato) => {
            const { notaExibida, possuiNotaNoFiltro, avaliacaoParcial } =
              obterDadosNotaCard(candidato, filter);

            return (
              <CardRanking
                key={candidato.candidatoId}
                posicao={candidato.posicao}
                nome={candidato.nome}
                nota={notaExibida}
                compatibilidade={notaExibida}
                possuiAvaliacao={possuiNotaNoFiltro}
                avaliacaoParcial={avaliacaoParcial}
                selected={candidato.candidatoId === candidatoSelecionadoId}
                onClick={() => onSelecionarCandidato(candidato.candidatoId)}
              />
            );
          })
        ) : (
          <p className="text-sm text-gray-500 text-center py-6 font-(family-name:--font-jost)">
            Nenhum candidato encontrado para &ldquo;{pesquisa}&rdquo;.
          </p>
        )}
      </div>
    </section>
  );
}