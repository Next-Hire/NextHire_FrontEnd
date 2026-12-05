
export interface candidatoPOST {
    nome: string;
    email: string;
    senha: string;
}

export interface FuncionarioPOST {
    nome: string;
    email: string;
    cargo: number;
}

export interface LoginResponse {
    token: string;
}

export interface UsuarioGET {
    usuarioId: number;
    nome: string;
    email: string;
    primeiroAcesso: boolean;
    statusUsuario: boolean;
    tipoUsuario: number;
}

export interface LoginRequest {
    email: string;
    senha: string;
}

export interface QuantidadeCandidatosResponse {
    totalCandidatos: number;
}
