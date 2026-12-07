"use client";

import { useState } from "react";
import { toast } from "sonner";
import { ItemCandidatoPainelDTO } from "@/service/candidatoProcessoSeletivoService";

type AnotacoesCandidatoProps = {
  anotacoes: ItemCandidatoPainelDTO["anotacoes"];
  totalAnotacoes: number;
  carregando: boolean;
  onSalvar: (conteudo: string) => Promise<boolean>;
};

export default function AnotacoesCandidato({anotacoes,  totalAnotacoes, carregando, onSalvar, }: AnotacoesCandidatoProps) {
  const [comentario, setComentario] = useState("");

  async function handleSalvarAnotacao(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!comentario.trim()) {
      toast.warning("Escreva uma anotação antes de salvar.");
      return;
    }

    const salvo = await onSalvar(comentario.trim());
    if (salvo) {
      setComentario("");
    }
  }

  return (
    <div className="border border-blue-950/30 rounded-xl p-4 flex flex-col gap-3">
      <h3 className="font-(family-name:--font-instrument-sans) font-semibold text-base">
        Avaliações do candidato ({totalAnotacoes})
      </h3>

      {anotacoes.length > 0 && (
        <div className="flex flex-col gap-2">
          {anotacoes.map((anotacao) => (
            <div
              key={anotacao.anotacaoId}
              className="bg-blue-950/5 rounded-lg p-3 text-sm font-(family-name:--font-jost)"
            >
              <p className="font-semibold text-blue-950">
                {anotacao.nomeGestor}
              </p>
              <p className="text-gray-700">{anotacao.conteudo}</p>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSalvarAnotacao} className="flex flex-col gap-3">
        <textarea
          rows={4}
          value={comentario}
          onChange={(e) => setComentario(e.target.value)}
          placeholder="Escreva uma anotação sobre este candidato..."
          disabled={carregando}
          className="w-full rounded-lg border border-blue-950/30 p-3 text-sm text-blue-950 font-(family-name:--font-jost) focus:outline-none focus:border-blue-950 resize-y"
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={carregando}
            className="botaoEscuro disabled:opacity-60"
          >
            {carregando ? "Salvando..." : "Salvar avaliação"}
          </button>
        </div>
      </form>
    </div>
  );
}