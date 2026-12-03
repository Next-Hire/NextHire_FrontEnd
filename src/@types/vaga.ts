import { StringToBoolean } from "class-variance-authority/types"
import { HabilidadeRecebidaBanco } from "./habilidade";

export type PrioridadeVaga = 'baixa' | 'media' | 'alta';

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
    StatusVaga: boolean,
    nivelPrioridade: PrioridadeVaga,
    remuneracao: number,
    tipoVaga: string,
    tempoExperienciaDesejado: number,
    titulo: string,
    escala: string,
    cargo: string,
    modeloTrabalho: string,
    escalaTrabalho: string,
    habilidades: HabilidadeRecebidaBanco[],
    codHabilidade: string[],
    totalIncritos: number,
    localEndereco: string,
    regimeContratual: string
}

export interface VagaCadastrada {
    tituloVaga: string,
    analistaRh: number,
    setorOcupacaoId: number,
    dataFechamento: Date,
    descricao: string,
    empresaId: number,
    idiomasDesejados: string[],
    remuneracao: number,
    tipoVaga: string,
    nivelPrioridade: string,
    tempoExperienciaDesejado: number,
    escalaTrabalho: string,
    gestoresIds: number[]
}

export interface VagaAtualizada {
    tituloVaga: string,
    analistaRh: number,
    setorOcupacaoId: number,
    dataFechamento: Date,
    descricao: string,
    empresaId: number,
    IdiomasDesejados: string[],
    remuneracao: number,
    tipoVaga: string,
    nivelPrioridade: string,
    tempoExperienciaDesejado: number,
    escala: string,
}