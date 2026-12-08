//     // export interface CandidatoApiDTO {
//     //     candidatoId: number;
//     //     nomeCandidato: string;
//     //     email: string;
//     //     telefone: string;
//     //     idade: number;
//     //     localizacao: string;
//     //     descricao: string;
//     //     contatos: string[];
//     // }

//     export interface ComentarioApiDTO {
//         entrevistaId: number;
//         comentarioId: number;
//         nomeGestor: string;
//         dataComentario: string;
//         conteudoComentario: string;
//     }

//     export interface GestorApiDTO {
//         gestorId: number;
//         nomeGestor: string;
//     }

//     export interface AnalistaApiDTO {
//         analistaId: number;
//         nomeAnalistaRh: string;
//     }

//     export type TipoEntrevista = "Técnica" | "Comportamental / RH" | "Final com Gestor"

//     export interface EntrevistaApiDTO_Resumida {
//         entrevistaId: number;
//         tituloEntrevista: string;
//         dataInicio: string;
//         dataEncerra: string;
//         statusEntrevista: boolean;
//         processoSeletivoId: number;
//         listaCandidatos: CandidatoResumoApiDTO[];
//         tipoEntrevistaId: number;
//         nomeTipoEntrevista: TipoEntrevista;
//         linkEntrevista: string;
//         listaGestores: GestorApiDTO[];
//         listaAnalistas: AnalistaApiDTO[];
//         isOnce: boolean;
        
//         // listaComentarios: ComentarioApiDTO[];
//     }



//     export interface CandidatoResumoApiDTO {
//     candidatoId: number;
//     nomeCandidato: string;
//     email: string;
// }

// export interface CandidatoApiDTO extends CandidatoResumoApiDTO {
//     telefone: string;
//     idade: number;
//     localizacao: string;
//     descricao: string;
//     contatos: string[];
// }

//     export interface EntrevistaEvento {
//     id: number;
//     processoSeletivoId: number;
//     titulo: string;
//     candidatoPrincipal: string;
//     candidatos: CandidatoResumoApiDTO[];
//     iniciais: string;
//     gestor: string;
//     analista: string;
//     tipoId: number;
//     tipo: TipoEntrevista;
//     dataInicio: Date;
//     dataEncerra: Date;
//     horarioInicio: string;
//     horarioFim: string;
//     linkMeet: string;
//     isOnce: boolean;
// }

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

export interface CandidatoResumoApiDTO {
    candidatoId: number;
    nomeCandidato: string;
    email: string;
}

export interface CandidatoApiDTO extends CandidatoResumoApiDTO {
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

export type TipoEntrevista =
    | 'Técnica'
    | 'Comportamental / RH'
    | 'Final com Gestor';

export interface TipoEntrevistaApiDTO {
    tipoEntrevistaId: number;
    nome: TipoEntrevista;
    descricao: string;
}

// Espelha exatamente o retorno de GET /api/v1/Entrevista/resumida
export interface EntrevistaApiDTO_Resumida {
    entrevistaId: number;
    tituloEntrevista: string;
    dataInicio: string;
    dataEncerra: string;
    processoSeletivoId: number;
    nomeProcesso: string //!
    listaCandidatos: CandidatoResumoApiDTO[];
    tipoEntrevistaId: number;
    nomeTipoEntrevista: TipoEntrevista;
    linkEntrevista: string;
    isOnce: boolean;
    entrevistador: GestorApiDTO | null;
    analista: AnalistaApiDTO | null;
    // Campos opcionais caso o back-end passe a incluí-los no resumo
    statusEntrevista?: boolean;
    listaComentarios?: ComentarioApiDTO[];
    listaGestores?: GestorApiDTO[];
    listaAnalistas?: AnalistaApiDTO[];
}

// Para o endpoint detalhado de entrevista
export interface EntrevistaApiDTO_Completa {
    entrevistaId: number;
    tituloEntrevista: string;
    dataInicio: string;
    dataEncerra: string;
    statusEntrevista: boolean;
    processoSeletivoId: number;
    listaCandidatos: CandidatoApiDTO[];
    tipoEntrevistaId: number;
    nomeTipoEntrevista: TipoEntrevista;
    linkEntrevista: string;
    isOnce: boolean;
    listaComentarios: ComentarioApiDTO[];
    listaGestores: GestorApiDTO[];
    listaAnalistas: AnalistaApiDTO[];
}

// Modelo pronto para renderização na agenda
export interface EntrevistaEvento {
    id: number;
    processoSeletivoId: number;
    nomeProcesso: string //!
    titulo: string;
    candidatoPrincipal: string;
    candidatos: CandidatoResumoApiDTO[];
    iniciais: string;
    gestor: string;
    analista: string;
    tipoId: number;
    tipo: TipoEntrevista;
    dataInicio: Date;
    dataEncerra: Date;
    horarioInicio: string;
    horarioFim: string;
    linkMeet: string;
    isOnce: boolean;
}

export type EtapaEntrevista = "Triagem RH" | "Entrevista com Gestor";

export interface CriarEntrevistaDTO {
  tituloEntrevista: string;
  dataInicio: string;
  dataEncerra: string;
  processoSeletivoId: number;
  tipoEntrevistaId: number;
  linkEntrevista: string;
  candidatosIds: number[];
  nomeCandidato: string;
};