"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

interface NivelComDescricaoProps {
    nivel: number;
    nomeNivel?: string;
    descricao?: string;
    className?: string;
    children: ReactNode;
}

const TEMPO_LONGO = 2000;

type OrigemTimer = "hover" | "press";

export default function NivelComDescricao({
    nivel,
    nomeNivel,
    descricao,
    className,
    children,
}: NivelComDescricaoProps) {
    const [visivel, setVisivel] = useState(false);
    const containerRef = useRef<HTMLSpanElement>(null);
    const tooltipRef = useRef<HTMLSpanElement>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const suprimirCliqueRef = useRef(false);

    function cancelarTimer() {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }

    function esconder() {
        cancelarTimer();
        setVisivel(false);
        suprimirCliqueRef.current = false;
    }

    function iniciarTimer(origem: OrigemTimer) {
        if (!descricao)
            return;

        cancelarTimer();
        timerRef.current = setTimeout(() => {
            setVisivel(true);
            suprimirCliqueRef.current = origem === "press";
        }, TEMPO_LONGO);
    }

    useEffect(() => {
        function aoClicarFora(evento: PointerEvent) {
            if (!containerRef.current?.contains(evento.target as Node))
                esconder();
        }

        document.addEventListener("pointerdown", aoClicarFora);
        return () => {
            document.removeEventListener("pointerdown", aoClicarFora);
            cancelarTimer();
        };
    }, []);

    return (
        <span
            ref={containerRef}
            className={className ?? 'relative inline-flex'}
            onPointerEnter={(evento) => {
                if (evento.pointerType === "mouse")
                    iniciarTimer("hover");
            }}
            onPointerLeave={(evento) => {
                if (evento.pointerType === "mouse")
                    esconder();
            }}
            onPointerDown={(evento) => {
                if (tooltipRef.current?.contains(evento.target as Node))
                    return;

                if (visivel) {
                    esconder();
                    return;
                }

                if (evento.pointerType !== "mouse")
                    iniciarTimer("press");
            }}
            onPointerUp={cancelarTimer}
            onPointerCancel={cancelarTimer}
            onClickCapture={(evento) => {
                if (!suprimirCliqueRef.current)
                    return;

                evento.preventDefault();
                evento.stopPropagation();
                suprimirCliqueRef.current = false;
            }}
        >
            {children}

            {visivel && descricao && (
                <span
                    ref={tooltipRef}
                    role='tooltip'
                    className='absolute bottom-full left-1/2 z-[60] mb-2 w-72 max-h-56 -translate-x-1/2 overflow-y-auto rounded-lg border-2 border-blue-950 bg-white p-3 text-left font-(family-name:--font-jost) text-xs text-blue-950 shadow-xl'
                >
                    <span className='mb-1 block text-sm font-bold'>
                        Nível {nivel}{nomeNivel ? ` - ${nomeNivel}` : ""}
                    </span>
                    <span className='block whitespace-pre-line leading-relaxed text-blue-950/80'>
                        {descricao}
                    </span>
                </span>
            )}
        </span>
    );
}
