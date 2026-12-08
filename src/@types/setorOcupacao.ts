import { AreaRecebida } from "./areaOcupacao";
import { empresaRecebida } from "./empresa";
import { usuarioRecebido } from "./usuario";

export interface SetorRecebido {
    setorOcupacaoId: number,
    nomeSetor: string,
    empresa: empresaRecebida,
    area: AreaRecebida,
    gestores: usuarioRecebido[]
}

export interface SetorCadastrado {
    nomeSetor: string,
    areaId: number,
    empresaId: number,
    gestoresIds: number[]
}

export interface SetorAtualizado {
    nomeSetor: string,
    areaId: number,
    empresaId: number,
    gestoresIds: number[]
}