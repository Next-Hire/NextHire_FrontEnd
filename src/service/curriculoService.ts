import { api } from "./api";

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
    // situacaoProfissional: estadoProfissional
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

export const curriculoService = {
    async buscarCurriculoPorCandidato(candId: number) : Promise<CurriculoCandidatoDTO> {
        const {data} = await api.get<CurriculoCandidatoDTO>(`Curriculo/buscarPorCandidatoId/${candId}`)
        return data
    },

    async buscarInformacaoCandidato(candId: number) : Promise<InformacaoCandidatoDTO>{
        const {data} = await api.get<InformacaoCandidatoDTO>(`InformacaoCandidato/candidato/${candId}`)
        console.log(`eee ${data}`)
        return data
    },

    async atualizarInformacaoCandidato(informID: number, dados: InformacaoCandidatoPUT) : Promise<InformacaoCandidatoPUT>{
        const {data} = await api.put<InformacaoCandidatoPUT>(`InformacaoCandidato/${informID}`, dados)
        return data
    },

      async enviarCurriculoArquivo(candidatoId: number, arquivo: File) {
    const formData = new FormData();
    formData.append("criarDTO", arquivo);

    const { data } = await api.post(
      `/Curriculo/CriarCurriculoCandidato/candidato/${candidatoId}/arquivo`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000, // Timeout maior para extração com IA
      }
    );

    return data;
  },

      async atualizarInformacaoCandidato2(
  informID: number,
  dados: InformacaoCandidatoPUT
): Promise<InformacaoCandidatoDTO> {
  const { data } = await api.put<InformacaoCandidatoDTO>(
    `InformacaoCandidato/atualizar/${informID}`,
    dados
  );
  return data;
}


}