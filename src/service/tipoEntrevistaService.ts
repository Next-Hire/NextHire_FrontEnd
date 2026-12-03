import { api } from "./api";
import {tipoEntrevistaGET}  from "@/@types/tipoEntrevista";


export const tipoEntrevistaService = {

    async listarTipoEntrevista() : Promise<tipoEntrevistaGET[]>{
        const dados = await api.get<tipoEntrevistaGET[]>("TipoEntrevista");
        return dados.data   
    }
}

