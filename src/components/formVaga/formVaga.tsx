"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import ModalQuestionario from '@/components/modalQuestionario/modalQuestionario';
import './formVaga.css';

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
import { questaoService, type Questao } from '@/service/questaoService';
import {
    habilidadeService,
    type CompetenciaRbosf,
    type NivelRbosf,
} from '@/service/habilidadeService';
import CompetenciaCombobox from './competenciaCombobox';
import LocalidadeCombobox from './localidadeCombobox';
import NivelComDescricao from './nivelComDescricao';

const experienciaOpcoes: { label: string; valor: number }[] = [
    { label: 'Sem experiência', valor: 0 },
    { label: 'Menos de 1 ano de experiência', valor: 0.5 },
    { label: '1 - 3 anos', valor: 2 },
    { label: '3 - 5 anos', valor: 4 },
    { label: '5 - 10 anos', valor: 7 },
    { label: 'Mais de 10 anos', valor: 10 },
];

const idiomaOpcoes = ['Português', 'Inglês', 'Espanhol', 'Francês', 'Chinês'];

const regimeOpcoes = ['CLT', 'PJ', 'Estágio', 'Temporário', 'Jovem aprendiz', 'Freelancer', 'Externo'];

function normalizarEnum(valor?: string) {
    if (!valor) return '';
    return valor
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .toLowerCase();
}

/**
 * Extrai uma mensagem legível do erro do axios. A API devolve o texto do
 * DomainException como string, então tratamos string e objeto.
 */
function extrairMensagemErro(error: any, padrao: string): string {
    const data = error?.response?.data;

    if (typeof data === 'string' && data.trim())
        return data;

    if (data && typeof data === 'object')
        return data.mensagem ?? data.message ?? data.title ?? padrao;

    return padrao;
}

interface CompetenciaSelecionada {
    codigo: string;
    nome: string;
    nivel: number;
    niveis: NivelRbosf[];
}

export default function FormVaga({ vagaId = null }: { vagaId?: number | null }) {
    const router = useRouter();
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
    const [gestorIds, setGestorIds] = useState<number[] | null>([]);

    const [competencias, setCompetencias] = useState<CompetenciaSelecionada[]>([]);
    const [competenciasDisponiveis, setCompetenciasDisponiveis] = useState<CompetenciaRbosf[]>([]);
    const [competenciaSelecionada, setCompetenciaSelecionada] = useState<CompetenciaRbosf | null>(null);
    const [niveisCompetencia, setNiveisCompetencia] = useState<NivelRbosf[]>([]);
    const [nivelCompetencia, setNivelCompetencia] = useState('');
    const [carregandoCompetencias, setCarregandoCompetencias] = useState(false);
    const [carregandoNiveis, setCarregandoNiveis] = useState(false);

    const [periodo, setPeriodo] = useState<DateRange | undefined>({
        from: undefined,
        to: undefined,
    });
    const [modalQuestionarioAberto, setModalQuestionarioAberto] = useState(false);
    const [carregando, setCarregando] = useState(false);
    const [salvando, setSalvando] = useState(false);

    const [questoes, setQuestoes] = useState<Questao[]>([]);
    const [carregandoQuestoes, setCarregandoQuestoes] = useState(false);
    // Evita clicar em "Gerar questionário" antes de sabermos se a vaga já tem questões.
    const [questoesCarregadas, setQuestoesCarregadas] = useState(false);
    const [gerandoQuestoes, setGerandoQuestoes] = useState(false);
    const [salvandoQuestao, setSalvandoQuestao] = useState(false);
    // Guarda o ID devolvido pelo cadastro para que a vaga não seja criada de novo
    // caso o usuário gere as questões sem sair da tela.
    const [vagaCriadaId, setVagaCriadaId] = useState<number | null>(null);

    const vagaIdAtual = vagaId ?? vagaCriadaId;
    const possuiQuestoes = questoes.length > 0;

    const {
        setores,
        carregarSetores
    } = useSetorOcupacao();

    const {
        gestores,
        listarGestores
    } = useUsuario();

    const { usuario } = useAuth();

    useEffect(() => {
        if (usuario?.empresaId) {
            carregarSetores(Number(usuario.empresaId));
            listarGestores(Number(usuario.empresaId));
        }
    }, [usuario?.empresaId, carregarSetores, listarGestores]);

const setorSelecionado = setores.find(
        (setor) => String(setor.setorOcupacaoId) === setorOcupacaoId
    );

    const gestoresDoSetor = setorSelecionado?.gestores ?? [];
    const idsDoSetor = new Set(gestoresDoSetor.map((g) => Number(g.usuarioId)));

    // Mostra apenas os gestores vinculados ao setor selecionado
    // (e mantém algum gestor já salvo na vaga em modo de edição, caso exista)
    const gestoresDisponiveis = setorSelecionado
        ? [
              ...gestoresDoSetor,
              ...(gestorIds ?? [])
                  .map(Number)
                  .filter((id) => !idsDoSetor.has(id))
                  .map((id) => gestores.find((g) => Number(g.usuarioId) === id))
                  .filter((g): g is NonNullable<typeof g> => Boolean(g)),
          ]
        : [];

    const nivelSelecionado = niveisCompetencia.find(
        (nivel) => String(nivel.nivel) === nivelCompetencia
    );

    useEffect(() => {
        let cancelado = false;

        async function carregarCompetenciasDoSetor() {
            if (!setorSelecionado) {
                setCompetenciasDisponiveis([]);
                return;
            }

            try {
                setCarregandoCompetencias(true);
                const resultado = await habilidadeService.listarCompetenciasPorSetor(
                    setorSelecionado.nomeSetor,
                    300
                );

                if (!cancelado)
                    setCompetenciasDisponiveis(resultado.habilidades ?? []);
            } catch (error) {
                console.error('Erro ao carregar competências do setor', error);
                if (!cancelado) {
                    setCompetenciasDisponiveis([]);
                    toast.error('Não foi possível carregar as competências do setor.');
                }
            } finally {
                if (!cancelado)
                    setCarregandoCompetencias(false);
            }
        }

        carregarCompetenciasDoSetor();

        return () => {
            cancelado = true;
        };
    }, [setorSelecionado?.setorOcupacaoId, setorSelecionado?.nomeSetor]);

    useEffect(() => {
        setCompetenciaSelecionada(null);
        setNiveisCompetencia([]);
        setNivelCompetencia('');
    }, [setorOcupacaoId]);

   
    
    useEffect(() => {
        if (!modoEdicao || !vagaId)
            return;

        let cancelado = false;

        async function carregarVaga() {
            try {
                setCarregando(true);
                const vaga: VagaRecebida = await vagaService.buscarPorId(vagaId!);

                if (cancelado)
                    return;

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
                setGestorIds(vaga.gestoresIds ?? null);

                const competenciasDaVaga: CompetenciaSelecionada[] = (vaga.habilidades ?? [])
                    .filter((habilidade) => Boolean(habilidade?.codigo))
                    .map((habilidade) => ({
                        codigo: habilidade.codigo,
                        nome: habilidade.nome,
                        nivel: habilidade.nivelHabilidade,
                        niveis: [],
                    }));

                setCompetencias(competenciasDaVaga);

                const fechamento = vaga.dataFechamento ? new Date(vaga.dataFechamento) : null;
                const abertura = vaga.dataAbertura ? new Date(vaga.dataAbertura) : null;

                setDataFechamento(fechamento);
                setPeriodo({
                    from: abertura ?? undefined,
                    to: fechamento ?? undefined,
                });

                for (const competencia of competenciasDaVaga) {
                    if (cancelado)
                        break;

                    try {
                        const niveis = await habilidadeService.listarNiveisPorCodigo(competencia.codigo);

                        if (!cancelado && niveis.length > 0) {
                            setCompetencias((prev) =>
                                prev.map((item) =>
                                    item.codigo === competencia.codigo
                                        ? { ...item, niveis }
                                        : item
                                )
                            );
                        }
                    } catch {
                        // Competências sem mapeamento RBOSF (ex.: 'JAVASCRIPT')
                        // utilizam automaticamente os níveis padrão de 1 a 7.
                    }
                }
            } catch (error) {
                if (!cancelado) {
                    console.error('Erro ao carregar vaga', error);
                    toast.error('Não foi possível carregar a vaga para edição.');
                }
            } finally {
                if (!cancelado)
                    setCarregando(false);
            }
        }

        carregarVaga();

        return () => {
            cancelado = true;
        };
    }, [modoEdicao, vagaId]);


    useEffect(() => {
        if (!vagaIdAtual) {
            setQuestoes([]);
            setQuestoesCarregadas(true);
            return;
        }

        let cancelado = false;

        async function carregarQuestoes() {
            try {
                setCarregandoQuestoes(true);
                const lista = await questaoService.listarPorVaga(vagaIdAtual!);

                if (!cancelado)
                    setQuestoes(lista);
            } catch (error) {
                console.error('Erro ao carregar questões da vaga', error);

                if (!cancelado)
                    setQuestoes([]);
            } finally {
                if (!cancelado) {
                    setCarregandoQuestoes(false);
                    setQuestoesCarregadas(true);
                }
            }
        }

        carregarQuestoes();

        return () => {
            cancelado = true;
        };
    }, [vagaIdAtual]);

 async function selecionarCompetencia(competencia: CompetenciaRbosf) {
        setCompetenciaSelecionada(competencia);
        setNiveisCompetencia([]);
        setNivelCompetencia('');

        if (!competencia.codigo)
            return;

        try {
            setCarregandoNiveis(true);
            const niveis = await habilidadeService.listarNiveisPorCodigo(competencia.codigo);
            const listaFinal = niveis.length > 0
                ? niveis
                : [1, 2, 3, 4, 5, 6, 7].map((nivel) => ({ nivel }));

            setNiveisCompetencia(listaFinal);

            const sugestao = competencia.nivelHabilidade;
            const nivelPadrao =
                sugestao && listaFinal.some((nivel) => nivel.nivel === sugestao)
                    ? sugestao
                    : listaFinal[0]?.nivel;

            if (nivelPadrao)
                setNivelCompetencia(String(nivelPadrao));
        } catch {
            const fallback = [1, 2, 3, 4, 5, 6, 7].map((nivel) => ({ nivel }));
            setNiveisCompetencia(fallback);
            setNivelCompetencia(String(competencia.nivelHabilidade || 1));
        } finally {
            setCarregandoNiveis(false);
        }
    }

    async function buscarCompetenciasRemoto(termo: string): Promise<CompetenciaRbosf[]> {
        const pareceCodigo = /^[A-Za-z0-9]{3,8}$/.test(termo.trim());

        if (pareceCodigo) {
            try {
                const porCodigo = await habilidadeService.buscarPorCodigo(termo.trim());
                if (porCodigo.length > 0)
                    return porCodigo;
            } catch (error) {
                console.error('Erro ao buscar competência por código', error);
            }
        }

        try {
            return await habilidadeService.buscarPorTermo(termo.trim());
        } catch (error) {
            console.error('Erro ao buscar competência por termo', error);
            return [];
        }
    }

    function limparCompetenciaSelecionada() {
        setCompetenciaSelecionada(null);
        setNiveisCompetencia([]);
        setNivelCompetencia('');
    }

    function adicionarCompetencia() {
        if (!competenciaSelecionada || !competenciaSelecionada.codigo) {
            toast.error('Selecione uma competência.');
            return;
        }

        if (!nivelCompetencia) {
            toast.error('Selecione o nível da competência.');
            return;
        }

        setCompetencias(prev => {
            const restantes = prev.filter(c => c.codigo !== competenciaSelecionada.codigo);

            return [
                ...restantes,
                {
                    codigo: competenciaSelecionada.codigo,
                    nome: competenciaSelecionada.nome,
                    nivel: Number(nivelCompetencia),
                    niveis: niveisCompetencia.length > 0
                        ? niveisCompetencia
                        : [{ nivel: Number(nivelCompetencia) }],
                },
            ];
        });

        limparCompetenciaSelecionada();
    }

    function alterarNivelCompetencia(codigo: string, nivel: number) {
        setCompetencias(prev =>
            prev.map(competencia =>
                competencia.codigo === codigo
                    ? { ...competencia, nivel }
                    : competencia
            )
        );
    }

    function removerCompetencia(codigo: string) {
        setCompetencias(prev => prev.filter(competencia => competencia.codigo !== codigo));
    }

function selecionarSetor(valor: string) {
        setSetorOcupacaoId(valor);

        const setor = setores.find((item) => String(item.setorOcupacaoId) === valor);
        const responsaveis = setor?.gestores ?? [];

        setGestorIds(responsaveis.map((gestor) => Number(gestor.usuarioId)));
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
            gestoresIds: gestorIds || [],
            habilidades: competencias.map(competencia => ({
                codigo: competencia.codigo,
                nivel: competencia.nivel,
            })),
        };
    }

    async function salvarVaga(formulario: VagaFormulario): Promise<number> {
        if (vagaIdAtual) {
            await vagaService.atualizarVaga(formulario, vagaIdAtual);
            return vagaIdAtual;
        }

        const resposta = await vagaService.cadastrarVagas(formulario);
        setVagaCriadaId(resposta.vagaId);
        return resposta.vagaId;
    }

    async function handleSalvar() {
        if (salvando || gerandoQuestoes)
            return;

        const formulario = montarFormulario();
        if (!formulario)
            return;

        try {
            setSalvando(true);

            const editando = Boolean(vagaIdAtual);
            await salvarVaga(formulario);

            toast.success(editando ? 'Vaga atualizada com sucesso!' : 'Vaga cadastrada com sucesso!');
            router.push('/vagas');
        } catch (error) {
            toast.error(extrairMensagemErro(error, 'Não foi possível salvar a vaga.'));
        } finally {
            setSalvando(false);
        }
    }

    async function gerarMaisQuestoes(id: number) {
        setGerandoQuestoes(true);

        try {
            const novas = await questaoService.gerarMais(id);

            setQuestoes((prev) => {
                const ids = new Set(prev.map((questao) => questao.questaoId));
                return [...prev, ...novas.filter((questao) => !ids.has(questao.questaoId))];
            });

            toast.success(`${novas.length} nova(s) questão(ões) gerada(s).`);
        } catch (error) {
            toast.error(extrairMensagemErro(error, 'Não foi possível gerar mais questões.'));
        } finally {
            setGerandoQuestoes(false);
        }
    }

    /**
     * Botão principal do questionário:
     * - vaga já possui questões -> apenas gera mais 5 e mantém as existentes;
     * - vaga sem questões -> valida os campos obrigatórios, salva a vaga e gera o questionário.
     */
    async function handleGerarQuestoes() {
        if (gerandoQuestoes || salvando || carregandoQuestoes || !questoesCarregadas)
            return;

        //? Validação obrigatória: só gera com todos os campos necessários preenchidos.
        const formulario = montarFormulario();
        if (!formulario)
            return;

        if (vagaIdAtual && possuiQuestoes) {
            setModalQuestionarioAberto(true);
            await gerarMaisQuestoes(vagaIdAtual);
            return;
        }

        setSalvando(true);
        setGerandoQuestoes(true);
        setModalQuestionarioAberto(true);

        try {
            const id = await salvarVaga(formulario);
            const geradas = await questaoService.gerar(id);

            setQuestoes(geradas);
            toast.success(`Vaga salva e ${geradas.length} questão(ões) gerada(s).`);
        } catch (error) {
            toast.error(extrairMensagemErro(error, 'Não foi possível salvar a vaga e gerar as questões.'));
        } finally {
            setSalvando(false);
            setGerandoQuestoes(false);
        }
    }

    /**
     * Mesma ação do botão "Gerar mais questões" do formulário, usada de dentro
     * do modal (o botão do formulário fica atrás do modal aberto).
     */
    async function handleGerarMaisDoModal() {
        if (gerandoQuestoes || salvando || carregandoQuestoes || !questoesCarregadas)
            return;

        if (!vagaIdAtual || !possuiQuestoes)
            return;

        const formulario = montarFormulario();
        if (!formulario)
            return;

        await gerarMaisQuestoes(vagaIdAtual);
    }

    async function handleSalvarQuestao(texto: string): Promise<boolean> {
        if (!vagaIdAtual) {
            toast.error('Salve a vaga antes de adicionar questões.');
            return false;
        }

        try {
            setSalvandoQuestao(true);

            const nova = await questaoService.adicionar(vagaIdAtual, {
                textoQuestao: texto,
                classificacaoQuestao: 'comportamental',
                tipoQuestao: 'dissertativa',
                alternativas: [],
            });

            setQuestoes((prev) => [...prev, nova]);
            toast.success('Questão adicionada com sucesso!');
            return true;
        } catch (error) {
            toast.error(extrairMensagemErro(error, 'Não foi possível salvar a questão.'));
            return false;
        } finally {
            setSalvandoQuestao(false);
        }
    }

    function handleAprovarQuestionario() {
        setModalQuestionarioAberto(false);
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
                    <h1 className='titulo'>{vagaIdAtual ? 'Editar vaga' : 'Adicionar nova vaga'}</h1>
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
                            <label className='label'>Experiência</label>
                            <SelectRoot
                                value={tempoExperiencia}
                                onValueChange={(value) => setTempoExperiencia(value || '')}
                                items={experienciaOpcoes.map((opcao) => ({ value: String(opcao.valor), label: opcao.label }))}
                            >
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
                            <label className='label'>Prioridade</label>
                            <SelectRoot
                                value={nivelPrioridade}
                                onValueChange={(value) => setNivelPrioridade(value || '')}
                                items={nivelPrioridadeEnum.map(([valor, label]) => ({ value: valor.toLowerCase(), label }))}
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
                            <label className='label'>Local / Endereço</label>
                            <LocalidadeCombobox
                                valor={localEndereco}
                                onSelecionar={(cidade) => setLocalEndereco(`${cidade.nome} - ${cidade.uf}`)}
                                onLimpar={() => setLocalEndereco('')}
                                placeholder='Digite o nome da cidade...'
                            />
                        </div>
                        <div className='flex flex-col'>
                            <label className='label'>Modelo de trabalho</label>
                            <SelectRoot
                                value={modeloTrabalho}
                                onValueChange={(value) => setModeloTrabalho(value || '')}
                                items={modeloTrabalhoEnum.map(([valor, label]) => ({ value: valor.toLowerCase(), label }))}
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
                                items={tipoVagaEnum.map(([valor, label]) => ({ value: valor, label }))}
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
                                onValueChange={(value) => selecionarSetor(value || '')}
                                items={setores.map((setor) => ({ value: String(setor.setorOcupacaoId), label: setor.nomeSetor }))}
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
                                multiple
                                disabled={!setorOcupacaoId || gestoresDisponiveis.length === 0}
                                items={gestoresDisponiveis.map((g) => ({ value: Number(g.usuarioId), label: g.nome }))}
                                value={gestorIds?.map(Number) || []}
                                onValueChange={(value) => setGestorIds(value || [])}
                            >
                                <SelectTrigger className="h-10 w-full">
                                    <SelectValue
                                        placeholder={
                                            !setorOcupacaoId
                                                ? "Selecione um setor primeiro..."
                                                : gestoresDisponiveis.length === 0
                                                    ? "Nenhum gestor vinculado a este setor"
                                                    : "Selecione o responsável setor..."
                                        }
                                    />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {gestoresDisponiveis.map((gestor) => (
                                                <SelectItem key={gestor.usuarioId} value={Number(gestor.usuarioId)}>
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
                            <CompetenciaCombobox
                                opcoes={competenciasDisponiveis}
                                valor={competenciaSelecionada}
                                onSelecionar={selecionarCompetencia}
                                onLimpar={limparCompetenciaSelecionada}
                                onBuscarRemoto={buscarCompetenciasRemoto}
                                carregando={carregandoCompetencias}
                                desabilitado={!setorOcupacaoId || carregandoCompetencias}
                                placeholder={setorOcupacaoId
                                    ? 'Digite o nome ou o código da competência...'
                                    : 'Selecione um setor primeiro...'}
                            />

                            <NivelComDescricao
                                nivel={Number(nivelCompetencia)}
                                nomeNivel={nivelSelecionado?.nomeNivel}
                                descricao={nivelSelecionado?.descricaoNivel}
                                className='relative flex w-full'
                            >
                            <SelectRoot
                                value={nivelCompetencia}
                                onValueChange={(value) => setNivelCompetencia(value || '')}
                                disabled={!competenciaSelecionada || carregandoNiveis}
                                items={niveisCompetencia.map((nivel) => ({
                                    value: String(nivel.nivel),
                                    label: nivel.nomeNivel
                                        ? `${nivel.nivel} - ${nivel.nomeNivel}`
                                        : String(nivel.nivel),
                                }))}
                            >
                                <SelectTrigger className='h-10 w-full'>
                                    <SelectValue placeholder={
                                        !competenciaSelecionada
                                            ? 'Selecione a competência primeiro...'
                                            : carregandoNiveis
                                                ? 'Carregando níveis...'
                                                : 'Selecione o nível da competência...'
                                    } />
                                </SelectTrigger>

                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup>
                                            {niveisCompetencia.map((nivel) => (
                                                <SelectItem key={nivel.nivel} value={String(nivel.nivel)}>
                                                    {nivel.nomeNivel
                                                        ? `${nivel.nivel} - ${nivel.nomeNivel}`
                                                        : String(nivel.nivel)}
                                                </SelectItem>
                                            ))}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                            </NivelComDescricao>

                            <button
                                type='button'
                                className='botaoEscuro disabled:opacity-50 disabled:cursor-not-allowed'
                                onClick={adicionarCompetencia}
                                disabled={!competenciaSelecionada || !nivelCompetencia || carregandoNiveis}
                            >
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

                            {competencias.map((competencia) => {
                                const nivelAtual = competencia.niveis.find(
                                    (nivel) => nivel.nivel === competencia.nivel
                                );
                                const niveisDisponiveis: NivelRbosf[] = competencia.niveis.length > 0
                                    ? competencia.niveis
                                    : [1, 2, 3, 4, 5, 6, 7].map((nivel) => ({ nivel }));

                                return (
                                <span key={competencia.codigo} className='tagCompetencia'>
                                    {competencia.nome}
                                    <NivelComDescricao
                                        nivel={competencia.nivel}
                                        nomeNivel={nivelAtual?.nomeNivel}
                                        descricao={nivelAtual?.descricaoNivel}
                                    >
                                    <SelectRoot
                                        value={String(competencia.nivel)}
                                        onValueChange={(value) => alterarNivelCompetencia(competencia.codigo, Number(value))}
                                        items={niveisDisponiveis.map((nivel) => ({
                                            value: String(nivel.nivel),
                                            label: String(nivel.nivel),
                                        }))}
                                    >
                                        <SelectTrigger className='h-7 w-14 px-2 py-0 border border-blue-950 bg-blue-100 text-blue-950 font-bold rounded-md cursor-pointer'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectPortal>
                                            <SelectPositioner>
                                                <SelectPopup>
                                                    {niveisDisponiveis.map((nivel) => (
                                                        <SelectItem key={nivel.nivel} value={String(nivel.nivel)}>
                                                            {nivel.nomeNivel
                                                                ? `${nivel.nivel} - ${nivel.nomeNivel}`
                                                                : String(nivel.nivel)}
                                                        </SelectItem>
                                                    ))}
                                                </SelectPopup>
                                            </SelectPositioner>
                                        </SelectPortal>
                                    </SelectRoot>
                                    </NivelComDescricao>
                                    <button type='button' onClick={() => removerCompetencia(competencia.codigo)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-x preview-icon cursor-pointer"><circle cx="12" cy="12" r="10" /><path d="m15 9-6 6" /><path d="m9 9 6 6" /></svg>
                                    </button>
                                </span>
                                );
                            })}
                        </div>
                    </div>

                </div>
            </section>

            <div className='flex justify-end my-6 mb-15 mr-38'>
                <button
                    type='button'
                    className='botaoClaro mx-8'
                    onClick={handleSalvar}
                    disabled={salvando || carregando || gerandoQuestoes}
                >
                    {salvando ? 'Salvando...' : (vagaIdAtual ? 'Salvar alterações' : 'Salvar vaga')}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-save-pen preview-icon"><path d="M13.33 13H8a1 1 0 00-1 1v7" /><path d="M14.363 17.634a2 2 0 00-.506.854l-.837 2.87a.5.5 0 00.62.62l2.87-.837a2 2 0 00.854-.506l4.013-4.009a1 1 0 10-3.004-3.004z" /><path d="M7 3v4a1 1 0 001 1h7" /><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h10.2a2 2 0 011.4.6l3.8 3.8a2 2 0 01.6 1.4v.3" /></svg>
                </button>

                <button
                    type='button'
                    className='botaoEscuro cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'
                    onClick={handleGerarQuestoes}
                    disabled={salvando || carregando || gerandoQuestoes || carregandoQuestoes || !questoesCarregadas}
                >
                    {!questoesCarregadas
                        ? 'Carregando questões...'
                        : gerandoQuestoes
                            ? 'Gerando questões...'
                            : possuiQuestoes
                                ? 'Gerar mais questões'
                                : 'Gerar questionário'}
                </button>
            </div>

            <ModalQuestionario
                aberto={modalQuestionarioAberto}
                onClose={() => setModalQuestionarioAberto(false)}
                questoes={questoes}
                carregando={gerandoQuestoes || carregandoQuestoes}
                salvandoQuestao={salvandoQuestao}
                onSalvarQuestao={handleSalvarQuestao}
                onGerarMais={handleGerarMaisDoModal}
                onAprovar={handleAprovarQuestionario}
            />
        </main>
    );
}
