import { api } from "./api";

 export interface FormacaoAcademicaItemDTO {
  curso: string;
  nivel: string;
  instituicao: string;
  ano_conclusao: number;
}

export interface IdiomaItemDTO {
  idioma: string;
  nivel: string;
}

export interface ContatoDTO {
  linkedin?: string;
  github?: string;
  portfolio?: string;
  [key: string]: string | undefined;
}

export type estadoProfissional = 'empregado' | 'desempregado';

export interface InformacaoCandidatoDTO {
  infoCandidatoId: number;
  candidatoId: number;
  nomeCandidato?: string;
  emailCandidato?: string;
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaItemDTO[];
  idioma?: IdiomaItemDTO[];
  resumo: string;
  telefone: string;
  contato?: ContatoDTO | null;
  endereco: string;
  // situacaoProfissional: estadoProfissional;
  habilidade: string[];
}

export interface InformacaoCandidatoPUT {
  dataNascimento: string;
  formacaoAcademica: FormacaoAcademicaItemDTO[];
  idioma: IdiomaItemDTO[];
  resumo: string;
  telefone: string;
  contato?: ContatoDTO | null;
  endereco?: string;
  habilidade?: string[];
}

export const curriculoService = {
 

    async buscarInformacaoCandidato(candId: number) : Promise<InformacaoCandidatoDTO>{
        const {data} = await api.get<InformacaoCandidatoDTO>(`InformacaoCandidato/candidato/${candId}`)
        console.log(`eee ${data}`)
        return data
    },

    // async atualizarInformacaoCandidato(informID: number, dados: InformacaoCandidatoPUT) : Promise<Infor>{
    //     const {data} = await api.put<InformacaoCandidatoPUT>(`InformacaoCandidato/atualizar/${informID}`, dados)
    //     return data
    // },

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