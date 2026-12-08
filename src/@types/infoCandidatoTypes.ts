export interface FormacaoAcademicaDTO {
  nomeDaEscolaridade: string;
  tipoDeEscolaridade: string;
  periodoAnos: number;
  dataInicio: string;
  dataEncerramento: string;
  instituicao: string;
}

export interface IdiomaDTO {
  idioma: string;
  nivel: string;
}

export interface ContatoDTO {
  tipo: string;
  valor: string;
}

export type SituacaoProfissional = "empregado" | "desempregado" | string;

export interface InformacaoCandidatoResponseDTO {
  infoCandidatoId: number;
  candidatoId: number;
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaDTO[];
  idioma: IdiomaDTO[];
  resumo: string;
  telefone: string;
  contato: ContatoDTO[] | null;
  endereco: string | null;
  situacaoProfissional: SituacaoProfissional;
  habilidade: string[];
}

export interface AtualizarInformacaoCandidatoDTO {
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaDTO[];
  idioma: IdiomaDTO[];
  resumo: string;
  telefone: string;
  contato: ContatoDTO[] | null;
  endereco: string | null;
  situacaoProfissional: SituacaoProfissional;
  habilidade: string[];
}

export interface AdicionarInformacaoCandidatoDTO extends AtualizarInformacaoCandidatoDTO {
  candidatoId: number;
}
