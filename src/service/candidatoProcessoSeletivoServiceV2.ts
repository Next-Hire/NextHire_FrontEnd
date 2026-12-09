import { ClassificacaoQuestaoFiltro, RespostasCandidatoProcessoDTO } from "@/@types/consumoModalCandidato";
import { api } from "./api";

export interface AnotacaoPainelDTO {
  anotacaoId: number;
  gestorId: number;
  nomeGestor: string;
  conteudo: string;
}

export interface ItemCandidatoPainelDTO {
  candidatoId: number;
  nome: string;
  email: string;
  statusRelacao: "avanca" | "considera" | "nao_avanca";
  progresso: string;
  softSkills: number ;
  hardSkills: number ;
  situacao: number ;
  notaGeralPercentual: number ;
  notaGeral: number ;
  possuiAvaliacaoAgente: boolean;
  comentarioRespostas: string ;
  comentarioCurriculo: string ;
  totalAnotacoes: number;
  anotacoes: AnotacaoPainelDTO[];
} 

export interface PainelProcessoSeletivoDTO {
  processoSeletivoId: number;
  vagaId: number;
  tituloProcesso: string;
  area: string;
  totalCandidatos: number;
  candidatos: ItemCandidatoPainelDTO[];
}


export const candidatoProcessoSeletivoService = {
  async buscarRespostasPorProcessoSeletivoECandidato(candId: number, processoId: number, options?: {
    classificacao?: ClassificacaoQuestaoFiltro
    signal?: AbortSignal
  }, ) : Promise<RespostasCandidatoProcessoDTO>
  {
    const { data } = await api.get<RespostasCandidatoProcessoDTO>(
      `/RespostasCandidato/candidato/${candId}/processoSeletivo/${processoId}`,
      {
        params: options?.classificacao
          ? { classificacao: options.classificacao }
          : undefined,
        signal: options?.signal,
      },)
      return data

    }
}