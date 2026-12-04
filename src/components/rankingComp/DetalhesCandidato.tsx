"use client";

import AnotacoesCandidato from "./AnotacoesCandidato";
import ScoreRing from "./ScoreRing";
import { CandidatoComPosicao, obterInicial } from "./rankingUtils";

type DetalhesCandidatoProps = {
  candidato: CandidatoComPosicao | null;
  carregandoAnotacao: boolean;
  onSalvarAnotacao: (conteudo: string) => Promise<boolean>;
};

export default function DetalhesCandidato({  candidato,   carregandoAnotacao,   onSalvarAnotacao, }: DetalhesCandidatoProps) {
  if (!candidato) {
    return (
      <section className="card flex items-center justify-center">
        <p className="text-gray-600 font-(family-name:--font-jost)">
          Nenhum candidato inscrito neste processo seletivo.
        </p>
      </section>
    );
  }

  return (
    <section className="card flex flex-col gap-6">
      <div className="flex items-center justify-between font-(family-name:--font-instrument-sans)">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-14 h-14 bg-blue-950 rounded-full text-2xl text-white font-semibold">
            <p>{obterInicial(candidato.nome)}</p>
          </div>
          <div>
            <h2 className="text-2xl font-medium text-blue-950">
              {candidato.nome}
            </h2>
            <p className="text-sm text-gray-600 font-(family-name:--font-jost)">
              {candidato.email} • {candidato.progresso}
            </p>
          </div>
        </div>
      </div>

      {/* Gráficos de pontuação */}
      <div className="flex flex-wrap items-start gap-8 px-2 font-(family-name:--font-jost)">
        <ScoreRing value={candidato.hardSkills} label="Hard-skill" />
        <ScoreRing value={candidato.softSkills} label="Soft-skill" />
        <ScoreRing value={candidato.situacao} label="Situação" />
        <ScoreRing
          value={candidato.notaGeralPercentual}
          label="Total"
          horizontal
        />
      </div>

      {/* Informações e anotações */}
      <div className="border border-blue-950/30 rounded-xl p-5 flex flex-col gap-4 text-blue-950">
        <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
          <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
            Avaliação do questionário
          </h3>
          <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
            {candidato.comentarioRespostas ??
              "Como o candidato ainda não finalizou o questionário, não possui avaliação do questionário por IA."}
          </p>
        </div>

        <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-1.5">
          <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
            Avaliação do currículo
          </h3>
          <p className="text-sm text-blue-950 font-(family-name:--font-jost)">
            {candidato.comentarioCurriculo ??
              "Candidato ainda não possui avaliação do currículo pela IA."}
          </p>
        </div>

        <AnotacoesCandidato
          key={candidato.candidatoId}
          anotacoes={candidato.anotacoes}
          totalAnotacoes={candidato.totalAnotacoes}
          carregando={carregandoAnotacao}
          onSalvar={onSalvarAnotacao}
        />
      </div>
    </section>
  );
}