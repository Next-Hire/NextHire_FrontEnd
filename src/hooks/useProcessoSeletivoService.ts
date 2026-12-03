import { useState } from "react";

import { processoSeletivoService } from "@/service/processoSeletivoService";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { toast } from "sonner";

export function useProcessoSeletivo() {
    const[processoSeletivoGET, setProcessoSeletivoGET] = useState<lerProcessoSeletivoDTO[]>([])
    const [erro, setErro] = useState<string | null>(null)


    async function listagemProcesso() {
        try {
            const dados = await processoSeletivoService.listagemPadrao()
            setProcessoSeletivoGET(dados)
            } 
        catch (error: any) 
        {
            const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message || //testando tudo que é possivel
                error?.message ||
                "Não foi possível encontrar os processos seletivos";
            
                setErro(mensagemErro)
                console.log(`xi  : ${mensagemErro}`)
            toast.error(mensagemErro)
            return false;
        }
    }



    return {
        processoSeletivoGET,
        listagemProcesso
    }
}