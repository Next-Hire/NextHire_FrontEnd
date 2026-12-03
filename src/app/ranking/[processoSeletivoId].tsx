'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { PainelProcessoSeletivoDTO } from "@/@types/rankingTypes";

export default function PaginaRanking() {
  const params = useParams<{ processoSeletivoId: string }>();
  const processoSeletivoId = Number(params.processoSeletivoId);

  const [painel, setPainel] = useState<PainelProcessoSeletivoDTO | null>(null);
  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    if (!processoSeletivoId || Number.isNaN(processoSeletivoId)) return;

    async function carregarPainel() {
      setCarregando(true);
      try {
        const query = busca.trim()
          ? `?busca=${encodeURIComponent(busca.trim())}`
          : "";

        // Troque pela chamada do seu service/hook (axios ou api.get)
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/CandidatoProcessoSeletivo/processoV2/${processoSeletivoId}/painel${query}`
        );

        const data: PainelProcessoSeletivoDTO = await res.json();
        setPainel(data);
      } finally {
        setCarregando(false);
      }
    }

    carregarPainel();
  }, [processoSeletivoId, busca]);

  if (carregando && !painel) return <p>Carregando ranking...</p>;
  if (!painel) return <p>Processo seletivo não encontrado.</p>;

  return (
    <main>
      <h1>{painel.tituloProcesso}</h1>
      <p>{painel.area} • {painel.totalCandidatos} candidatos</p>

      {/* Exemplo de renderização da lista */}
      {painel.candidatos.map((c) => (
        <div key={c.candidatoId}>
          <strong>{c.nome}</strong> — {c.progresso} — Nota: {c.notaGeral ?? "-"}
        </div>
      ))}
    </main>
  );
}