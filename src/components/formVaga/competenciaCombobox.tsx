"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CompetenciaRbosf } from "@/service/habilidadeService";

interface CompetenciaComboboxProps {
    opcoes: CompetenciaRbosf[];
    valor: CompetenciaRbosf | null;
    onSelecionar: (competencia: CompetenciaRbosf) => void;
    onLimpar: () => void;
    onBuscarRemoto?: (termo: string) => Promise<CompetenciaRbosf[]>;
    carregando?: boolean;
    desabilitado?: boolean;
    placeholder?: string;
}

const LIMITE_EXIBICAO = 40;

function normalizar(texto: string) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

export default function CompetenciaCombobox({
    opcoes,
    valor,
    onSelecionar,
    onLimpar,
    onBuscarRemoto,
    carregando = false,
    desabilitado = false,
    placeholder = "Digite o nome ou o código da competência...",
}: CompetenciaComboboxProps) {
    const [query, setQuery] = useState(valor?.nome ?? "");
    const [aberto, setAberto] = useState(false);
    const [buscandoRemoto, setBuscandoRemoto] = useState(false);
    const [remotos, setRemotos] = useState<CompetenciaRbosf[]>([]);
    const containerRef = useRef<HTMLDivElement>(null);
    const requisicaoRef = useRef(0);

    useEffect(() => {
        setQuery(valor?.nome ?? "");
        setRemotos([]);
    }, [valor?.codigo, valor?.nome]);

    useEffect(() => {
        function aoClicarFora(evento: PointerEvent) {
            if (!containerRef.current?.contains(evento.target as Node))
                setAberto(false);
        }

        document.addEventListener("pointerdown", aoClicarFora);
        return () => document.removeEventListener("pointerdown", aoClicarFora);
    }, []);

    const termo = query.trim();

    const locais = useMemo(() => {
        if (!termo)
            return opcoes.slice(0, LIMITE_EXIBICAO);

        const alvo = normalizar(termo);

        return opcoes
            .filter(opcao =>
                normalizar(opcao.nome).includes(alvo) ||
                normalizar(opcao.codigo ?? "").includes(alvo)
            )
            .slice(0, LIMITE_EXIBICAO);
    }, [opcoes, termo]);

    useEffect(() => {
        const parecDigitar = aberto && termo.length >= 3 && termo !== (valor?.nome ?? "");

        if (!parecDigitar || !onBuscarRemoto) {
            setRemotos([]);
            return;
        }

        const idRequisicao = ++requisicaoRef.current;
        const timer = setTimeout(async () => {
            try {
                setBuscandoRemoto(true);
                const encontrados = await onBuscarRemoto(termo);
                if (idRequisicao === requisicaoRef.current)
                    setRemotos(encontrados);
            } catch {
                if (idRequisicao === requisicaoRef.current)
                    setRemotos([]);
            } finally {
                if (idRequisicao === requisicaoRef.current)
                    setBuscandoRemoto(false);
            }
        }, 350);

        return () => clearTimeout(timer);
    }, [aberto, termo, valor?.nome, onBuscarRemoto]);

    const resultados = useMemo(() => {
        const vistos = new Set<string>();
        const combinados: CompetenciaRbosf[] = [];

        for (const item of [...locais, ...remotos]) {
            const chave = (item.codigo ?? String(item.habilidadeId)).toUpperCase();
            if (vistos.has(chave))
                continue;

            vistos.add(chave);
            combinados.push(item);
        }

        return combinados.slice(0, LIMITE_EXIBICAO);
    }, [locais, remotos]);

    function selecionar(competencia: CompetenciaRbosf) {
        onSelecionar(competencia);
        setQuery(competencia.nome);
        setAberto(false);
        setRemotos([]);
    }

    function alterarTexto(texto: string) {
        setQuery(texto);
        setAberto(true);

        if (valor && normalizar(texto) !== normalizar(valor.nome))
            onLimpar();
    }

    const exibindo = carregando || buscandoRemoto;

    return (
        <div ref={containerRef} className='relative w-full'>
            <div className='relative'>
                <input
                    type='text'
                    className='input w-full pr-10'
                    value={query}
                    placeholder={placeholder}
                    disabled={desabilitado}
                    onChange={(evento) => alterarTexto(evento.target.value)}
                    onFocus={() => setAberto(true)}
                    autoComplete='off'
                    role='combobox'
                    aria-expanded={aberto}
                    aria-autocomplete='list'
                />
                <span className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-blue-950'>
                    {exibindo ? (
                        <Loader2 className='h-4 w-4 animate-spin' />
                    ) : termo && !valor ? (
                        <Search className='h-4 w-4' />
                    ) : (
                        <ChevronDown className='h-4 w-4' />
                    )}
                </span>
            </div>

            {aberto && (
                <div
                    role='listbox'
                    className='absolute top-full z-50 mt-1 max-h-72 w-full overflow-y-auto rounded-lg border-2 border-blue-950 bg-white p-1.5 shadow-lg'
                >
                    {resultados.length === 0 && (
                        <p className='px-3 py-2 text-sm font-(family-name:--font-jost) text-blue-950/60'>
                            {exibindo ? "Buscando competências..." : "Nenhuma competência encontrada."}
                        </p>
                    )}

                    {resultados.map((competencia) => {
                        const selecionada = competencia.codigo === valor?.codigo;

                        return (
                            <button
                                key={`${competencia.codigo}-${competencia.habilidadeId}`}
                                type='button'
                                role='option'
                                aria-selected={selecionada}
                                onMouseDown={(evento) => evento.preventDefault()}
                                onClick={() => selecionar(competencia)}
                                className={cn(
                                    'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm font-(family-name:--font-jost) text-blue-950 transition-colors hover:bg-blue-50',
                                    selecionada && 'bg-blue-950 text-white hover:bg-blue-900'
                                )}
                            >
                                <span className='flex flex-col leading-tight'>
                                    <span>{competencia.nome}</span>
                                    {competencia.nivelHabilidade && (
                                        <span className={cn(
                                            'text-xs',
                                            selecionada ? 'text-white/70' : 'text-blue-950/60'
                                        )}>
                                            Nível sugerido: {competencia.nivelHabilidade}
                                        </span>
                                    )}
                                </span>

                                {competencia.codigo && (
                                    <span className={cn(
                                        'shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-wide',
                                        selecionada ? 'bg-white/15 text-white' : 'bg-blue-100 text-blue-950'
                                    )}>
                                        {competencia.codigo}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
