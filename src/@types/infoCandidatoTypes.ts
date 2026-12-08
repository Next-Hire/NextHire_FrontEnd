export interface FormacaoAcademicaDTO {
  nomeDaEscolaridade: string;
  tipoDeEscolaridade: string;
  instituicao: string;
  periodoAnos: number;
  dataInicio: string;
  dataEncerramento: string;
}

export interface IdiomaItemDTO {
  idioma: string;
  nivel: string;
}

export interface ContatoDTO {
  tipo: string;
  valor: string;
}

export type estadoProfissional = "empregado" | "desempregado";

export interface InformacaoCandidatoDTO {
  infoCandidatoId: number;
  candidatoId: number;
  nomeCandidato?: string;
  emailCandidato?: string;
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaDTO[];
  idioma?: IdiomaItemDTO[];
  resumo: string;
  telefone: string;
  contato?: ContatoDTO[] | null;
  endereco: string;
  situacaoProfissional?: estadoProfissional;
  habilidade: string[];
}

export interface InformacaoCandidatoPUT {
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaDTO[];
  idioma: IdiomaItemDTO[];
  resumo: string;
  telefone: string;
  contato?: ContatoDTO[] | null;
  endereco?: string;
  situacaoProfissional?: estadoProfissional;
  habilidade?: string[];
}
