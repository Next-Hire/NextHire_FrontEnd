import { FormacaoItem, PerfilFormState } from "@/@types/curriculoTypes";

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