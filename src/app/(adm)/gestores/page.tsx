'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import GhostFibers from '@/components/reactbits/GhostFibers';
import Reveal from '@/components/Reveal';
import {
    SelectRoot,
    SelectTrigger,
    SelectValue,
    SelectPortal,
    SelectPositioner,
    SelectPopup,
    SelectItem,
} from '@/components/select/select';
import { useEmpresa } from '@/hooks/useEmpresaService';
import { useSetorOcupacao } from '@/hooks/useSetorOcupacaoService';
import { useUsuario } from '@/hooks/useUsuarioService';
import { api } from '@/service/api';
import { AreaRecebida } from '@/@types/areaOcupacao';
import '../../cadastro/cadastro.css';

function formatarCargo(tipoUsuario: string) {
    const norm = tipoUsuario.trim().toLowerCase().replace(/[\s_-]/g, '');
    if (norm === 'gestor') return 'Gestor';
    if (norm === 'analistarh') return 'Analista RH';
    return tipoUsuario;
}

export default function CadastroSetorPage() {
    const router = useRouter();

    const [nomeSetor, setNomeSetor] = useState('');
    const [empresaId, setEmpresaId] = useState<number>(0);
    const [areaId, setAreaId] = useState<number>(0);
    const [areas, setAreas] = useState<AreaRecebida[]>([]);
    const [carregandoAreas, setCarregandoAreas] = useState(false);

    // Estado do select pesquisável de gestores e analistas
    const [gestoresIds, setGestoresIds] = useState<number[]>([]);
    const [buscaUsuario, setBuscaUsuario] = useState('');

    const { empresas, listarEmpresas, carregando: carregandoEmpresas } = useEmpresa();
    const {
        gestores,
        listarFuncionarios,
        loading: carregandoUsuarios,
    } = useUsuario();
    const {
        cadastrarSetor,
        carregando: salvandoSetor,
        erro,
        mensagemSucesso,
        limparMensagens,
    } = useSetorOcupacao();

    // Carrega empresas e áreas ao abrir a tela
    useEffect(() => {
        listarEmpresas();

        async function carregarAreas() {
            try {
                setCarregandoAreas(true);
                const { data } = await api.get<AreaRecebida[]>('AreaOcupacao');
                setAreas(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error('Erro ao carregar áreas de ocupação:', error);
                setAreas([]);
            } finally {
                setCarregandoAreas(false);
            }
        }

        carregarAreas();
    }, []);

    // Sempre que mudar a empresa selecionada, recarrega os gestores/analistas dela
    useEffect(() => {
        setGestoresIds([]);
        setBuscaUsuario('');

        if (empresaId > 0) {
            listarFuncionarios(empresaId);
        }
    }, [empresaId, listarFuncionarios]);

    const usuariosFiltrados = useMemo(() => {
        const termo = buscaUsuario.trim().toLowerCase();
        if (!termo) return gestores;

        return gestores.filter(
            (u) =>
                u.nome.toLowerCase().includes(termo) ||
                u.email.toLowerCase().includes(termo) ||
                formatarCargo(u.tipoUsuario).toLowerCase().includes(termo)
        );
    }, [gestores, buscaUsuario]);

    const usuariosSelecionados = useMemo(
        () => gestores.filter((u) => gestoresIds.includes(u.usuarioId)),
        [gestores, gestoresIds]
    );

    const areaSelecionada = areas.find(
        (a: any) => (a.areaOcupacaoId ?? a.areaId) === areaId
    ) as any;

    const labelEmpresa = carregandoEmpresas
        ? 'Carregando empresas...'
        : (empresas.find((e) => e.empresaId === empresaId)?.nome ??
          'Selecione uma empresa');

    const labelArea = carregandoAreas
        ? 'Carregando áreas...'
        : (areaSelecionada?.nome ?? areaSelecionada?.nomeArea ?? 'Selecione uma área');

    const labelGestores =
        empresaId === 0
            ? 'Selecione uma empresa primeiro'
            : carregandoUsuarios
              ? 'Carregando gestores e analistas...'
              : usuariosSelecionados.length === 0
                ? 'Selecione gestores ou analistas'
                : usuariosSelecionados.length === 1
                  ? usuariosSelecionados[0].nome
                  : `${usuariosSelecionados.length} selecionados`;

    function removerUsuario(usuarioId: number) {
        setGestoresIds((anteriores) => anteriores.filter((id) => id !== usuarioId));
        if (erro || mensagemSucesso) limparMensagens();
    }

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const resultado = await cadastrarSetor({
            nomeSetor,
            areaId,
            empresaId,
            gestoresIds,
        });

        if (resultado) {
            setNomeSetor('');
            setAreaId(0);
            setGestoresIds([]);
            setBuscaUsuario('');
        }
    }

    const classeCampoAzul =
        'input border-blue-950! text-blue-950! focus:border-blue-950! focus-visible:border-blue-950! outline-blue-950!';

    return (
        <main className='cadastroPage'>
            <div className='fixed inset-0 -z-10'>
                <GhostFibers
                    glowColor="#c4d0e7"
                    layers={3}
                    twist={0.65}
                    threads={160}
                    fiberStyle="dots"
                    depthOfField={0.75}
                    hoverEffect="focus"
                    intro={true}
                    mouseInteraction={true}
                    lineColor="#0952d5"
                    secondaryColor="#c4d0e7"
                    waves={0}
                    volume={1.5}
                    spread={1.3}
                    scale={1}
                    rotation={19}
                    perspective={0}
                    density={2}
                    thickness={1.1}
                    foldGlow={3}
                    speed={0}
                    flow={-0.15}
                    rollSpeed={-0.61}
                    focusDepth={-0.15}
                    particles={0.2}
                    sparkle={0.8}
                    glow={0.75}
                    brightness={0.95}
                    vignette={0}
                    grain={0}
                    mouseStrength={2}
                    lightMode
                />
            </div>

            <section className='containerForm'>
                <Reveal delay={0} className='w-full flex flex-col items-center gap-3 lg:gap-4'>
                    <h1 className='titulo text-center place-self-center w-full'>
                        Cadastro de Setor
                    </h1>

                    <form className='formularioCadastro' onSubmit={handleSubmit}>
                        {/* Nome do Setor */}
                        <div className='campoFormulario'>
                            <label className='label' htmlFor='nomeSetor'>
                                Nome do Setor:
                            </label>
                            <input
                                className={classeCampoAzul}
                                type='text'
                                id='nomeSetor'
                                name='nomeSetor'
                                value={nomeSetor}
                                onChange={(e) => {
                                    setNomeSetor(e.target.value);
                                    if (erro || mensagemSucesso) limparMensagens();
                                }}
                                placeholder='Ex.: Engenharia de Dados'
                                disabled={salvandoSetor}
                                required
                            />
                        </div>

                        {/* Select personalizado de Empresa */}
                        <div className='campoFormulario'>
                            <label className='label'>Empresa:</label>
                            <SelectRoot
                                value={empresaId > 0 ? String(empresaId) : ''}
                                onValueChange={(val) => {
                                    setEmpresaId(val ? Number(val) : 0);
                                    if (erro || mensagemSucesso) limparMensagens();
                                }}
                                disabled={carregandoEmpresas || salvandoSetor}
                            >
                                <SelectTrigger
                                    className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
                                >
                                    <SelectValue
                                        placeholder='Selecione uma empresa'
                                        className='text-blue-950! truncate'
                                    >
                                        {labelEmpresa}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup className='max-h-60 overflow-y-auto'>
                                            {empresas.length === 0 ? (
                                                <p className='px-3 py-2 text-sm text-blue-950/60 font-(family-name:--font-jost)'>
                                                    Nenhuma empresa encontrada.
                                                </p>
                                            ) : (
                                                empresas.map((empresa) => (
                                                    <SelectItem
                                                        key={empresa.empresaId}
                                                        value={String(empresa.empresaId)}
                                                    >
                                                        {empresa.nome}
                                                    </SelectItem>
                                                ))
                                            )}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        {/* Select personalizado de Área de Ocupação */}
                        <div className='campoFormulario'>
                            <label className='label'>Área de Ocupação:</label>
                            <SelectRoot
                                value={areaId > 0 ? String(areaId) : ''}
                                onValueChange={(val) => {
                                    setAreaId(val ? Number(val) : 0);
                                    if (erro || mensagemSucesso) limparMensagens();
                                }}
                                disabled={carregandoAreas || salvandoSetor}
                            >
                                <SelectTrigger
                                    className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
                                >
                                    <SelectValue
                                        placeholder='Selecione uma área'
                                        className='text-blue-950! truncate'
                                    >
                                        {labelArea}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup className='max-h-60 overflow-y-auto'>
                                            {areas.length === 0 ? (
                                                <p className='px-3 py-2 text-sm text-blue-950/60 font-(family-name:--font-jost)'>
                                                    Nenhuma área encontrada.
                                                </p>
                                            ) : (
                                                areas.map((area: any) => {
                                                    const id = area.areaOcupacaoId ?? area.areaId;
                                                    const nome = area.nome ?? area.nomeArea;
                                                    return (
                                                        <SelectItem key={id} value={String(id)}>
                                                            {nome}
                                                        </SelectItem>
                                                    );
                                                })
                                            )}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>
                        </div>

                        {/* Select personalizado múltiplo e pesquisável de Gestores e Analistas */}
                        <div className='campoFormulario'>
                            <label className='label'>Gestores e Analistas:</label>
                            <SelectRoot<string, true>
                                multiple
                                value={gestoresIds.map(String)}
                                onValueChange={(vals) => {
                                    setGestoresIds((vals ?? []).map(Number));
                                    if (erro || mensagemSucesso) limparMensagens();
                                }}
                                onOpenChange={(open) => {
                                    if (!open) setBuscaUsuario('');
                                }}
                                disabled={empresaId === 0 || carregandoUsuarios || salvandoSetor}
                            >
                                <SelectTrigger
                                    className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
                                >
                                    <SelectValue
                                        placeholder='Selecione gestores ou analistas'
                                        className='text-blue-950! truncate'
                                    >
                                        {labelGestores}
                                    </SelectValue>
                                </SelectTrigger>
                                <SelectPortal>
                                    <SelectPositioner>
                                        <SelectPopup className='max-h-64 overflow-y-auto'>
                                            {/* Campo de pesquisa dentro do popup */}
                                            <div
                                                className='sticky top-0 z-10 bg-white pb-1.5 mb-1 border-b border-blue-950/15'
                                                onClick={(e) => e.stopPropagation()}
                                                onPointerMove={(e) => e.stopPropagation()}
                                            >
                                                <div className='relative flex items-center'>
                                                    <Search className='w-4 h-4 text-blue-950/60 absolute left-2.5 pointer-events-none' />
                                                    <input
                                                        type='text'
                                                        value={buscaUsuario}
                                                        onChange={(e) => setBuscaUsuario(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key !== 'Escape') e.stopPropagation();
                                                        }}
                                                        placeholder='Pesquisar por nome, e-mail ou cargo...'
                                                        className='w-full rounded-md border border-blue-950/30 bg-blue-50/40 py-1.5 pl-8 pr-3 text-sm font-(family-name:--font-jost) text-blue-950 placeholder:text-blue-950/50 outline-none focus:border-blue-950'
                                                        autoComplete='off'
                                                    />
                                                </div>
                                            </div>

                                            {usuariosFiltrados.length === 0 ? (
                                                <p className='px-3 py-2 text-sm text-blue-950/60 font-(family-name:--font-jost)'>
                                                    Nenhum gestor ou analista encontrado para esta empresa.
                                                </p>
                                            ) : (
                                                usuariosFiltrados.map((usuario) => (
                                                    <SelectItem
                                                        key={usuario.usuarioId}
                                                        value={String(usuario.usuarioId)}
                                                    >
                                                        <span className='flex flex-col gap-0.5'>
                                                            <span className='font-medium leading-tight'>
                                                                {usuario.nome}
                                                            </span>
                                                            <span className='text-xs text-current opacity-70 leading-tight'>
                                                                {usuario.email} • {formatarCargo(usuario.tipoUsuario)}
                                                            </span>
                                                        </span>
                                                    </SelectItem>
                                                ))
                                            )}
                                        </SelectPopup>
                                    </SelectPositioner>
                                </SelectPortal>
                            </SelectRoot>

                            {/* Chips dos usuários selecionados */}
                            {usuariosSelecionados.length > 0 && (
                                <div className='flex flex-wrap gap-2 mt-2'>
                                    {usuariosSelecionados.map((usuario) => (
                                        <span
                                            key={usuario.usuarioId}
                                            className='inline-flex items-center gap-1.5 rounded-md border border-blue-950 bg-blue-100 px-2.5 py-1 text-xs font-semibold text-blue-950 font-(family-name:--font-jost)'
                                        >
                                            {usuario.nome}
                                            <span className='text-[11px] font-normal text-blue-950/75'>
                                                ({formatarCargo(usuario.tipoUsuario)})
                                            </span>
                                            <button
                                                type='button'
                                                onClick={() => removerUsuario(usuario.usuarioId)}
                                                className='hover:text-red-700 cursor-pointer'
                                                aria-label={`Remover ${usuario.nome}`}
                                            >
                                                <X className='w-3.5 h-3.5' />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {erro && (
                            <p className='text-center text-sm font-semibold text-red-700 font-(family-name:--font-jost)'>
                                {erro}
                            </p>
                        )}

                        {mensagemSucesso && (
                            <p className='text-center text-sm font-semibold text-green-700 font-(family-name:--font-jost)'>
                                {mensagemSucesso}
                            </p>
                        )}

                        <div className='acoesFormulario'>
                            <button
                                className='botaoEscuro disabled:opacity-60 disabled:cursor-not-allowed'
                                type='submit'
                                disabled={salvandoSetor}
                            >
                                {salvandoSetor ? 'Cadastrando...' : 'Cadastrar Setor'}
                            </button>

                            <button
                                type='button'
                                onClick={() => router.back()}
                                className='text-center font-(family-name:--font-jost) text-blue-950 my-4 font-semibold underline cursor-pointer bg-transparent border-0'
                            >
                                Voltar
                            </button>
                        </div>
                    </form>
                </Reveal>
            </section>

            <aside className='containerBemVindo'>
                <Reveal direction='left' delay={150}>
                    <div className='cardBemVindo'>
                        <h1 className='tituloBemVindo'>Cadastre um novo setor</h1>
                        <h2 className='subtituloBemVindo'>
                            Vincule o setor à empresa, à área de atuação e aos gestores e analistas responsáveis
                        </h2>
                    </div>
                </Reveal>
            </aside>
        </main>
    );
}