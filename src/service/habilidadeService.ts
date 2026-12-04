import { api } from "./api";

export interface Habilidade {
    habilidadeId: number,
    codigo: string,
    nome: string
}

export interface CompetenciaRbosf {
    habilidadeId: number;
    nome: string;
    codigo: string;
    tipoRelacionamento?: string;
    classificacaoHabilidade?: string;
    nivelHabilidade?: number;
    pesoRelevancia?: number;
}

export interface OcupacaoRbosf {
    ocupacaoId: number;
    titulo: string;
    descricao?: string;
    statusOcupacao?: string;
    pesoRelevancia?: number;
    nomeGrupoOcupacao?: string;
    grupoOcupacaoId?: number;
}

export interface CompetenciasPorSetor {
    setor: string;
    ocupacao: OcupacaoRbosf | null;
    habilidades: CompetenciaRbosf[];
}

export interface NivelRbosf {
    nivel: number;
    nomeNivel?: string;
    descricaoNivel?: string;
}

export const habilidadeService = {
    async listarHabilidades(): Promise<Habilidade[]> {
        const { data } = await api.get<Habilidade[]>("Habilidade");
        return data;
    },

    async listarCompetenciasPorSetor(nomeSetor: string, limite = 200): Promise<CompetenciasPorSetor> {
        const { data } = await api.get<CompetenciasPorSetor>(
            `Habilidade/rbosf/setor/${encodeURIComponent(nomeSetor)}`,
            { params: { limite } }
        );
        return data;
    },

    async buscarPorTermo(termo: string, classificacao?: "hard" | "soft"): Promise<CompetenciaRbosf[]> {
        const { data } = await api.get<CompetenciaRbosf[]>(
            `Habilidade/rbosf/termo/${encodeURIComponent(termo)}`,
            { params: classificacao ? { classificacao } : undefined }
        );
        return data;
    },

    async buscarPorCodigo(codigo: string): Promise<CompetenciaRbosf[]> {
        const { data } = await api.get<CompetenciaRbosf[]>(
            `Habilidade/rbosf/codigo/${encodeURIComponent(codigo)}`
        );
        return data;
    },

    async listarNiveisPorCodigo(codigo: string): Promise<NivelRbosf[]> {
        const { data } = await api.get<NivelRbosf[]>(
            `Habilidade/rbosf/niveis/codigo/${encodeURIComponent(codigo)}`
        );
        return data;
    }
}
