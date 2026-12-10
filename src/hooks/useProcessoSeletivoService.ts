import { useCallback, useState } from "react";

import { processoSeletivoService } from "@/service/processoSeletivoService";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { toast } from "sonner";
import { PainelProcessoSeletivoDTO } from "@/@types/candidatoProcessoSeletivo";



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
                error?.response?.data?.message ||
                error?.message ||
                "Não foi possível encontrar os processos seletivos";

            setErro(mensagemErro)
            console.log(`xi  : ${mensagemErro}`)
            toast.error(mensagemErro)
            return false;
        }
    }

    async function listarProcessoPorEmpresa(empresaId: number)
    {
        try {
            const dados = await processoSeletivoService.buscarPorEmpresaId(empresaId)
            setProcessoSeletivoID(dados)
        } catch (error: any) {
                        const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                error?.message ||
                "Não foi possível encontrar os processos seletivos";

            setErro(mensagemErro)
            toast.error(mensagemErro)
            return false;
        }
    }

    async function listarProcessoSeletivoPorEmpresa(empresaId: number) {
        try {
            const response = await processoSeletivoService.listagemProcessoSeletivoPorEmpresa(empresaId)
            setProcessoSeletivoGET(response)
        } catch (error: any) {
            const mensagemErro =
                error?.response?.data?.mensagem ||
                error?.response?.data?.message ||
                error?.message ||
                "Não foi possível encontrar os processos seletivos desta empresa";

            setErro(mensagemErro)
            toast.error(mensagemErro)
            return false;
        }
    }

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
        listarProcessoSeletivoPorEmpresa,
        buscarPorId,
        processoSeletivoID,
    }
}
