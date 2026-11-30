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