'use client';

import { useRouter } from "next/navigation";
import { tipoPrioridade, lerProcessoSeletivoDTO } from "@/@types/processoTypes";

interface cardPropsConsumo {
  prioridade_vaga_enum: tipoPrioridade;
  dados: lerProcessoSeletivoDTO;
}

const configuracaoPrioridadeConsumo: Record<
  tipoPrioridade,
  {
    texto: string;
    corTexto: string;
    borda: string;
    fundo: string;
  }
> = {
  "Prioridade Baixa": {
    texto: "Prioridade Baixa",
    corTexto: "text-green-900",
    borda: "border-green-200",
    fundo: "bg-green-200",
  },
  "Prioridade Média": {
    texto: "Prioridade Média",
    corTexto: "text-yellow-900",
    borda: "border-yellow-200",
    fundo: "bg-yellow-200",
  },
  "Prioridade Alta": {
    texto: "Prioridade Alta",
    corTexto: "text-red-900",
    borda: "border-red-200",
    fundo: "bg-red-200",
  },
};

export function CardProcessoSeletivo2({
  prioridade_vaga_enum,
  dados,
}: cardPropsConsumo) {
  const router = useRouter();
  const estiloAtual =
    configuracaoPrioridadeConsumo[prioridade_vaga_enum] ||
    configuracaoPrioridadeConsumo["Prioridade Baixa"];

  return (
    <article
      className={`w-full min-w-0 bg-white rounded-lg py-4 shadow-md px-4 flex flex-col justify-between font-(family-name:--font-instrument-sans) border-l-8 ${estiloAtual.borda} gap-4`}
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="font-semibold text-xl sm:text-2xl text-blue-950 min-w-0 wrap-break-word">
          {dados.nomeVaga}
        </h4>

        <div
          className={`${estiloAtual.fundo} rounded-lg flex items-center justify-center text-md font-semibold px-4 py-1 text-center whitespace-nowrap font-(family-name:--font-jost)`}
        >
          <p className={`${estiloAtual.corTexto}`}>{estiloAtual.texto}</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div className="font-semibold text-base text-gray-600 space-y-1 font-(family-name:--font-jost)">
          <p>
            Setor: <span className="font-medium">{dados.nomeSetor}</span>
          </p>
          <p>
            Gestor: <span className="font-medium">{dados.nomeGestor}</span>
          </p>
          <p>
            Total de candidatos:{" "}
            <span className="font-medium">{dados.totalCandidatos}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="botaoEscuro"
            onClick={() => router.push(`/ranking/${dados.processoSeletivoId}`)}
          >
            Detalhes do processo
          </button>
          <button
            type="button"
            className="botaoClaro"
            onClick={() => router.push(`/detalhe-vaga/${dados.vagaId}`)}
          >
            Detalhes da vaga
          </button>
        </div>
      </div>
    </article>
  );
}