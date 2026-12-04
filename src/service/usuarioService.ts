import { Rss } from "lucide-react";
import { api } from "./api";

export interface candidatoPOST {
    nome: string,
    email: string,
    senha: string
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

    async listarFuncionarios(empresaId: number): Promise<UsuarioGET[]> {
        try {
            const response = await api.get<UsuarioGET[]>(`Usuario/funcionarios?empresaId=${empresaId}`)
            return response.data
        } catch (error: any) {
            if (error?.response?.status === 404) return []
            console.error("Erro ao listar funcionários:", error);
            throw new Error("Não foi possível listar os funcionários");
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
    }



}


