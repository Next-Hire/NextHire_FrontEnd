import { anotacaoPOST } from "@/@types/anotacao";
import { anotacaoService } from "@/service/comentarioService";
import { useState } from "react";
import { toast } from "sonner";



export function useAnotacaoService() {
    // const[anotacao, setAnotacao] = useState<anotacaoPOST>()
    const[erro, setErro] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    const [anotacaoComentario, setAnotacaoComentario] = useState<string>('')
    const [gestorId, setGestorId] = useState<number>(0)
    const [candidatoId, setCandidatoId] = useState<number>(0)
    const cadastrarAnotacaoNoCandidato = async (e: React.FormEvent) => {
        e.preventDefault()
        setErro(null)

        try {
            setLoading(true)
            await anotacaoService.postarAnotacao({
                conteudo: anotacaoComentario.trim(),
                gestorId: gestorId,
                candidatoId: candidatoId
            })

            toast.success("Anotação cadastrada!")
            

        } catch (error: any) {
            const msg = 
                error.message || 'Erro ao realizar cadastro.'

            setErro(msg)
            toast.error(msg)
        }

        finally{
            setLoading(false)
        }
    }


    return {
        cadastrarAnotacaoNoCandidato,
        anotacaoComentario, 
        setAnotacaoComentario,
        candidatoId,
        setCandidatoId,
        gestorId,
        setGestorId,
        erro,
        loading
        
    }
}