"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addDays, addWeeks, startOfWeek, subWeeks } from "date-fns";
import { toast } from "sonner";
import { entrevistaService } from "@/service/entrevistaService";
import { processoSeletivoService } from "@/service/processoSeletivoService";
import { candidatoGET, usuarioService } from "@/service/usuarioService";
import {
  CriarEntrevistaDTO,
  EntrevistaApiDTO,
  EntrevistaEvento,
  TipoEntrevistaApiDTO,
} from "@/@types/entrevistaTypes";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { useAuth } from "@/context/AuthContext";

function garantirArray<T>(data: unknown): T[] {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (
    typeof data === "object" &&
    "$values" in data &&
    Array.isArray((data as { $values: unknown }).$values)
  ) {
    return (data as { $values: T[] }).$values;
  }
  return [];
}

function extrairMensagemErro(error: any, fallback: string): string {
  return (
    error?.response?.data?.mensagem ||
    error?.response?.data?.message ||
    (typeof error?.response?.data === "string" && error.response.data) ||
    error?.message ||
    fallback
  );
}


export function useEntrevistas(empresaId2?: number) {
  const {empresaId} = useAuth()
  const [entrevistas, setEntrevistas] = useState<EntrevistaEvento[]>([]);
  const [tiposEntrevista, setTiposEntrevista] = useState<TipoEntrevistaApiDTO[]>([]);
  const [candidatos, setCandidatos] = useState<candidatoGET[]>([]);
  const [processos, setProcessos] = useState<lerProcessoSeletivoDTO[]>([]);
  const [entrevistaAtual, setEntrevistaAtual] = useState<EntrevistaApiDTO | null>(null);

  const [loading, setLoading] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [dataBase, setDataBase] = useState<Date>(() => new Date());
  const [filtroTipoId, setFiltroTipoId] = useState<string>("todas");
  const [entrevistaSelecionada, setEntrevistaSelecionada] =
    useState<EntrevistaEvento | null>(null);

  const recarregarEntrevistas = useCallback(async () => {
    try {
      setErro(null);
      const lista = await entrevistaService.listarEntrevistas_resumidas();
      setEntrevistas(lista);
      setEntrevistaSelecionada((atual) => atual ?? lista[0] ?? null);
    } catch (error) {
      setErro(extrairMensagemErro(error, "Não foi possível carregar as entrevistas."));
    }
  }, []);

  const carregarDados = useCallback(async () => {
    try {
      setLoading(true);
      setErro(null);

      const requisicaoProcessos = empresaId
        ? processoSeletivoService.listagemProcessoSeletivoPorEmpresa(empresaId)
        : processoSeletivoService.listagemPadrao();

      const [
        resEntrevistas,
        resTipos,
        resCandidatos,
        resProcessos,
      ] = await Promise.allSettled([
        entrevistaService.listarEntrevistas_resumidas(),
        entrevistaService.listarTiposEntrevista(),
        usuarioService.listarCandidatos(),
        requisicaoProcessos,
      ]);

      if (resEntrevistas.status === "fulfilled") {
        setEntrevistas(resEntrevistas.value);
        setEntrevistaSelecionada((atual) => atual ?? resEntrevistas.value[0] ?? null);
      } else {
        setErro(
          extrairMensagemErro(
            resEntrevistas.reason,
            "Não foi possível carregar as entrevistas."
          )
        );
      }

      if (resTipos.status === "fulfilled") {
        setTiposEntrevista(resTipos.value);
      } else {
        console.error("[useEntrevistas] Erro em listarTiposEntrevista:", resTipos.reason);
      }

      if (resCandidatos.status === "fulfilled") {
        const candidatosLimpos = garantirArray<candidatoGET>(resCandidatos.value)
          .filter((c) => c && c.statusUsuario !== false)
          .map((c) => ({
            candidatoId: c.candidatoId,
            nome: c.nome,
            email: c.email,
            tipoUsuario: c.tipoUsuario,
            statusUsuario: c.statusUsuario,
          }));
        setCandidatos(candidatosLimpos);
      } else {
        console.error("[useEntrevistas] Erro em listarCandidatos:", resCandidatos.reason);
      }

      if (resProcessos.status === "fulfilled") {
        setProcessos(garantirArray<lerProcessoSeletivoDTO>(resProcessos.value));
      } else {
        console.error("[useEntrevistas] Erro em listarProcessos:", resProcessos.reason);
      }
    } finally {
      setLoading(false);
    }
  }, [empresaId]);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  const buscarEntrevistaPorId = useCallback(async (entrevistaId: number) => {
    try {
      setErro(null);
      const dados = await entrevistaService.buscarEntrevistaPorId(entrevistaId);
      setEntrevistaAtual(dados);
      return dados;
    } catch (error) {
      const mensagem = extrairMensagemErro(
        error,
        "Erro ao buscar detalhes da entrevista."
      );
      setErro(mensagem);
      toast.error(mensagem);
      return null;
    }
  }, []);

  const cadastrarEntrevista = useCallback(
    async (dados: CriarEntrevistaDTO): Promise<EntrevistaApiDTO | null> => {
      try {
        setSalvando(true);
        setErro(null);

        const entrevistaCriada = await entrevistaService.cadastrarEntrevista(dados);

        toast.success("Entrevista agendada com sucesso!");
        await recarregarEntrevistas();

        return entrevistaCriada;
      } catch (error) {
        const mensagem = extrairMensagemErro(error, "Erro ao agendar entrevista.");
        setErro(mensagem);
        toast.error(mensagem);
        return null;
      } finally {
        setSalvando(false);
      }
    },
    [recarregarEntrevistas]
  );

  const inicioSemana = useMemo(
    () => startOfWeek(dataBase, { weekStartsOn: 1 }),
    [dataBase]
  );

  const diasSemana = useMemo(
    () => Array.from({ length: 5 }, (_, idx) => addDays(inicioSemana, idx)),
    [inicioSemana]
  );

  const entrevistasFiltradas = useMemo(() => {
    if (filtroTipoId === "todas" || !filtroTipoId) return entrevistas;
    return entrevistas.filter((ev) => String(ev.tipoId) === filtroTipoId);
  }, [entrevistas, filtroTipoId]);

  const irParaHoje = useCallback(() => setDataBase(new Date()), []);
  const semanaAnterior = useCallback(
    () => setDataBase((atual) => subWeeks(atual, 1)),
    []
  );
  const proximaSemana = useCallback(
    () => setDataBase((atual) => addWeeks(atual, 1)),
    []
  );

  const selecionarEntrevista = useCallback((evento: EntrevistaEvento) => {
    setEntrevistaSelecionada(evento);
    setDataBase(evento.dataInicio);
  }, []);

  return {
    entrevistas: entrevistasFiltradas,
    tiposEntrevista,
    candidatos,
    processos,
    entrevistaAtual,
    loading,
    salvando,
    erro,
    recarregar: carregarDados,
    recarregarEntrevistas,
    buscarEntrevistaPorId,
    cadastrarEntrevista,
    dataBase,
    setDataBase,
    diasSemana,
    filtroTipoId,
    setFiltroTipoId,
    entrevistaSelecionada,
    setEntrevistaSelecionada: selecionarEntrevista,
    irParaHoje,
    semanaAnterior,
    proximaSemana,
  };
}