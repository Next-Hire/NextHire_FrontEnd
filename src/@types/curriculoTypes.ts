import { SituacaoProfissional } from "./infoCandidatoTypes";



export interface LerCurriculoCandidatoDTO {
  curriculoCandidatoId: number;
  usuario: {
    candidatoId: number;
    nome: string;
  };
  curriculoConvertido: CurriculoConvertidoDTO | null;
}


// curriculoService.ts

export interface UsuarioCurriculoDTO {
  candidatoId: number;
  nome: string;
}

export interface EscolaridadeCurriculoDTO {
  nomeDaEscolaridade: string;
  tipoDeEscolaridade: string;
  periodoAnos: number;
  dataInicio: string;
  dataEncerramento: string;
  instituicao: string;
}

export interface ExperienciaCurriculoDTO {
  cargo?: string;
  empresa?: string;
  descricao?: string;
  dataInicio?: string;
  dataEncerramento?: string;
  atualmenteTrabalhando?: boolean;
}

export interface CursoExtraCurriculoDTO {
  nomeCurso: string;
  descricaoCurso: string;
  periodoEmHoras: string;
  instituicao: string;
}

export interface CurriculoConvertidoDTO {
  nomeCompleto: string;
  email: string;
  telefone: string;
  resumoProfissional: string;
  habilidades: string[];
  escolaridade: EscolaridadeCurriculoDTO[];
  experiencias: ExperienciaCurriculoDTO[];
  cursosExtras: CursoExtraCurriculoDTO[];
}

export interface CurriculoCandidatoDTO {
  curriculoCandidatoId: number;
  usuario: UsuarioCurriculoDTO;
  curriculoConvertido: CurriculoConvertidoDTO;
}
export type estadoProfissional = 'empregado' | 'desempregado'
export interface InformacaoCandidatoDTO {
    infoCandidato: number,
    candidatoId: number,
    nomeCandidato: string,
    emailCandidato: string,
    dataNascimento: Date,
    formacaoAcademica: string,
    telefone: string,
    idioma: string[],
    resumo: string,
    contato: string[],
    endereco: string,
    habilidade: string[],
    situacaoProfissional: estadoProfissional
}


export interface InformacaoCandidatoPUT {
 
    dataNascimento: string,
    formacaoAcademica: string,
    telefone: string,
    idioma: string[],
    resumo: string,
    contato: string[],
    endereco: string,
    // habilidades: string[],
    situacaoProfissional: estadoProfissional
}







// Formatacoes

export interface FormacaoItem {
  id: string;
  curso: string;
  instituicao: string;
  tipoDeEscolaridade: string;
  dataInicio: string;
  dataFim: string;
}

export interface PerfilFormState {
  nomeCompleto: string;
  email: string;
  telefone: string;
  dataNascimento: string;
  localidade: string;
  situacaoProfissional: SituacaoProfissional;
  idioma: string;
  formacoes: FormacaoItem[];
  contato: string;
  resumoProfissional: string;
  habilidades: string[];
  nomeArquivoPdf: string;
}

export const FORMACAO_VAZIA: Omit<FormacaoItem, "id"> = {
  curso: "",
  instituicao: "",
  tipoDeEscolaridade: "Técnico",
  dataInicio: "",
  dataFim: "",
};

export const ESTADO_INICIAL: PerfilFormState = {
  nomeCompleto: "",
  email: "",
  telefone: "",
  dataNascimento: "",
  localidade: "",
  situacaoProfissional: "desempregado",
  idioma: "",
  formacoes: [],
  contato: "",
  resumoProfissional: "",
  habilidades: [],
  nomeArquivoPdf: "",
};

export const MESES_MAP: Record<string, string> = {
  jan: "01",
  fev: "02",
  feb: "02",
  mar: "03",
  abr: "04",
  apr: "04",
  mai: "05",
  may: "05",
  jun: "06",
  jul: "07",
  ago: "08",
  aug: "08",
  set: "09",
  sep: "09",
  out: "10",
  oct: "10",
  nov: "11",
  dez: "12",
  dec: "12",
};