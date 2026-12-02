// 'use client'

// import { useState } from 'react'
// import { toast } from 'sonner'
// import { usuarioService } from '@/service/usuarioService'
// import { useRouter } from 'next/navigation'
// import { etapaEntrevista } from '@/service/entrevistaService'


// export function useEntrevista() {
//     const[nome, setNome] = useState<string>()
//     const[nomeEntrevistador, setNomeEntrevistador] = useState<string>()
//     const[nomeCandidato, setnomeCandidato] = useState<string>()
//     const[nomeVaga, setNomeVaga] = useState<string>()
//     const[etapaEntrevista, setEtapaEntrevista] = useState<etapaEntrevista>()
//     const[data, setData] = useState<Date>()
    

//     const router = useRouter()

//     const buscarEntrevistaPorId = async(e: React.FormEvent,entrevistaId:number) => {

        
//     }

// }



"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addDays, addWeeks, startOfWeek, subWeeks } from "date-fns";
import { entrevistaService } from "@/service/entrevistaService";
import { EntrevistaEvento, TipoEntrevistaApiDTO } from "@/@types/entrevistaTypes";

export function useEntrevistas() {
    const [entrevistas, setEntrevistas] = useState<EntrevistaEvento[]>([]);
    const [tiposEntrevista, setTiposEntrevista] = useState<TipoEntrevistaApiDTO[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    const [dataBase, setDataBase] = useState<Date>(() => new Date());
    const [filtroTipoId, setFiltroTipoId] = useState<string>("todas");
    const [entrevistaSelecionada, setEntrevistaSelecionada] =
        useState<EntrevistaEvento | null>(null);

    const carregarDados = useCallback(async () => {
        try {
            setCarregando(true);
            setErro(null);

            const [resEntrevistas, resTipos] = await Promise.allSettled([
                entrevistaService.listarEntrevistas_resumidas(),
                entrevistaService.listarTiposEntrevista(),
            ]);

            if (resEntrevistas.status === "fulfilled") {
                setEntrevistas(resEntrevistas.value);
                setEntrevistaSelecionada(resEntrevistas.value[0] ?? null);
            } else {
                console.error("[useEntrevistas] Erro em listarEntrevistas_resumidas:", resEntrevistas.reason);
                const err: any = resEntrevistas.reason;
                setErro(
                    err?.response?.data?.message ||
                    err?.response?.data?.mensagem ||
                    err?.message ||
                    "Não foi possível carregar as entrevistas."
                );
            }

            if (resTipos.status === "fulfilled") {
                setTiposEntrevista(resTipos.value);
            } else {
                console.error("[useEntrevistas] Erro em listarTiposEntrevista:", resTipos.reason);
            }
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        carregarDados();
    }, [carregarDados]);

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
    console.log(`eh teste: ${entrevistasFiltradas}`)
    const irParaHoje = () => setDataBase(new Date());
    const semanaAnterior = () => setDataBase((prev) => subWeeks(prev, 1));
    const proximaSemana = () => setDataBase((prev) => addWeeks(prev, 1));

    const selecionarEntrevista = (evento: EntrevistaEvento) => {
        setEntrevistaSelecionada(evento);
        setDataBase(evento.dataInicio);
    };

    return {
        entrevistas: entrevistasFiltradas,
        tiposEntrevista,
        carregando,
        erro,
        recarregar: carregarDados,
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