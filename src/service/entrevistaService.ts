import { format, parseISO } from "date-fns";
import { api } from "@/service/api";  
export interface CandidatoApiDTO {
    candidatoId: number;
    nomeCandidato: string;
    email: string;
    telefone: string;
    idade: number;
    localizacao: string;
    descricao: string;
    contatos: string[];
}

export interface ComentarioApiDTO {
    entrevistaId: number;
    comentarioId: number;
    nomeGestor: string;
    dataComentario: string;
    conteudoComentario: string;
}

export interface GestorApiDTO {
    gestorId: number;
    nomeGestor: string;
}

export interface AnalistaApiDTO {
    analistaId: number;
    nomeAnalistaRh: string;
}

export interface EntrevistaApiDTO {
    entrevistaId: number;
    tituloEntrevista: string;
    dataInicio: string;
    dataEncerra: string;
    statusEntrevista: boolean;
    processoSeletivoId: number;
    listaCandidatos: CandidatoApiDTO[];
    tipoEntrevistaId: number;
    nomeTipoEntrevista: string;
    linkEntrevista: string;
    isOnce: boolean;
    listaComentarios: ComentarioApiDTO[];
    listaGestores: GestorApiDTO[];
    listaAnalistas: AnalistaApiDTO[];
}

// tipo tela entrevista
export type TipoEntrevistaVisual = "triagem" | "gestor";

export interface EntrevistaEvento {
    id: number;
    titulo: string;
    candidatoResumo: string;
    candidatos: CandidatoApiDTO[];
    avaliadores: string;
    dataInicio: Date;
    dataEncerra: Date;
    horarioInicio: string;
    horarioFim: string;
    tipoVisual: TipoEntrevistaVisual;
    nomeTipoEntrevista: string;
    linkMeet: string;
    statusEntrevista: boolean;
    isOnce: boolean;
    comentarios: ComentarioApiDTO[];
}


export type etapaEntrevista = "Triagem RH" | "Entrevista com Gestor"


export interface criarEntrevista {
    nomeEntrevistador: string,
    nomeCandidato: string,
    etapaEntrevista: etapaEntrevista,
    data: Date,
    horarioInicio: Date,
    horarioTermino: Date
    
}

function classificarTipoVisual(nomeTipo: string): TipoEntrevistaVisual {
    const normalizado = nomeTipo.toLowerCase();
    if (normalizado.includes("triagem") || normalizado.includes("rh")) {
        return "triagem";
    }
    return "gestor";
}

function normalizarUrl(link?: string): string {
    if (!link) return "";
    return link.startsWith("http://") || link.startsWith("https://")
        ? link
        : `https://${link}`;
}

export function mapearEntrevistaParaEvento(dto: EntrevistaApiDTO): EntrevistaEvento {
    const dataInicio = parseISO(dto.dataInicio);
    const dataEncerra = parseISO(dto.dataEncerra);

    const nomesCandidatos = dto.listaCandidatos.map((c) => c.nomeCandidato);
    const candidatoResumo =
        nomesCandidatos.length === 0
            ? "Sem candidato vinculado"
            : nomesCandidatos.length === 1
                ? nomesCandidatos[0]
                : `${nomesCandidatos[0]} +${nomesCandidatos.length - 1}`;

    const listaAvaliadores = [
        ...dto.listaGestores.map((g) => g.nomeGestor),
        ...dto.listaAnalistas.map((a) => `${a.nomeAnalistaRh} (RH)`),
    ];

    return {
        id: dto.entrevistaId,
        titulo: dto.tituloEntrevista,
        candidatoResumo,
        candidatos: dto.listaCandidatos,
        avaliadores:
            listaAvaliadores.length > 0
                ? listaAvaliadores.join(", ")
                : "Não definido",
        dataInicio,
        dataEncerra,
        horarioInicio: format(dataInicio, "HH:mm"),
        horarioFim: format(dataEncerra, "HH:mm"),
        tipoVisual: classificarTipoVisual(dto.nomeTipoEntrevista),
        nomeTipoEntrevista: dto.nomeTipoEntrevista,
        linkMeet: normalizarUrl(dto.linkEntrevista),
        statusEntrevista: dto.statusEntrevista,
        isOnce: dto.isOnce,
        comentarios: dto.listaComentarios ?? [],
    };
}

export async function listarEntrevistas(): Promise<EntrevistaEvento[]> {
    // Ajuste para "/entrevista" se o seu baseURL já incluir "/api"
    const { data } = await api.get<EntrevistaApiDTO[]>("entrevista");

    return data
        .filter((item) => item.statusEntrevista)
        .map(mapearEntrevistaParaEvento);
}


export const entrevistaService ={
    async listarEntrevistas():Promise<EntrevistaEvento[]> {

        const{ data } = await api.get<EntrevistaApiDTO[]>("entrevista");
        return data
        .filter((item) => item.statusEntrevista)
        .map(mapearEntrevistaParaEvento)
        
    },

    async buscarEntrevistaPorId(entrevistaId: number) : Promise<EntrevistaApiDTO> {
            const {data } = await api.get<EntrevistaApiDTO>(`entrevista/${entrevistaId}`)
            return data
    },

    async cadastrarEntrevista(dados: criarEntrevista): Promise<criarEntrevista> {
        try 
        {
            const {data} = await api.post<criarEntrevista>("Entrevista/")
            return data
        } catch (error: any) {
            const message = 
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível cadastrar a entrevista ${dados.nomeEntrevistador}`
            
                throw new Error(message)
        }
        
    }
}