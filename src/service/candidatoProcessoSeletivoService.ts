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


// fazer a requisicao dps