export type ClassificacaoQuestaoFiltro =
  | "comportamental"
  | "tecnica"
  | "situacional";

export interface AlternativaRespostaDTO {
  alternativaId: number;
  textoAlternativa: string;
  alternativaCorreta: boolean;
}

export interface RespostaCandidatoItemDTO {
  questaoId: number;
  textoQuestao: string;
  classificacaoQuestao: string | number;
  classificacaoLabel: string; // "Comportamental" | "Técnica" | "Situacional"
  tipoQuestao: string | number;
  tipoQuestaoLabel: string;
  respostaCandidato: unknown;
  alternativas: AlternativaRespostaDTO[];
}

export interface QuestionarioAgrupadoDTO {
  classificacao: string | number;
  classificacaoLabel: string;
  totalRespondidas: number;
  respostas: RespostaCandidatoItemDTO[];
}

export interface RespostasCandidatoProcessoDTO {
  processoSeletivoId: number;
  tituloProcesso: string;
  vagaId: number;
  tituloVaga: string;
  candidatoId: number;
  nomeCandidato: string;
  totalRespondidas: number;
  classificacoesRespondidas: string[];
  grupos: QuestionarioAgrupadoDTO[];
}