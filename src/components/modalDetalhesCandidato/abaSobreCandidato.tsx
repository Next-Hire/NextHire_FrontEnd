'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import {
    CandidatoDetalhesModal,
    ItemFeedbackCandidato,
    SecaoSobreId,
    obterInicial,
} from '@/@types/typesModalDetalhesCandidato';

interface AbaSobreCandidatoProps {
    candidato: CandidatoDetalhesModal;
}

function ListaFeedback({
    titulo,
    subtitulo,
    itens,
    mensagemVazia,
}: {
    titulo: string;
    subtitulo: string;
    itens: ItemFeedbackCandidato[];
    mensagemVazia: string;
}) {
    return (
        <>
            <div className="flex flex-col gap-0.5">
                <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                    {titulo}
                </h3>
                <p className="text-xs sm:text-sm text-blue-950/70 font-(family-name:--font-jost)">
                    {subtitulo}
                </p>
            </div>

            {itens.length === 0 ? (
                <p className="text-sm text-blue-950/70 font-(family-name:--font-jost)">
                    {mensagemVazia}
                </p>
            ) : (
                <div className="flex flex-col gap-3.5">
                    {itens.map((item) => (
                        <div
                            key={item.id}
                            className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-2.5"
                        >
                            <div className="flex items-center gap-2.5">
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-950 text-xs font-bold font-(family-name:--font-instrument-sans)">
                                    {obterInicial(item.autor)}
                                </span>
                                <span className="text-sm font-bold font-(family-name:--font-instrument-sans)">
                                    {item.autor}
                                </span>
                            </div>

                            <div className="bg-blue-50/70 rounded-lg p-3">
                                <p className="text-xs sm:text-sm leading-relaxed text-blue-950/90 font-(family-name:--font-jost)">
                                    {item.texto}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}

export default function AbaSobreCandidato({ candidato }: AbaSobreCandidatoProps) {
    const [secaoSobre, setSecaoSobre] = useState<SecaoSobreId>('info_gerais');

    const anotacoes = candidato.anotacoesEntrevistas ?? [];
    const comentarios = candidato.comentarios ?? [];
    const redesSociais = candidato.redesSociais ?? [];

    const itensMenu: {
        id: SecaoSobreId;
        titulo: string;
        subtitulo: string;
        separadorApos?: boolean;
    }[] = [
        {
            id: 'info_gerais',
            titulo: 'Informações gerais',
            subtitulo: 'Informações básicas do candidato',
        },
        {
            id: 'habilidades',
            titulo: 'Habilidades',
            subtitulo: 'Habilidades do candidato',
        },
        {
            id: 'formacao',
            titulo: 'Formação acadêmica',
            subtitulo: 'Formação do candidato',
            separadorApos: true,
        },
        {
            id: 'anotacoes',
            titulo: 'Anotações de entrevistas',
            subtitulo: `${anotacoes.length} ${anotacoes.length === 1 ? 'anotação' : 'anotações'}`,
        },
        {
            id: 'comentarios',
            titulo: 'Comentários',
            subtitulo: `${comentarios.length} ${comentarios.length === 1 ? 'comentário' : 'comentários'}`,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] gap-4 items-start">
            <aside className="border border-blue-950/20 rounded-xl p-2 flex flex-col gap-1.5 bg-white">
                {itensMenu.map((item) => {
                    const ativa = secaoSobre === item.id;

                    return (
                        <div key={item.id} className="flex flex-col">
                            <button
                                type="button"
                                onClick={() => setSecaoSobre(item.id)}
                                className={`w-full flex items-center justify-between gap-2 text-left p-3 rounded-lg transition-colors cursor-pointer ${
                                    ativa
                                        ? 'bg-blue-200/75 text-blue-950 font-semibold'
                                        : 'hover:bg-blue-50/70 text-blue-950/85'
                                }`}
                            >
                                <div className="flex flex-col gap-0.5 min-w-0">
                                    <span className="text-sm font-semibold font-(family-name:--font-instrument-sans) truncate">
                                        {item.titulo}
                                    </span>
                                    <span className="text-xs text-blue-950/70 font-(family-name:--font-jost) truncate">
                                        {item.subtitulo}
                                    </span>
                                </div>
                                <ChevronRight className="w-4 h-4 shrink-0 text-blue-950/70" />
                            </button>
                            {item.separadorApos && <hr className="my-1.5 border-blue-950/15" />}
                        </div>
                    );
                })}
            </aside>

            <div className="border border-blue-950/20 rounded-xl p-4 sm:p-5 flex flex-col gap-4 bg-white">
                {secaoSobre === 'info_gerais' && (
                    <>
                        <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                            Informações gerais do candidato
                        </h3>

                        <div className="flex flex-col gap-1">
                            <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                Nome completo
                            </h4>
                            <p className="text-sm text-blue-950/85 font-(family-name:--font-jost)">
                                {candidato.nome}
                            </p>
                        </div>

                        <div className="flex flex-col gap-1">
                            <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                Sobre
                            </h4>
                            <p className="text-sm leading-relaxed text-blue-950/85 font-(family-name:--font-jost)">
                                {candidato.sobre ?? 'Resumo profissional não informado.'}
                            </p>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                Redes sociais
                            </h4>
                            {redesSociais.length === 0 ? (
                                <p className="text-sm text-blue-950/70 font-(family-name:--font-jost)">
                                    Nenhuma rede social informada.
                                </p>
                            ) : (
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-(family-name:--font-jost)">
                                    {redesSociais.map((rede, index) => (
                                        <a
                                            key={`${rede.nome}-${rede.url}-${index}`}
                                            href={rede.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-blue-800 no-underline hover:opacity-80"
                                        >
                                            {rede.nome}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <h4 className="text-sm font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                                Informações de contato
                            </h4>
                            <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-(family-name:--font-jost)">
                                <div>
                                    <p className="font-semibold text-blue-950">Email:</p>
                                    <p className="text-blue-950/85">
                                        {candidato.email ?? 'Não informado'}
                                    </p>
                                </div>
                                <div>
                                    <p className="font-semibold text-blue-950">Telefone:</p>
                                    <p className="text-blue-950/85">
                                        {candidato.telefone ?? 'Não informado'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {secaoSobre === 'habilidades' && (
                    <>
                        <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                            Habilidades
                        </h3>
                        {candidato.habilidades.length === 0 ? (
                            <p className="text-sm text-blue-950/70 font-(family-name:--font-jost)">
                                Nenhuma habilidade informada.
                            </p>
                        ) : (
                            <div className="flex flex-wrap gap-2">
                                {candidato.habilidades.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-blue-950 text-white px-3 py-1 rounded-md font-(family-name:--font-jost) text-sm"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {secaoSobre === 'formacao' && (
                    <>
                        <h3 className="text-lg font-bold font-(family-name:--font-instrument-sans) text-blue-950">
                            Formação acadêmica
                        </h3>
                        <div className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-1">
                            <p className="text-sm font-semibold text-blue-950 font-(family-name:--font-jost)">
                                {candidato.formacaoCurso ?? 'Formação não informada'}
                            </p>
                            <p className="text-sm text-blue-950/80 font-(family-name:--font-jost)">
                                {candidato.formacaoInstituicao ?? 'Instituição não informada'}
                            </p>
                        </div>
                        <div className="border border-blue-950/15 rounded-xl p-4 flex flex-col gap-1">
                            <h4 className="text-sm font-semibold font-(family-name:--font-instrument-sans)">
                                Experiências
                            </h4>
                            <p className="text-sm text-blue-950/85 font-(family-name:--font-jost) whitespace-pre-line">
                                {candidato.experiencias ?? 'Experiências não informadas'}
                            </p>
                        </div>
                        {candidato.curriculoUrl && (
                            <div className="flex justify-end">
                                <a
                                    href={candidato.curriculoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-semibold underline text-blue-950 font-(family-name:--font-instrument-sans)"
                                >
                                    Visualizar currículo →
                                </a>
                            </div>
                        )}
                    </>
                )}

                {secaoSobre === 'anotacoes' && (
                    <ListaFeedback
                        titulo="Anotações"
                        subtitulo={`${anotacoes.length} ${anotacoes.length === 1 ? 'anotação' : 'anotações'} sobre o candidato`}
                        itens={anotacoes}
                        mensagemVazia="Nenhuma anotação registrada para este candidato."
                    />
                )}

                {secaoSobre === 'comentarios' && (
                    <ListaFeedback
                        titulo="Comentários gerais sobre o candidato"
                        subtitulo={`${comentarios.length} ${comentarios.length === 1 ? 'comentário' : 'comentários'} sobre o candidato`}
                        itens={comentarios}
                        mensagemVazia="Nenhum comentário disponível para este candidato."
                    />
                )}
            </div>
        </div>
    );
}