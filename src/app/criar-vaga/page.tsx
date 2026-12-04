"use client";

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import Header from '@/components/header/header';
import ModalQuestionario, {
    type PerguntaQuestionario,
} from '@/components/modalQuestionario/modalQuestionario';
import './criarVaga.css';

import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { type DateRange } from 'react-day-picker';
import { ArrowLeft, CalendarIcon } from 'lucide-react';
import { toast } from 'sonner';

import { Calendar } from '@/components/calendario/calendar';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/calendario/popover';

import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from '@/components/select/select';
import { nivelPrioridadeEnum } from '@/@types/nivelPrioridadeEnum';
import { modeloTrabalhoEnum } from '@/@types/modeloTrabalhoEnum';
import { escalaTrabalhoEnum } from '@/@types/escalaTrabalhoEnum';
import { tipoVagaEnum } from '@/@types/tipoVagaEnum';
import { VagaFormulario, VagaRecebida } from '@/@types/vaga';
import { useSetorOcupacao } from '@/hooks/useSetorOcupacaoService';
import { useAuth } from '@/context/AuthContext';
import { useUsuario } from '@/hooks/useUsuarioService';
import { vagaService } from '@/service/vagaService';
import { habilidadeService, type Habilidade } from '@/service/habilidadeService';

const experienciaOpcoes: { label: string; valor: number }[] = [
    { label: 'Sem experiência', valor: 0 },
    { label: 'Menos de 1 ano de experiência', valor: 0.5 },
    { label: '1 - 3 anos', valor: 2 },
    { label: '3 - 5 anos', valor: 4 },
    { label: '5 - 10 anos', valor: 7 },
    { label: 'Mais de 10 anos', valor: 10 },
];

const idiomaOpcoes = ['Português', 'Inglês', 'Espanhol', 'Francês', 'Chinês'];

const localOpcoes = ['Unidade 1', 'Unidade 2', 'Unidade 3'];

const regimeOpcoes = ['CLT', 'PJ', 'Estágio', 'Temporário', 'Jovem aprendiz', 'Freelancer', 'Externo'];

function normalizarEnum(valor?: string) {
    if (!valor) return '';
    return valor
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .toLowerCase();
}

interface CompetenciaSelecionada {
    habilidadeId: number;
    nome: string;
    nivel: number;
}

function CriarVagaContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const idParam = searchParams.get('id');
    const vagaId = idParam ? Number(idParam) : null;
    const modoEdicao = vagaId !== null && Number.isInteger(vagaId) && vagaId > 0;

    const [tituloVaga, setTituloVaga] = useState('');
    const [dataFechamento, setDataFechamento] = useState<Date | null>(null);
    const [nivelPrioridade, setNivelPrioridade] = useState('');
    const [modeloTrabalho, setModeloTrabalho] = useState('');
    const [descricao, setDescricao] = useState('');
    const [idioma, setIdioma] = useState('');
    const [setorOcupacaoId, setSetorOcupacaoId] = useState('');
    const [remuneracao, setRemuneracao] = useState('');
    const [tipoVaga, setTipoVaga] = useState('');
    const [tempoExperiencia, setTempoExperiencia] = useState('');
    const [escalaTrabalho, setEscalaTrabalho] = useState('');
    const [cargo, setCargo] = useState('');
    const [localEndereco, setLocalEndereco] = useState('');
    const [regimeContratual, setRegimeContratual] = useState('');
    const [gestorId, setGestorId] = useState('');

    const [competencias, setCompetencias] = useState<CompetenciaSelecionada[]>([]);
    const [habilidades, setHabilidades] = useState<Habilidade[]>([]);
    const [habilidadeSelecionada, setHabilidadeSelecionada] = useState('');
    const [nivelHabilidadeSelecionada, setNivelHabilidadeSelecionada] = useState('1');

    const [periodo, setPeriodo] = useState<DateRange | undefined>({
        from: undefined,
        to: undefined,
    });
    const [modalQuestionarioAberto, setModalQuestionarioAberto] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [salvando, setSalvando] = useState(false);

    const {
        setores,
        carregarSetores
    } = useSetorOcupacao();

    const {
        gestores,
        listarFuncionarios
    } = useUsuario();

    const { usuario } = useAuth();

    useEffect(() => {
        if (usuario?.empresaId) {
            carregarSetores(Number(usuario.empresaId));
            listarFuncionarios(Number(usuario.empresaId));
        }
    }, [usuario?.empresaId, carregarSetores, listarFuncionarios]);

    useEffect(() => {
        async function carregarHabilidades() {
            try {
                setHabilidades(await habilidadeService.listarHabilidades());
            } catch (error) {
                console.error('Erro ao carregar habilidades', error);
            }
        }

        carregarHabilidades();
    }, []);

    useEffect(() => {
        if (!modoEdicao || !vagaId)
            return;

        async function carregarVaga() {
            try {
                setCarregando(true);
                const vaga: VagaRecebida = await vagaService.buscarPorId(vagaId!);

                setTituloVaga(vaga.titulo ?? '');
                setDescricao(vaga.descricao ?? '');
                setRemuneracao(String(vaga.remuneracao ?? ''));
                setCargo(vaga.cargo ?? '');
                setLocalEndereco(vaga.localEndereco ?? '');
                setRegimeContratual(vaga.regimeContratual ?? '');
                setNivelPrioridade(vaga.nivelPrioridade ?? '');
                setTipoVaga(normalizarEnum(vaga.tipoVaga));
                setEscalaTrabalho(vaga.escalaTrabalho ?? vaga.escala ?? '');
                setModeloTrabalho(normalizarEnum(vaga.modeloTrabalho));
                setIdioma(vaga.idiomasDesejados?.[0] ?? '');
                setSetorOcupacaoId(String(vaga.setorId ?? ''));
                setTempoExperiencia(String(vaga.tempoExperienciaDesejado ?? ''));
                setGestorId(vaga.gestoresIds?.[0] ? String(vaga.gestoresIds[0]) : '');

                const fechamento = vaga.dataFechamento ? new Date(vaga.dataFechamento) : null;
                const abertura = vaga.dataAbertura ? new Date(vaga.dataAbertura) : null;

                setDataFechamento(fechamento);
                setPeriodo({
                    from: abertura ?? undefined,
                    to: fechamento ?? undefined,
                });
            } catch (error) {
                console.error('Erro ao carregar vaga', error);
                toast.error('Não foi possível carregar a vaga para edição.');
            } finally {
                setCarregando(false);
            }
        }

        carregarVaga();
    }, [modoEdicao, vagaId]);

    function adicionarCompetencia() {
        if (!habilidadeSelecionada) {
            toast.error('Selecione uma competência.');
            return;
        }

        const habilidade = habilidades.find(h => h.habilidadeId === Number(habilidadeSelecionada));
        if (!habilidade)
            return;

        setCompetencias(prev => {
            const restantes = prev.filter(c => c.habilidadeId !== habilidade.habilidadeId);

            return [
                ...restantes,
                {
                    habilidadeId: habilidade.habilidadeId,
                    nome: habilidade.nome,
                    nivel: Number(nivelHabilidadeSelecionada),
                },
            ];
        });

        setHabilidadeSelecionada('');
        setNivelHabilidadeSelecionada('1');
    }

    function alterarNivelCompetencia(habilidadeId: number, nivel: number) {
        setCompetencias(prev =>
            prev.map(competencia =>
                competencia.habilidadeId === habilidadeId
                    ? { ...competencia, nivel }
                    : competencia
            )
        );
    }

    function removerCompetencia(habilidadeId: number) {
        setCompetencias(prev => prev.filter(competencia => competencia.habilidadeId !== habilidadeId));
    }

    function montarFormulario(): VagaFormulario | null {
        if (!tituloVaga.trim()) {
            toast.error('Informe o título da vaga.');
            return null;
        }

        if (!descricao.trim()) {
            toast.error('Informe a descrição da vaga.');
            return null;
        }

        if (!remuneracao || Number(remuneracao) <= 0) {
            toast.error('Informe um salário válido.');
            return null;
        }

        if (!setorOcupacaoId) {
            toast.error('Selecione o setor da vaga.');
            return null;
        }

        if (!nivelPrioridade) {
            toast.error('Selecione a prioridade da vaga.');
            return null;
        }

        if (!tipoVaga) {
            toast.error('Selecione o tipo da vaga.');
            return null;
        }

        if (!localEndereco) {
            toast.error('Selecione o local da vaga.');
            return null;
        }

        const fechamento = periodo?.to ?? dataFechamento;

        if (!fechamento) {
            toast.error('Selecione o período da vaga.');
            return null;
        }

        if (!usuario?.empresaId) {
            toast.error('Não foi possível identificar a empresa do usuário. Faça login novamente.');
            return null;
        }

        return {
            titulo: tituloVaga.trim(),
            analistaRh: usuario.usuarioId,
            setorOcupacaoId: Number(setorOcupacaoId),
            dataFechamento: format(fechamento, 'yyyy-MM-dd'),
            descricao: descricao.trim(),
            empresaId: Number(usuario.empresaId),
            idiomasDesejados: idioma ? [idioma] : [],
            remuneracao: Number(remuneracao),
            tipoVaga,
            nivelPrioridade,
            tempoExperienciaDesejado: Number(tempoExperiencia) || 0,
            cargo: cargo.trim() || undefined,
            localEndereco,
            regimeContratual: regimeContratual || undefined,
            escalaTrabalho: escalaTrabalho || undefined,
            modeloTrabalho: modeloTrabalho || undefined,
            gestoresIds: gestorId ? [Number(gestorId)] : [],
            habilidades: competencias.map(competencia => ({
                habilidadeId: competencia.habilidadeId,
                nivel: competencia.nivel,
            })),
        };
    }

    async function handleSalvar() {
        if (salvando)
            return;

        const formulario = montarFormulario();
        if (!formulario)
            return;

        try {
            setSalvando(true);

            if (modoEdicao && vagaId) {
                await vagaService.atualizarVaga(formulario, vagaId);
                toast.success('Vaga atualizada com sucesso!');
            } else {
                await vagaService.cadastrarVagas(formulario);
                toast.success('Vaga cadastrada com sucesso!');
            }

            router.push('/vagas');
        } catch (error: any) {
            const mensagem =
                error?.response?.data?.message ||
                error?.response?.data?.mensagem ||
                error?.response?.data ||
                'Não foi possível salvar a vaga.';

            toast.error(typeof mensagem === 'string' ? mensagem : 'Não foi possível salvar a vaga.');
        } finally {
            setSalvando(false);
        }
    }

    function handleAprovarQuestionario(_perguntas: PerguntaQuestionario[]) {
        handleSalvar();
    }

    return (
        <main className='mainCriarVaga'>
            <Header />
            <section className='sectionCriarVaga'>
                <div className='w-full pl-38 pb-8 flex items-center gap-4'>
                    <Link
                        href='/vagas'
                        aria-label='Voltar'
                        className='text-blue-950 hover:opacity-75 transition-opacity cursor-pointer'
                    >
                        <ArrowLeft className='w-7 h-7' />
                    </Link>
                    <h1 className='titulo'>{modoEdicao ? 'Editar vaga' : 'Adicionar nova vaga'}</h1>
                </div>
                <div className='secaoFormVaga'>

                    <form className='flex flex-col justify-between h-full gap-8' onSubmit={(e) => e.preventDefault()}>

                        <div className='flex flex-col'>
                            <label className='label'>Título da vaga</label>
                            <input
                                type='text'
                                placeholder='Digite aqui o título da vaga...'
                                className='input'
                                value={tituloVaga}
                                onChange={(e) => setTituloVaga(e.target.value)}
                            />
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Salário</label>
                            <input
                                type='number'
                                placeholder='Digite aqui o salário...'
                                className='input'
                                value={remuneracao}
                                onChange={(e) => setRemuneracao(e.target.value)}
                            />
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Cargo</label>
                            <input
                                type='text'
                                placeholder='Digite aqui o cargo...'
                                className='input'
                                value={cargo}
                                onChange={(e) => setCargo(e.target.value)}
                            />
                        </div>
                        <div className='flex flex-col'>
                            <label className='label'>Descrição da vaga</label>
                            <textarea
                                placeholder='Digite aqui a descrição da vaga...'
                                className='textareaCriarVaga'
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                            />
                        </div>
                    </form>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        <div className='flex flex-col'>
                            <label className='label'>Período da vaga</label>
                            <Popover>
                                <PopoverTrigger className='btnSeletorData'>
                                    <span className={periodo?.from ? 'text-blue-950 font-medium' : 'text-blue-950/50'}>
                                        {periodo?.from ? (
                                            periodo.to ? (
                                                `${format(periodo.from, 'dd/MM/yyyy', { locale: ptBR })} - ${format(periodo.to, 'dd/MM/yyyy', { locale: ptBR })}`
                                            ) : (
                                                format(periodo.from, 'dd/MM/yyyy', { locale: ptBR })
                                            )
                                        ) : (
                                            'Selecione o período (Início - Fim)'
                                        )}
                                    </span>
                                    <CalendarIcon className='w-5 h-5 text-blue-950 shrink-0' />
                                </PopoverTrigger>

                                <PopoverContent align='start' className='w-auto p-3 bg-white border-2 border-blue-950 rounded-lg shadow-lg'>
                                    <Calendar
                                        mode='range'
                                        selected={periodo}
                                        onSelect={(novoPeriodo) => {
                                            setPeriodo(novoPeriodo);
                                            setDataFechamento(novoPeriodo?.to ?? null);
                                        }}
                                        numberOfMonths={2}
                                        locale={ptBR}
                                        className='font-(family-name:--font-jost) text-blue-950'
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Idioma</label>
                            <SelectRoot value={idioma} onValueChange={(value) => setIdioma(value || '')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Idioma...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {idiomaOpcoes.map((opcao) => (
                                                <SelectItem key={opcao} value={opcao}>{opcao}</SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Experiência</label>
                            <SelectRoot value={tempoExperiencia} onValueChange={(value) => setTempoExperiencia(value || '')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o nível de experiência...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {experienciaOpcoes.map((opcao) => (
                                                <SelectItem key={opcao.label} value={String(opcao.valor)}>
                                                    {opcao.label}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Modelo de trabalho</label>
                            <SelectRoot
                                value={modeloTrabalho}
                                onValueChange={(value) => setModeloTrabalho(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o modelo de trabalho...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {modeloTrabalhoEnum.map((modelo) => (
                                                <SelectItem value={modelo[0].toLowerCase()} key={modelo[2]}>
                                                    {modelo[1]}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Prioridade</label>
                            <SelectRoot
                                value={nivelPrioridade}
                                onValueChange={(value) => setNivelPrioridade(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione a prioridade...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {nivelPrioridadeEnum.map((prioridade) => (
                                                <SelectItem value={prioridade[0].toLowerCase()} key={prioridade[2]}>
                                                    {prioridade[1]}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Local</label>
                            <SelectRoot value={localEndereco} onValueChange={(value) => setLocalEndereco(value || '')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o local...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {localOpcoes.map((opcao) => (
                                                <SelectItem key={opcao} value={opcao}>{opcao}</SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Escala de trabalho</label>
                            <SelectRoot
                                value={escalaTrabalho}
                                onValueChange={(value) => setEscalaTrabalho(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione a escala de trabalho...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {escalaTrabalhoEnum.map((escala) => (
                                                <SelectItem key={escala} value={escala}>
                                                    {escala}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Tipo da vaga</label>
                            <SelectRoot
                                value={tipoVaga}
                                onValueChange={(value) => setTipoVaga(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o tipo de vaga...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {tipoVagaEnum.map(([value, label]) => (
                                                <SelectItem key={value} value={value}>
                                                    {label}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Setor</label>
                            <SelectRoot
                                value={setorOcupacaoId}
                                onValueChange={(value) => setSetorOcupacaoId(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o setor...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {setores.map((setor) => (
                                                <SelectItem key={setor.setorOcupacaoId} value={String(setor.setorOcupacaoId)}>
                                                    {setor.nomeSetor}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Responsável por setor</label>
                            <SelectRoot
                                value={gestorId}
                                onValueChange={(value) => setGestorId(value || '')}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o responsável setor...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {gestores.map((gestor) => (
                                                <SelectItem key={gestor.usuarioId} value={String(gestor.usuarioId)}>
                                                    {gestor.nome}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        <div className='flex flex-col'>
                            <label className='label'>Regime contratual</label>
                            <SelectRoot value={regimeContratual} onValueChange={(value) => setRegimeContratual(value || '')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o regime contratual...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {regimeOpcoes.map((opcao) => (
                                                <SelectItem key={opcao} value={opcao}>{opcao}</SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>
                    </div>

                    <div className='flex flex-col justify-around'>
                        <h2 className='subtituloCriarVaga'>Adicionar competência</h2>
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                            <SelectRoot value={habilidadeSelecionada} onValueChange={(value) => setHabilidadeSelecionada(value || '')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione a competência...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {habilidades.map((habilidade) => (
                                                <SelectItem key={habilidade.habilidadeId} value={String(habilidade.habilidadeId)}>
                                                    {habilidade.nome}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>

                            <SelectRoot value={nivelHabilidadeSelecionada} onValueChange={(value) => setNivelHabilidadeSelecionada(value || '1')}>
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder='Selecione o nível da competência...' />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                                <SelectItem key={num} value={String(num)}>
                                                    {num}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>

                            <button type='button' className='botaoEscuro' onClick={adicionarCompetencia}>
                                Adicionar competência
                            </button>
                        </div>

                        <h2 className='subtituloCriarVaga'>Competências</h2>
                        <div className='flex flex-wrap gap-8'>
                            {competencias.length === 0 && (
                                <p className='text-blue-950/60 font-(family-name:--font-jost)'>
                                    Nenhuma competência adicionada.
                                </p>
                            )}

                            {competencias.map((competencia) => (
                                <span key={competencia.habilidadeId} className='tagCompetencia'>
                                    {competencia.nome}
                                    <SelectRoot
                                        value={String(competencia.nivel)}
                                        onValueChange={(value) => alterarNivelCompetencia(competencia.habilidadeId, Number(value))}
                                    >
                                        <SelectTrigger className='h-7 w-14 px-2 py-0 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md cursor-pointer'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectPortal>
                                            <SelectPositioner>
                                                <SelectPopup>
                                                    {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                                        <SelectItem key={num} value={String(num)}>
                                                            {num}
                                                        </SelectItem>
                                                    ))}
                                                </SelectPopup>
                                            </SelectPositioner>
                                        </SelectPortal>
                                    </SelectRoot>
                                    <button type='button' onClick={() => removerCompetencia(competencia.habilidadeId)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x preview-icon cursor-pointer"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            <div className='flex justify-end my-6 mb-15 mr-38'>
                <button
                    type='button'
                    className='botaoClaro mx-8'
                    onClick={handleSalvar}
                    disabled={salvando || carregando}
                >
                    {salvando ? 'Salvando...' : (modoEdicao ? 'Salvar alterações' : 'Salvar vaga')}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-save-pen preview-icon"><path d="M13.33 13H8a1 1 0 00-1 1v7" /><path d="M14.363 17.634a2 2 0 00-.506.854l-.837 2.87a.5.5 0 00.62.62l2.87-.837a2 2 0 00.854-.506l4.013-4.009a1 1 0 10-3.004-3.004z" /><path d="M7 3v4a1 1 0 001 1h7" /><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h10.2a2 2 0 011.4.6l3.8 3.8a2 2 0 01.6 1.4v.3" /></svg>
                </button>

                <button
                    type='button'
                    className='botaoEscuro cursor-pointer'
                    onClick={() => setModalQuestionarioAberto(true)}
                    disabled={salvando || carregando}
                >
                    Gerar questionário
                </button>
            </div>

            <ModalQuestionario
                aberto={modalQuestionarioAberto}
                onClose={() => setModalQuestionarioAberto(false)}
                onAprovar={handleAprovarQuestionario}
            />
        </main>
    );
}

export default function CriarVagaPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center">Carregando...</div>}>
            <CriarVagaContent />
        </Suspense>
    );
}
