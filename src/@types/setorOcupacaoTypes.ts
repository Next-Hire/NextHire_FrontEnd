export interface Empresa{
    empresaId: number,
    nome: string,
    statusEmpresa: boolean
}

export interface Area {
    area_ocupacao_id: number,
    nome: string,
    status: boolean
}

export interface Gestores{
    usuarioId: number,
    nome: string
}

export interface setorOcupacaoGET {
    setorOcupacaoId: number,
    nomeSetor: string,
    empresa: Empresa,
    area: Area,
    gestores: Gestores[]
}