import { api } from "./api";

export interface candidatoPOST {
    nome: string;
    email: string;
    senha: string;
}

export interface FuncionarioPOST {
    // tem que passar empresaId quando for fazer post de funcionario
    nome: string;
    email: string;
    cargo: number;
}

export interface candidatoGET {
    candidatoId: number;
    nome: string;
    email: string;
    tipoUsuario: string;
    statusUsuario: boolean;
}

export interface CandidatoPATCH {
    nome?: string;
    email?: string;
}

export interface AtualizarSenhaPATCH {
    email: string;
    senha: string;
    codigoVerficacao: string;
}

export interface LoginResponse {
    token: string;
}

export type TipoUsuario = "candidato" | "gestor" | "analista_rh" | "adm";

export interface UsuarioGET {
    usuarioId: number;
    nome: string;
    email: string;
    primeiroAcesso: boolean;
    statusUsuario: boolean;
    isOAuth?: boolean;
    tipoUsuario: TipoUsuario | string;
    empresaId?: number | null;
}

interface FuncionarioGET {
    funcionarioId: number;
    nome: string;
    email: string;
    empresaId: number;
    nomeEmpresa?: string;
    primeiroAcesso: boolean;
    statusUsuario: boolean;
    tipoUsuario: TipoUsuario | string;
}

export interface LoginRequest {
    email: string;
    senha: string;
}

export const usuarioService = {
    async buscarUsuarioPorCandidatoId(candidatoId: string): Promise<UsuarioGET> {
        const { data } = await api.get<UsuarioGET>(`Usuario/candidato/${candidatoId}`);
        return data;
    },

    async buscarUsuariosCandidatos(): Promise<UsuarioGET> {
        const { data } = await api.get<UsuarioGET>(`Usuario/candidatos/`);
        return data;
    },

    async buscarUsuarioPorEmail(email: string): Promise<UsuarioGET> {
        const { data } = await api.get<UsuarioGET>(`Usuario/email/${email}`);
        return data;
    },

    async listarCandidatos(): Promise<candidatoGET[]> {
        const { data } = await api.get<candidatoGET[]>("Usuario/candidatos/resumido");
        return data;
    },

    async cadastrarCandidato(dados: candidatoPOST) {
        try {
            await api.post("Usuario/candidato", dados);
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível cadastrar o usuário ${dados.nome}`;

            throw new Error(message);
        }
    },

    async listarGestores(empresaId: number): Promise<UsuarioGET[]> {
        try {
            const response = await api.get<FuncionarioGET[]>(`Usuario/funcionarios/gestores/empresa/${empresaId}`);
            return response.data.map((funcionario) => ({
                usuarioId: funcionario.funcionarioId,
                nome: funcionario.nome,
                email: funcionario.email,
                primeiroAcesso: funcionario.primeiroAcesso,
                statusUsuario: funcionario.statusUsuario,
                tipoUsuario: funcionario.tipoUsuario,
                empresaId: funcionario.empresaId,
            }));
        } catch (error: any) {
            if (error?.response?.status === 404) return [];
            console.error("Erro ao listar funcionários:", error);
            throw new Error("Não foi possível listar os funcionários");
        }
    },

    async listarFuncionarios(empresaId: number): Promise<UsuarioGET[]> {
        try {
            const response = await api.get<FuncionarioGET[]>(`Usuario/funcionarios/empresa/${empresaId}`);
            return response.data.map((funcionario) => ({
                usuarioId: funcionario.funcionarioId,
                nome: funcionario.nome,
                email: funcionario.email,
                primeiroAcesso: funcionario.primeiroAcesso,
                statusUsuario: funcionario.statusUsuario,
                tipoUsuario: funcionario.tipoUsuario,
                empresaId: funcionario.empresaId,
            }));
        } catch (error: any) {
            if (error?.response?.status === 404) return [];
            console.error("Erro ao listar funcionários:", error);
            throw new Error("Não foi possível listar os funcionários");
        }
    },

    async cadastrarFuncionario(dados: FuncionarioPOST, empresaId: number) {
        try {
            const response = await api.post(`Usuario/funcionarios/empresa/${empresaId}`, dados);
            return response.data;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível cadastrar o usuário ${dados.nome}`;

            throw new Error(message);
        }
    },

    async atualizarCandidato(candidatoId: number, dados: CandidatoPATCH) {
        try {
            const response = await api.patch(`Usuario/${candidatoId}`, dados);
            return response;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível atualizar o usuário`;
            throw new Error(message);
        }
    },

    async enviarCodigo(email: string) {
        try {
            // O endpoint espera o e-mail como query string: /Usuario/enviar-codigo?email=...
            const { data } = await api.post("Usuario/enviar-codigo", null, {
                params: { email },
            });
            return data;
        } catch (error: any) {
            const corpo = error.response?.data;
            const message =
                (typeof corpo === "string" && corpo) ||
                corpo?.message ||
                corpo?.mensagem ||
                "Não foi possível enviar o código de verificação.";
            throw new Error(message);
        }
    },

    async atualizarSenha(dados: AtualizarSenhaPATCH) {
        try {
            // Confira no UsuarioController.cs se a rota/verbo é PATCH "Usuario/atualizar-senha"
            const { data } = await api.patch("Usuario/atualizar-senha", dados);
            return data;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                "Não foi possível atualizar a senha.";
            throw new Error(message);
        }
    },
};