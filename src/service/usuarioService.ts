import { Rss } from "lucide-react";
import { api } from "./api";

export interface candidatoPOST {
    nome: string,
    email: string,
    senha: string
}

export interface candidatoGET{
    candidatoId: number,
    nome: string,
    email: string,
    tipoUsuario: string,
    statusUsuario: boolean,

}

export interface FuncionarioPOST {
    //tem que passar empresaId quando for fazer post de funcionario
    nome: string,
    email: string,
    cargo: number
}

export interface LoginResponse{
    token: string
}
export type TipoUsuario = "candidato" | "gestor" | "analista_rh" | "adm"

export interface UsuarioGET {
    usuarioId: number
    nome: string
    email: string
    primeiroAcesso: boolean
    statusUsuario: boolean
    isOAuth?: boolean
    tipoUsuario: TipoUsuario | string // O JSON retorna "gestor" (string)
    empresaId?: number | null    // Preenchido via JWT no AuthContext
}





export interface LoginRequest {
    email: string,
    senha: string
}

export interface CandidatoPATCH {
    nome?: string,
    email?: string
}

export interface trocarSenhaUsuario{
    email: string,
    senha: string,
    codigoVerficacao: string
}


export const usuarioService = {
    async buscarUsuarioPorCandidatoId(candidatoId: string): Promise<UsuarioGET> {
        const { data } = await api.get<UsuarioGET>(`Usuario/candidato/${candidatoId}`)
        return data
    },

    async buscarUsuariosCandidatos(): Promise<UsuarioGET> {
        const {data} = await api.get<UsuarioGET>(`Usuario/candidatos/`)
        return data
    },

    async buscarUsuarioPorEmail(email: string): Promise<UsuarioGET>{
        const {data} = await api.get<UsuarioGET>(`Usuario/email/${email}`)
        console.log("oi")
        return data
    },

    async listarCandidatos() : Promise<candidatoGET[]> {
        const {data} = await api.get<candidatoGET[]>("Usuario/candidatos/resumido")
        return data
    },


    async cadastrarCandidato(dados: candidatoPOST){
        try {
            const response = await api.post("Usuario/candidato", dados)
        } catch (error: any) {
            const message = 
            error.response?.data?.message ||
            error.response?.data?.mensagem ||
            `Não foi possível cadastrar o usuário ${dados.nome}`

            throw new Error(message)
        }
    },

    async cadastrarFuncionario(dados: FuncionarioPOST, empresaId: number){
        try {
            const response = await api.post(`Usuario/funcionarios/${empresaId}`, dados)
            return response.data
        } 
        catch (error: any) {
            const message = 
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível cadastrar o usuário ${dados.nome}`
            
                throw new Error(message)
        }
    },

    async atualizarCandidato(candidatoId: number, dados: CandidatoPATCH) {
        try {
            const response = await api.patch(`Usuario/nulo/${candidatoId}`, dados)
            return response
        } catch (error: any) {
                        const message = 
                error.response?.data?.message ||
                error.response?.data?.mensagem ||
                `Não foi possível cadastrar o usuário ${dados.nome}`
            
                throw new Error(message)
        }
    },

async enviarCodigo(email: string) {
        try {
            const { data } = await api.post("Usuario/enviar-codigo", null, {
                params: { email: email.trim() },
            });
            return data;
        } catch (error: any) {
            const responseData = error.response?.data;
            const message =
                (typeof responseData === "string" && responseData) ||
                responseData?.message ||
                responseData?.mensagem ||
                responseData?.title ||
                "Não foi possível enviar o código para este e-mail.";

            throw new Error(message);
        }
    },

    async atualizarSenha(dados: trocarSenhaUsuario) {
        try {
            const { data } = await api.put("Usuario/senha", {
                email: dados.email.trim(),
                senha: dados.senha,
                codigoVerificacao: dados.codigoVerficacao.trim(),
            });
            return data;
        } catch (error: any) {
            const responseData = error.response?.data;
            const message =
                (typeof responseData === "string" && responseData) ||
                responseData?.message ||
                responseData?.mensagem ||
                responseData?.title ||
                "Não foi possível redefinir a senha.";

            throw new Error(message);
        }
    }



}


