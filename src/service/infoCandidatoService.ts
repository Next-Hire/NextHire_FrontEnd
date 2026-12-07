import { api } from "./api";
import { FormacaoAcademicaDTO, IdiomaDTO, ContatoDTO, SituacaoProfissional, AtualizarInformacaoCandidatoDTO, AdicionarInformacaoCandidatoDTO,InformacaoCandidatoResponseDTO  } from "@/@types/infoCandidatoTypes";
// export interface FormacaoAcademicaDTO {
//   nomeDaEscolaridade: string;
//   tipoDeEscolaridade: string;
//   periodoAnos: number;
//   dataInicio: string;
//   dataEncerramento: string;
//   instituicao: string;
// }

// export interface IdiomaDTO {
//   idioma: string;
//   nivel: string;
// }

// export interface ContatoDTO {
//   tipo: string;
//   valor: string;
// }

// export type SituacaoProfissional = "empregado" | "desempregado" | string;

// export interface InformacaoCandidatoResponseDTO {
//   infoCandidatoId: number;
//   candidatoId: number;
//   dataNascimento: string;
//   formacaoAcademica: FormacaoAcademicaDTO[];
//   idioma: IdiomaDTO[];
//   resumo: string;
//   telefone: string;
//   contato: ContatoDTO[] | null;
//   endereco: string | null;
//   situacaoProfissional: SituacaoProfissional;
//   habilidade: string[];
// }

// export interface AtualizarInformacaoCandidatoDTO {
//   dataNascimento: string;
//   formacaoAcademica: FormacaoAcademicaDTO[];
//   idioma: IdiomaDTO[];
//   resumo: string;
//   telefone: string;
//   contato: ContatoDTO[] | null;
//   endereco: string | null;
//   situacaoProfissional: SituacaoProfissional;
//   habilidade: string[];
// }

// export interface AdicionarInformacaoCandidatoDTO extends AtualizarInformacaoCandidatoDTO {
//   candidatoId: number;
// }

export const informacaoCandidatoService = {
  async buscarPorCandidato(candidatoId: number): Promise<InformacaoCandidatoResponseDTO> {
    const { data } = await api.get<InformacaoCandidatoResponseDTO>(
      `/InformacaoCandidato/candidato/${candidatoId}`
    );
    return data;
  },

  async adicionar(payload: AdicionarInformacaoCandidatoDTO): Promise<InformacaoCandidatoResponseDTO> {
    const { data } = await api.post<InformacaoCandidatoResponseDTO>(
      "/InformacaoCandidato",
      payload
    );
    return data;
  },

  async atualizar(
    infoCandidatoId: number,
    payload: AtualizarInformacaoCandidatoDTO
  ): Promise<InformacaoCandidatoResponseDTO> {
    const { data } = await api.put<InformacaoCandidatoResponseDTO>(
      `/InformacaoCandidato/${infoCandidatoId}`,
      payload
    );
    return data;
  },

  async sincronizarComCurriculo(candidatoId: number): Promise<InformacaoCandidatoResponseDTO> {
    const { data } = await api.post<InformacaoCandidatoResponseDTO>(
      `/InformacaoCandidato/sincronizar-curriculo/${candidatoId}`
    );
    return data;
  },
};