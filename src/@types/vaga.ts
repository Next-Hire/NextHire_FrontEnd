import { HabilidadeRecebidaBanco } from "./habilidade";

export type PrioridadeVaga = 'baixa' | 'media' | 'alta';

export interface VagaHomeDTO {
    vagaId: number;
    titulo: string;
    descricao: string;
    nomeEmpresa: string;
    nomeSetor: string;
    setorId: number;
    nomeArea: string;
    areaId: number;
    localEndereco: string;
    modeloTrabalho: string;
    escalaTrabalho: string;
    remuneracao: number;
    dataAbertura: string;
    dataFechamento: string;
    tipoVaga: string;
    statusVaga: boolean | null;
    habilidades: string[];
    idiomasDesejados: string[];
    tempoExperienciaDesejado: number | null;
}

export interface VagaRecebida {
    vagaId: number,
    nomeAnalista: string,
    analistaRh: number,
    dataAbertura: Date,
    dataFechamento: Date,
    descricao: string,
    nomeEmpresa: string,
    empresaId: number,
    nomeArea: string,
    areaId: number,
    totalVagas: number,
    nomeSetor: string,
    setorId: number,
    idiomasDesejados: string[],
    statusVaga: boolean,
    nivelPrioridade: PrioridadeVaga,
    remuneracao: number,
    tipoVaga: string,
    tempoExperienciaDesejado: number,
    titulo: string,
    cargo?: string,
    escala?: string,
    modeloTrabalho?: string,
    escalaTrabalho?: string,
    habilidades: HabilidadeRecebidaBanco[],
    codHabilidade: string[],
    totalIncritos: number,
    localEndereco?: string,
    regimeContratual?: string,
    gestoresIds?: number[]
}

export interface HabilidadeVagaFormulario {
    codigo: string,
    nivel: number
}

export interface VagaFormulario {
    titulo: string,
    analistaRh: number,
    setorOcupacaoId: number,
    dataFechamento: string,
    descricao: string,
    empresaId: number,
    idiomasDesejados: string[],
    remuneracao: number,
    tipoVaga: string,
    nivelPrioridade: string,
    tempoExperienciaDesejado: number,
    cargo?: string,
    localEndereco?: string,
    regimeContratual?: string,
    escalaTrabalho?: string,
    modeloTrabalho?: string,
    gestoresIds?: number[],
    habilidades?: HabilidadeVagaFormulario[]
}

export type VagaCadastrada = VagaFormulario;
export type VagaAtualizada = VagaFormulario;
