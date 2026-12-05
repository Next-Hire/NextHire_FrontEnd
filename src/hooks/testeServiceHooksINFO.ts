'use client'

import {
 curriculoService

} from "@/service/testeService";

import {
  
  ContatoDTO,
  FormacaoAcademicaItemDTO,
  IdiomaItemDTO,
  InformacaoCandidatoDTO,
  InformacaoCandidatoPUT,

} from "@/service/testeService"
import { useCallback, useState } from "react";
import { toast } from "sonner";
export type estadoProfissional = 'empregado' | 'desempregado'

export function useCurriculoB2() {
  // const [curriculoCandidato, setCurriculoCandidato] = useState<CurriculoCandidatoDTO | null>(null);
  const [InformacaoCandidato, setInformacaoCandidato] = useState<InformacaoCandidatoDTO | null>(null);

  const [dataNascimento, setDataNascimento] = useState<Date | undefined>();
  const [resumo, setResumo] = useState<string>("");
  const [telefone, setTelefone] = useState<string>("");
  const [contato, setContato] = useState<ContatoDTO | null>(null);
  const [endereco, setEndereco] = useState<string>("");
  const [formacaoAcademica, setFormacaoAcademica] = useState<FormacaoAcademicaItemDTO[]>([]);
  const [idioma, setIdioma] = useState<IdiomaItemDTO[]>([]);
  const [situacaoProfissional, setSituacaoProfissional] = useState<estadoProfissional>("desempregado");
  const [habilidades, setHabilidades] = useState<string[]>([]);

  const [erro, setErro] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  // const listarCurriculoPorCandidato = useCallback(async (candId: number, exibirToastErro = true) => {
  //   setLoading(true);
  //   setErro(null);

  //   try {
  //     const response = await curriculoService.buscarCurriculoPorCandidato(candId);
  //     setCurriculoCandidato(response);
  //     return response;
  //   } catch (error: any) {
  //     setCurriculoCandidato(null);
  //     const mensagemErro =
  //       error?.response?.data?.mensagem ||
  //       error?.response?.data?.message ||
  //       error?.message ||
  //       "Não foi possível encontrar o currículo.";

  //     setErro(mensagemErro);
  //     if (exibirToastErro) toast.error(mensagemErro);
  //     return null;
  //   } finally {
  //     setLoading(false);
  //   }
  // }, []);

  const listarCurriculoPorCandidatoViaInformacaoCandidato = useCallback(async (candId: number) => {
    setLoading(true);
    setErro(null);

    try {
      const response = await curriculoService.buscarInformacaoCandidato(candId);
      setInformacaoCandidato(response);

      // Já preenche os estados do formulário caso o usuário abra a edição
      if (response.dataNascimento) {
        setDataNascimento(new Date(`${response.dataNascimento}T00:00:00`));
      }
      setResumo(response.resumo ?? "");
      setTelefone(response.telefone ?? "");
      setContato(response.contato ?? null);
      setEndereco(response.endereco ?? "");
      setFormacaoAcademica(response.formacaoAcademica ?? []);
      setIdioma(response.idioma ?? []);
      setSituacaoProfissional(response.situacaoProfissional ?? "desempregado");
      setHabilidades(response.habilidade ?? []);

      return response;
    } catch (error: any) {
      setInformacaoCandidato(null);
      const mensagemErro =
        error?.response?.data?.mensagem ||
        error?.response?.data?.message ||
        error?.message ||
        "Não foi possível encontrar as informações do candidato.";

      setErro(mensagemErro);
      toast.error(mensagemErro);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const atualizarInformacaoCandidato = useCallback(
    async (inforCandidatoID: number) => {
      setLoading(true);
      setErro(null);

      try {
        const dataFormatada = dataNascimento
          ? dataNascimento.toISOString().split("T")[0]
          : "";

        const payload: InformacaoCandidatoPUT = {
          dataNascimento: dataFormatada,
          formacaoAcademica,
          idioma,
          resumo,
          telefone,
          contato,
          endereco,
          situacaoProfissional,
          habilidade: habilidades,
        };

        const response = await curriculoService.atualizarInformacaoCandidato(inforCandidatoID, payload);
        toast.success("Informações atualizadas com sucesso!");
        return response;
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
      } finally {
        setLoading(false);
      }
    },
    [
      dataNascimento,
      formacaoAcademica,
      idioma,
      resumo,
      telefone,
      contato,
      endereco,
      situacaoProfissional,
      habilidades,
    ]
  );

  return {
    // listarCurriculoPorCandidato,
    listarCurriculoPorCandidatoViaInformacaoCandidato,
    atualizarInformacaoCandidato,

    // curriculoCandidato,
    // setCurriculoCandidato,
    InformacaoCandidato,
    setInformacaoCandidato,

    dataNascimento,
    setDataNascimento,
    resumo,
    setResumo,
    telefone,
    setTelefone,
    contato,
    setContato,
    endereco,
    setEndereco,
    formacaoAcademica,
    setFormacaoAcademica,
    idioma,
    setIdioma,
    situacaoProfissional,
    setSituacaoProfissional,
    habilidades,
    setHabilidades,

    loading,
    erro,
    setErro,
  };
}