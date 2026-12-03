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
  softSkills: number | null;
  hardSkills: number | null;
  situacao: number | null;
  notaGeralPercentual: number | null;
  notaGeral: number | null;
  possuiAvaliacaoAgente: boolean;
  comentarioRespostas: string | null;
  comentarioCurriculo: string | null;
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


// fazer a requisicao dps