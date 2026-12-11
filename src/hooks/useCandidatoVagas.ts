'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { VagaRecebida } from '@/@types/vaga';
import { useAuth } from '@/context/AuthContext';
import {
    candidatoVagaService,
    CurriculoCandidatoResumo,
} from '@/service/candidatoVagaService';

export function useCandidatoVagas() {
    const { usuario } = useAuth();
    const candidatoId = usuario?.usuarioId ?? 0;

    const [vagas, setVagas] = useState<VagaRecebida[]>([]);
    const [minhasVagas, setMinhasVagas] = useState<VagaRecebida[]>([]);
    const [vagasSalvas, setVagasSalvas] = useState<VagaRecebida[]>([]);
    const [curriculo, setCurriculo] = useState<CurriculoCandidatoResumo | null>(null);
    const [carregandoVagas, setCarregandoVagas] = useState(true);
    const [carregandoMinhas, setCarregandoMinhas] = useState(false);
    const [carregandoSalvas, setCarregandoSalvas] = useState(false);
    const [processando, setProcessando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    const carregarVagas = useCallback(async () => {
        try {
            setCarregandoVagas(true);
            setErro(null);
            const data = await candidatoVagaService.listarVagasAbertas();
            setVagas(data);
        } catch (error) {
            console.error('Erro ao carregar vagas do candidato', error);
            setErro('Não foi possível carregar as vagas.');
        } finally {
            setCarregandoVagas(false);
        }
    }, []);

    const carregarMinhasVagas = useCallback(async () => {
        if (!candidatoId) {
            setMinhasVagas([]);
            return;
        }

        try {
            setCarregandoMinhas(true);
            const data = await candidatoVagaService.listarMinhasVagas(candidatoId);
            setMinhasVagas(data);
        } catch (error) {
            console.error('Erro ao carregar candidaturas do candidato', error);
            setErro('Não foi possível carregar suas candidaturas.');
        } finally {
            setCarregandoMinhas(false);
        }
    }, [candidatoId]);

  const carregarVagasSalvas = useCallback(async () => {
        if (!candidatoId) {
            setVagasSalvas([]);
            return;
        }

        try {
            setCarregandoSalvas(true);
            const data = await candidatoVagaService.listarVagasSalvas(candidatoId);
            setVagasSalvas(data);
        } catch (error: any) {
            if (error?.response?.status === 404) {
                setVagasSalvas([]);
                return;
            }
            console.error('Erro ao carregar vagas salvas do candidato', error);
            setErro('Não foi possível carregar suas vagas salvas.');
        } finally {
            setCarregandoSalvas(false);
        }
    }, [candidatoId]);  

    const carregarCurriculo = useCallback(async () => {
        if (!candidatoId) return null;

        try {
            const data = await candidatoVagaService.buscarCurriculoDoCandidato(candidatoId);
            setCurriculo(data);
            return data;
        } catch (error) {
            console.error('Erro ao carregar currículo do candidato', error);
            return null;
        }
    }, [candidatoId]);

    useEffect(() => {
        carregarVagas();
    }, [carregarVagas]);

    useEffect(() => {
        if (candidatoId) {
            carregarMinhasVagas();
            carregarVagasSalvas();
            carregarCurriculo();
        }
    }, [candidatoId, carregarMinhasVagas, carregarVagasSalvas, carregarCurriculo]);

    const idsCandidatados = useMemo(
        () => new Set(minhasVagas.map((vaga) => vaga.vagaId)),
        [minhasVagas]
    );

    const idsSalvos = useMemo(
        () => new Set(vagasSalvas.map((vaga) => vaga.vagaId)),
        [vagasSalvas]
    );

    async function efetuarCandidatura(vagaId: number): Promise<boolean> {
        const curriculoAtual = curriculo ?? (await carregarCurriculo());

        if (!curriculoAtual?.curriculoCandidatoId) {
            toast.error('Cadastre um currículo antes de se candidatar.');
            return false;
        }

        try {
            setProcessando(true);

            if (candidatoId) {
                const candidaturasAtuais =
                    await candidatoVagaService.listarMinhasVagas(candidatoId);

                if (candidaturasAtuais.some((vaga) => vaga.vagaId === vagaId)) {
                    setMinhasVagas(candidaturasAtuais);
                    toast.info('Você já está candidatado a esta vaga.');
                    return true;
                }
            }

            await candidatoVagaService.efetuarCandidatura(
                curriculoAtual.curriculoCandidatoId,
                vagaId
            );
            toast.success('Candidatura realizada com sucesso!');
            await carregarMinhasVagas();
            return true;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            const texto =
                typeof mensagem === 'string'
                    ? mensagem
                    : mensagem?.mensagem ?? 'Não foi possível efetuar a candidatura.';
            toast.error(texto);
            return false;
        } finally {
            setProcessando(false);
        }
    }

    async function salvarVaga(vagaId: number): Promise<boolean> {
        const curriculoAtual = curriculo ?? (await carregarCurriculo());

        if (!curriculoAtual?.curriculoCandidatoId) {
            toast.error('Cadastre um currículo antes de salvar a vaga.');
            return false;
        }

        if (idsCandidatados.has(vagaId) || idsSalvos.has(vagaId)) {
            toast.info('Esta vaga já está salva ou você já se candidatou.');
            return true;
        }

        try {
            setProcessando(true);
            await candidatoVagaService.salvarVaga(
                curriculoAtual.curriculoCandidatoId,
                vagaId
            );
            toast.success('Vaga salva para responder depois!');
            await carregarVagasSalvas();
            return true;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            toast.error(
                typeof mensagem === 'string'
                    ? mensagem
                    : 'Não foi possível salvar a vaga.'
            );
            return false;
        } finally {
            setProcessando(false);
        }
    }

    async function removerVagaSalva(vagaId: number): Promise<boolean> {
        const curriculoAtual = curriculo ?? (await carregarCurriculo());

        if (!curriculoAtual?.curriculoCandidatoId) {
            toast.error('Currículo não encontrado.');
            return false;
        }

        try {
            setProcessando(true);
            await candidatoVagaService.removerVagaSalva(
                curriculoAtual.curriculoCandidatoId,
                vagaId
            );
            setVagasSalvas((prev) => prev.filter((vaga) => vaga.vagaId !== vagaId));
            toast.success('Vaga removida dos salvos.');
            return true;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            toast.error(
                typeof mensagem === 'string'
                    ? mensagem
                    : 'Não foi possível remover a vaga salva.'
            );
            return false;
        } finally {
            setProcessando(false);
        }
    }

    async function cancelarCandidatura(vagaId: number): Promise<boolean> {
        const curriculoAtual = curriculo ?? (await carregarCurriculo());

        if (!curriculoAtual?.curriculoCandidatoId) {
            toast.error('Currículo não encontrado.');
            return false;
        }

        try {
            setProcessando(true);
            await candidatoVagaService.cancelarCandidatura(
                curriculoAtual.curriculoCandidatoId,
                vagaId
            );
            toast.success('Candidatura cancelada.');
            await carregarMinhasVagas();
            return true;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            toast.error(
                typeof mensagem === 'string'
                    ? mensagem
                    : 'Não foi possível cancelar a candidatura.'
            );
            return false;
        } finally {
            setProcessando(false);
        }
    }

    return {
        vagas,
        minhasVagas,
        vagasSalvas,
        curriculo,
        idsCandidatados,
        idsSalvos,
        carregandoVagas,
        carregandoMinhas,
        carregandoSalvas,
        processando,
        erro,
        carregarVagas,
        carregarMinhasVagas,
        carregarVagasSalvas,
        carregarCurriculo,
        efetuarCandidatura,
        salvarVaga,
        removerVagaSalva,
        cancelarCandidatura,
    };
}
