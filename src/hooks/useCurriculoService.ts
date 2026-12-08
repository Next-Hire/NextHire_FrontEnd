'use client'

import { CurriculoCandidatoDTO, curriculoService} from "@/service/curriculoService"
import {estadoProfissional, InformacaoCandidatoDTO, InformacaoCandidatoPUT, FormacaoAcademicaDTO, IdiomaItemDTO, ContatoDTO} from "@/@types/infoCandidatoTypes"
import { usuarioService } from "@/service/usuarioService"
import { useRouter } from "next/navigation"
import { use, useCallback, useState } from "react"

import {toast} from "sonner"


export function useCurriculo()
{
    const[curriculoCandidato, setCurriculoCandidato] = useState<CurriculoCandidatoDTO | null>(null)
    const[InformacaoCandidato, setInformacaoCandidato] = useState<InformacaoCandidatoDTO | null>(null)
    
    const[dataNascimento, setDataNascimento] = useState<Date>()
    const[resumo, setResumo] = useState<string>("")
    const[telefone, setTelefone] = useState<string>("")
    const[contato, setContato] = useState<ContatoDTO[]>([])
    const [endereco, setEndereco] = useState<string>("")
    const [formacaoAcademica, setFormacaoAcademica] = useState<FormacaoAcademicaDTO[] | undefined>();
    const [idioma, setIdioma] = useState<IdiomaItemDTO[]>([]);
    const [situacaoProfissional, setSituacaoProfissional] = useState<estadoProfissional>("desempregado");
    // const[habilidades, setHabilidades] = useState
    const[erro, setErro] = useState<string | null>(null)
    const[loading, setLoading] = useState<boolean>(false)
 
    const listarCurriculoPorCandidato = useCallback( async (candId: number, exibirToastErro = true)  => {
         setLoading(true)
         setErro(null)
        
         try {
             const response = await curriculoService.buscarCurriculoPorCandidato(candId);
             setCurriculoCandidato(response)
         } catch (error: any) {
             setCurriculoCandidato(null);
             const mensagemErro =
                 error?.response?.data?.mensagem ||
                 error?.response?.data?.message || //testando tudo que é possivel
                 error?.message ||
                 "Não foi possível encontrar o curriculo..";
          
             setErro(mensagemErro) 
             toast.error(mensagemErro)
             return false;
         }
    }, []
)

    const atualizarInformacaoCandidato = useCallback( async (inforCandidatoID: number) => {
        if(formacaoAcademica == undefined)
            return;
        try {
            const dataFormatada = dataNascimento
            ? dataNascimento.toISOString().split("T")[0]
            : "";
            const payload: InformacaoCandidatoPUT  = {
                dataNascimento: dataFormatada,
                formacaoAcademica,
                idioma,
                resumo,
                telefone,
                contato: contato,
                endereco: endereco,
                situacaoProfissional

            }

            const response = await curriculoService.atualizarInformacaoCandidato(inforCandidatoID, payload)
            toast.success("Informações atualizadas com sucesso")
            return response
        } catch (error: any) {
            const mensagemErro =
      error?.response?.data?.mensagem ||
      error?.response?.data?.message ||
      (typeof error?.response?.data === "string" ? error.response.data : null) ||
      error?.message ||
      "Não foi possível atualizar as informações.";

    setErro(mensagemErro);
    toast.error(mensagemErro);
    return null;
        } finally
        {
            setLoading(false)
        }
    }, [
        dataNascimento,
        formacaoAcademica,
        idioma,
        resumo,
        telefone,
        contato,
        endereco,
        situacaoProfissional
    ])
    //
    const listarCurriculoPorCandidatoViaInformacaoCandidato = useCallback( async (candId: number) => {
        setLoading(true)
         setErro(null)
        
         try {
             const response = await curriculoService.buscarInformacaoCandidato(candId);
             setInformacaoCandidato(response)
         } catch (error: any) {
             setInformacaoCandidato(null);
             const mensagemErro =
                 error?.response?.data?.mensagem ||
                 error?.response?.data?.message || //testando tudo que é possivel
                 error?.message ||
                 "Não foi possível encontrar o curriculo..";
          
             setErro(mensagemErro) 
             toast.error(mensagemErro)
             return false;
         }
    }, [])

    return {
        listarCurriculoPorCandidato,
        listarCurriculoPorCandidatoViaInformacaoCandidato,
        
        curriculoCandidato,
        setCurriculoCandidato,
        InformacaoCandidato, 
        setInformacaoCandidato,

        erro,
        setErro
    }
}

 