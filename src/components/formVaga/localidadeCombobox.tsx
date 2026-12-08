"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { localidadeService, type CidadeLocalidade } from "@/service/localidadeService";

interface LocalidadeComboboxProps {
    /** Valor atual do endereço local, ex.: "São Paulo - SP". */
    valor: string;
    onSelecionar: (cidade: CidadeLocalidade) => void;
    onLimpar: () => void;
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

export default function LocalidadeCombobox({
    valor,
    onSelecionar,
    onLimpar,
    desabilitado = false,
    placeholder = "Digite o nome da cidade...",
}: LocalidadeComboboxProps) {
    const [query, setQuery] = useState(valor);
    const [aberto, setAberto] = useState(false);
    const [cidades, setCidades] = useState<CidadeLocalidade[]>([]);
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const carregadaRef = useRef(false);
    const carregandoRef = useRef(false);

    // Sincroniza o texto com o valor externo apenas com o dropdown fechado.
    // (Enquanto o usuário digita, "valor" pode virar "" via onLimpar e não deve apagar o texto.)
    useEffect(() => {
        if (!aberto)
            setQuery(valor);
    }, [valor, aberto]);

    useEffect(() => {
        function aoClicarFora(evento: PointerEvent) {
            if (!containerRef.current?.contains(evento.target as Node))
                setAberto(false);
        }

        document.addEventListener("pointerdown", aoClicarFora);
        return () => document.removeEventListener("pointerdown", aoClicarFora);
    }, []);

    async function carregarCidades() {
        if (carregadaRef.current || carregandoRef.current)
            return;

        try {
            carregandoRef.current = true;
            setCarregando(true);

            const lista = await localidadeService.listarCidades();

            setCidades(lista);
            setErro(false);
            carregadaRef.current = true;
        } catch {
            setErro(true);
        } finally {
            carregandoRef.current = false;
            setCarregando(false);
        }
    }

    function abrir() {
        if (desabilitado)
            return;

        setAberto(true);
        carregarCidades();
    }

    const termo = query.trim();
    // Quando o texto é exatamente o valor já selecionado, mostra as opções iniciais.
    const termoBusca = normalizar(termo) === normalizar(valor) ? "" : termo;

    const resultados = useMemo(() => {
        if (!termoBusca)
            return cidades.slice(0, LIMITE_EXIBICAO);

        const alvo = normalizar(termoBusca);

        return cidades
            .filter(cidade =>
                normalizar(cidade.nome).includes(alvo) ||
                normalizar(cidade.uf).includes(alvo) ||
                normalizar(cidade.estado).includes(alvo)
            )
            .slice(0, LIMITE_EXIBICAO);
    }, [cidades, termoBusca]);

    function selecionar(cidade: CidadeLocalidade) {
        const rotulo = `${cidade.nome} - ${cidade.uf}`;

        onSelecionar(cidade);
        setQuery(rotulo);
        setAberto(false);
    }

    function alterarTexto(texto: string) {
        setQuery(texto);
        setAberto(true);
        carregarCidades();

        if (valor && normalizar(texto) !== normalizar(valor))
            onLimpar();
    }

    const exibindo = carregando;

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
                    onFocus={abrir}
                    autoComplete='off'
                    role='combobox'
                    aria-expanded={aberto}
                    aria-autocomplete='list'
                />
                <span className='pointer-events-none absolute inset-y-0 right-3 flex items-center text-blue-950'>
                    {exibindo ? (
                        <Loader2 className='h-4 w-4 animate-spin' />
                    ) : termoBusca ? (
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
                            {exibindo
                                ? "Carregando cidades..."
                                : erro
                                    ? "Não foi possível carregar as cidades."
                                    : "Nenhuma cidade encontrada."}
                        </p>
                    )}

                    {resultados.map((cidade) => {
                        const selecionada = `${cidade.nome} - ${cidade.uf}` === valor;

                        return (
                            <button
                                key={cidade.id}
                                type='button'
                                role='option'
                                aria-selected={selecionada}
                                onMouseDown={(evento) => evento.preventDefault()}
                                onClick={() => selecionar(cidade)}
                                className={cn(
                                    'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm font-(family-name:--font-jost) text-blue-950 transition-colors hover:bg-blue-50',
                                    selecionada && 'bg-blue-950 text-white hover:bg-blue-900'
                                )}
                            >
                                <span className='flex flex-col leading-tight'>
                                    <span>{cidade.nome}</span>
                                    <span className={cn(
                                        'text-xs',
                                        selecionada ? 'text-white/70' : 'text-blue-950/60'
                                    )}>
                                        {cidade.estado}
                                    </span>
                                </span>

                                <span className={cn(
                                    'shrink-0 rounded px-1.5 py-0.5 text-[11px] font-semibold tracking-wide',
                                    selecionada ? 'bg-white/15 text-white' : 'bg-blue-100 text-blue-950'
                                )}>
                                    {cidade.uf}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
