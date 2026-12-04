import { useCallback, useState } from "react";

import { processoSeletivoService } from "@/service/processoSeletivoService";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { toast } from "sonner";
import { PainelProcessoSeletivoDTO } from "@/service/candidatoProcessoSeletivoService";

export function useProcessoSeletivo() {
    const [processoSeletivoGET, setProcessoSeletivoGET] = useState<lerProcessoSeletivoDTO[]>([])
    const [erro, setErro] = useState<string | null>(null)
    const [processoSeletivoID, setProcessoSeletivoID] = useState<PainelProcessoSeletivoDTO>()

    async function listagemProcesso() {
        try {
            const dados = await processoSeletivoService.listagemPadrao()
            setProcessoSeletivoGET(dados)
        }
        catch (error: any) {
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

    async function listarProcessoSeletivoPorEmpresa(empresaId: number)
    {
        try {
            const response = await processoSeletivoService.listagemProcessoSeletivoPorEmpresa(empresaId)
            setProcessoSeletivoGET(response)
        } catch (error: any) {
                        const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message || //testando tudo que é possivel
                error?.message ||
                "Não foi possível encontrar os processos seletivos desta empresa";

            setErro(mensagemErro) 
            toast.error(mensagemErro)
            return false;
        }
    }

    // async function BuscarPorId(id: number) {
    //     try {
    //         const dados = await processoSeletivoService.BuscarPorId(id)
    //         setProcessoSeletivoID(dados)
    //         return dados
    //     }
    //     catch (error: any) {
    //         const mensagemErro =
    //             error?.response?.data?.mensagem ||
    //             error?.response?.data?.message ||
    //             "Não foi possivel encontrar o processo seletivo selecionado"

    //         setErro(mensagemErro)
    //         console.log(`xi ${mensagemErro}`)
    //         toast.error(mensagemErro)
    //         return undefined
    //     }

    // }


    const buscarPorId = useCallback(async (id: number) => {
        try {
            const dados = await processoSeletivoService.BuscarPorId(id)
            setProcessoSeletivoID(dados)
            return dados
        }
        catch (error: any) {
            const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                "Não foi possivel encontrar o processo seletivo selecionado"

            setErro(mensagemErro)
            
            toast.error(mensagemErro)
            return undefined
        }

    }, [])



    return {
        processoSeletivoGET,
        listagemProcesso,
        // BuscarPorId,
        buscarPorId,
        processoSeletivoID,
    }
}