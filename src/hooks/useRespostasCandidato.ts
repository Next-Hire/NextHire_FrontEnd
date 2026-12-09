import { useCallback, useEffect, useState } from "react";
import { candidatoProcessoSeletivoService } from "@/service/candidatoProcessoSeletivoServiceV2"; // ajuste o caminho se necessário
import type {
  ClassificacaoQuestaoFiltro,
  RespostasCandidatoProcessoDTO,
} from "@/@types/consumoModalCandidato";

interface UseRespostasCandidatoParams {
  processoSeletivoId?: number | null;
  candidatoId?: number | null;
  classificacao?: ClassificacaoQuestaoFiltro;
}

export function useRespostasCandidato({
  processoSeletivoId,
  candidatoId,
  classificacao,
}: UseRespostasCandidatoParams) {
  const [respostas, setRespostas] =
    useState<RespostasCandidatoProcessoDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buscar = useCallback(
    async (signal?: AbortSignal) => {
      if (!processoSeletivoId || !candidatoId) {
        setRespostas(null);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data =
          await candidatoProcessoSeletivoService.buscarRespostasPorProcessoSeletivoECandidato(
            candidatoId,
            processoSeletivoId,
            { classificacao, signal },
          );

        if (!signal?.aborted) {
          setRespostas(data);
        }
      } catch (err: unknown) {
        if (signal?.aborted) return;

        if (
          typeof err === "object" &&
          err !== null &&
          "name" in err &&
          (err.name === "CanceledError" || err.name === "AbortError")
        ) {
          return;
        }

        setRespostas(null);
        setError("Não foi possível carregar as respostas do questionário.");
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [processoSeletivoId, candidatoId, classificacao],
  );

  useEffect(() => {
    const controller = new AbortController();
    void buscar(controller.signal);

    return () => {
      controller.abort();
    };
  }, [buscar]);

  return {
    respostas,
    grupos: respostas?.grupos ?? [],
    classificacoesRespondidas: respostas?.classificacoesRespondidas ?? [],
    totalRespondidas: respostas?.totalRespondidas ?? 0,
    loadingRespostas: loading,
    erroRespostas: error,
    recarregarRespostas: () => buscar(),
  };
}