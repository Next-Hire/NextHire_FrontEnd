import { tipoEntrevistaService } from "@/service/tipoEntrevistaService";

import { tipoEntrevistaGET } from "@/@types/tipoEntrevista";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useTipoEntrevistaService() {
    
    const[tipoEntrevista, setTipoEntrevista] = useState<tipoEntrevistaGET[]>([])
    const[erro, setErro] = useState<string | null>(null)
    

    async function listagemTiposEntrevistas() {
        try {
            const response = await tipoEntrevistaService.listarTipoEntrevista()
            setTipoEntrevista(response)

        } catch (error: any) {
            const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message || //testando tudo que é possivel
                error?.message ||
                "Não foi possível encontrar os processos seletivos";
            
                setErro(mensagemErro)
            toast.error(mensagemErro)
            return false;
        }
    }


    return  {
        listagemTiposEntrevistas,
        tipoEntrevista,
        erro
    }
}