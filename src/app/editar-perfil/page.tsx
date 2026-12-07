'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import './editarPerfil.css';
import { Plus, Upload, UserRound, X } from 'lucide-react';

interface FormacaoItem {
    id: string;
    curso: string;
    instituicao: string;
    dataInicio: string;
    dataFim: string;
}

interface Perfil {
    nomeCompleto: string;
    email: string;
    telefone: string;
    dataNascimento: string;
    localidade: string;
    idioma: string[];
    formacoes: FormacaoItem[];
    contato: string[];
    resumoProfissional: string;
    habilidades: string[];
    nomeArquivoPdf: string;
}

const FORMACAO_VAZIA: Omit<FormacaoItem, 'id'> = {
    curso: '',
    instituicao: '',
    dataInicio: '',
    dataFim: '',
};

const PERFIL_MOCK: Perfil = {
    nomeCompleto: 'Fulano da Silva',
    email: 'Fulano@gmail.com',
    telefone: '(11) 99999-9999',
    dataNascimento: '2000-01-01',
    localidade: 'São Paulo, SP',
    idioma: [
        'Português',
        'Inglês',
    ],
    formacoes: [
        {
            id: 'form-1',
            curso: 'Técnico em Desenvolvimento de Sistemas',
            instituicao: 'Senai Paulo Antonio Skaf',
            dataInicio: '2025-01-01',
            dataFim: '2026-12-31',
        },
    ],
    contato: [
        'LinkedIn - www.linkedin.com/in/mayara-almeida-9b48052b8',
        'GitHub - https://github.com/Mayara-Almeida'
    ],
    resumoProfissional:
        'Desenvolvedor Back-end Pleno com 4 anos de experiência sólida em Java, Spring Boot e arquitetura de microserviços. Liderei a refatoração de uma API crítica, o que reduziu o tempo de resposta do servidor em 30%. Objetivo contribuir com código limpo e soluções escaláveis.',
    habilidades: [
        'Trabalho em equipe',
        'C#',
        'Sql Server',
        'Comunicação',
    ],
    nomeArquivoPdf: '',
};

function formatarMesAno(dataIso: string) {
    if (!dataIso) return '';
    const partes = dataIso.split('-');
    if (partes.length < 2) return dataIso;
    const [ano, mes] = partes;
    return `${mes}/${ano}`;
}

export default function EditarPerfilPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [formData, setFormData] = useState<Perfil>(PERFIL_MOCK);
    const [novaFormacao, setNovaFormacao] = useState<Omit<FormacaoItem, 'id'>>(FORMACAO_VAZIA);
    const [novaHabilidade, setNovaHabilidade] = useState('');

    // atualiza os campos alterados no formData
    const atualizarCampo = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const atualizarContato = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const linhas = e.target.value.split('\n');
        setFormData((prev) => ({
            ...prev,
            contato: linhas,
        }));
    };

    const valorContato = Array.isArray(formData.contato)
        ? formData.contato.join('\n')
        : (formData.contato ?? '');

    const atualizarCampoFormacao = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        setNovaFormacao((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleAdicionarFormacao = () => {
        const cursoLimpo = novaFormacao.curso.trim();
        const instituicaoLimpa = novaFormacao.instituicao.trim();

        if (!cursoLimpo && !instituicaoLimpa) return;

        const itemParaAdicionar: FormacaoItem = {
            id: `${Date.now()}-${formData.formacoes.length + 1}`,
            curso: cursoLimpo || 'Formação não informada',
            instituicao: instituicaoLimpa || 'Instituição não informada',
            dataInicio: novaFormacao.dataInicio,
            dataFim: novaFormacao.dataFim,
        };

        setFormData((prev) => ({
            ...prev,
            formacoes: [...prev.formacoes, itemParaAdicionar],
        }));
        setNovaFormacao(FORMACAO_VAZIA);
    };

    const handleRemoverFormacao = (idParaRemover: string) => {
        setFormData((prev) => ({
            ...prev,
            formacoes: prev.formacoes.filter((item) => item.id !== idParaRemover),
        }));
    };

    const handleAdicionarHabilidade = () => {
        const habilidadeLimpa = novaHabilidade.trim();
        if (!habilidadeLimpa) return;

        const jaExiste = formData.habilidades.some(
            (item) => item.toLowerCase() === habilidadeLimpa.toLowerCase()
        );
        if (jaExiste) {
            setNovaHabilidade('');
            return;
        }

        setFormData((prev) => ({
            ...prev,
            habilidades: [...prev.habilidades, habilidadeLimpa],
        }));
        setNovaHabilidade('');
    };

    const handleRemoverHabilidade = (habilidadeParaRemover: string) => {
        setFormData((prev) => ({
            ...prev,
            habilidades: prev.habilidades.filter(
                (item) => item !== habilidadeParaRemover
            ),
        }));
    };

    const handleSelecionarArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const arquivo = e.target.files?.[0];
        if (arquivo) {
            setFormData((prev) => ({
                ...prev,
                nomeArquivoPdf: arquivo.name,
            }));
        }
    };

    const handleSalvar = (e: React.FormEvent) => {
        e.preventDefault();
        router.back();
    };

    return (
        <>
            <Header />
            <main className="containerEditarPerfilMain">
                <div className="layoutGuide">
                    {/* Seção de usuário */}
                    <section className="card secaoUsuario">
                        <div className="userCircle">
                            <UserRound size={40} color="#162456" />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <h4 className="nomeUsuario">{formData.nomeCompleto}</h4>
                            <p className="emailUsuario">{formData.email}</p>
                        </div>
                    </section>

                    {/* Dados pessoais e botões */}
                    <form onSubmit={handleSalvar} className="flex flex-col gap-6">
                        <section className="card flex flex-col gap-5">
                            <div className="flex flex-col gap-2">
                                <h1 className="subtituloDados">Dados Pessoais</h1>
                                <hr />
                            </div>

                            {/* Informações */}
                            <div className='flex flex-col gap-10'>
                                <div className='flex flex-col gap-5'>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="nome" className="info">Nome</label>
                                            <input
                                                id="nome"
                                                name="nomeCompleto"
                                                type="text"
                                                value={formData.nomeCompleto}
                                                onChange={atualizarCampo}
                                                placeholder="Fulano da Silva"
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="email" className="info">Email</label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={atualizarCampo}
                                                placeholder="Fulano@gmail.com"
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="telefone" className="info">Telefone</label>
                                            <input
                                                id="telefone"
                                                name="telefone"
                                                type="tel"
                                                value={formData.telefone}
                                                onChange={atualizarCampo}
                                                placeholder="(11) 99999-9999"
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="dataNascimento" className="info">Data de Nascimento</label>
                                            <input
                                                id="dataNascimento"
                                                name="dataNascimento"
                                                type="date"
                                                value={formData.dataNascimento}
                                                onChange={atualizarCampo}
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="localidade" className="info">Localidade</label>
                                            <input
                                                id="localidade"
                                                name="localidade"
                                                type="text"
                                                value={formData.localidade}
                                                onChange={atualizarCampo}
                                                placeholder="São Paulo, SP"
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="idioma" className="info">Idiomas</label>
                                            <input
                                                id="idioma"
                                                name="idioma"
                                                type="text"
                                                value={formData.idioma}
                                                onChange={atualizarCampo}
                                                placeholder="Português, inglês..."
                                                className="inputPerfil"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="resumoProfissional" className="info">Resumo Profissional</label>
                                        <textarea
                                            id="resumoProfissional"
                                            name="resumoProfissional"
                                            value={formData.resumoProfissional}
                                            onChange={atualizarCampo}
                                            placeholder="Insira seu resumo profissional, experiências anteriores ou links relevantes..."
                                            className="textareaAuto"
                                        />
                                    </div>

                                    {/* Formação acadêmica após Resumo Profissional */}
                                    <div className="flex flex-col gap-4">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                                            {/* Coluna 1: Formação acadêmica + Data de início */}
                                            <div className="flex flex-col gap-4 min-w-0">
                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <label htmlFor="formacaoAcademica" className="info">
                                                        Formação acadêmica
                                                    </label>
                                                    <input
                                                        id="formacaoAcademica"
                                                        name="curso"
                                                        type="text"
                                                        value={novaFormacao.curso}
                                                        onChange={atualizarCampoFormacao}
                                                        placeholder="Técnico em Desenvolvimento de Sistemas"
                                                        className="inputPerfil"
                                                    />
                                                </div>

                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <label htmlFor="dataInicioFormacao" className="info">
                                                        Data de início
                                                    </label>
                                                    <input
                                                        id="dataInicioFormacao"
                                                        name="dataInicio"
                                                        type="date"
                                                        value={novaFormacao.dataInicio}
                                                        onChange={atualizarCampoFormacao}
                                                        className="inputPerfil"
                                                    />
                                                </div>
                                            </div>

                                            {/* Coluna 2: Instituição de ensino + Data de fim */}
                                            <div className="flex flex-col gap-4 min-w-0">
                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <label htmlFor="instituicaoFormacao" className="info">
                                                        Instituição de ensino
                                                    </label>
                                                    <input
                                                        id="instituicaoFormacao"
                                                        name="instituicao"
                                                        type="text"
                                                        value={novaFormacao.instituicao}
                                                        onChange={atualizarCampoFormacao}
                                                        placeholder="Senai Paulo Antonio Skaf"
                                                        className="inputPerfil"
                                                    />
                                                </div>

                                                <div className="flex flex-col gap-1 min-w-0">
                                                    <label htmlFor="dataFimFormacao" className="info">
                                                        Data de fim
                                                    </label>
                                                    <input
                                                        id="dataFimFormacao"
                                                        name="dataFim"
                                                        type="date"
                                                        value={novaFormacao.dataFim}
                                                        onChange={atualizarCampoFormacao}
                                                        className="inputPerfil"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Ação e lista das formações adicionadas */}
                                        <div className="flex flex-col gap-3">
                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={handleAdicionarFormacao}
                                                    className="botaoAdicionar h-10 cursor-pointer"
                                                >
                                                    <Plus size={18} />
                                                    <span>Adicionar formação</span>
                                                </button>
                                            </div>

                                            {formData.formacoes.length > 0 && (
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                                                    {formData.formacoes.map((item) => {
                                                        const inicioFmt = formatarMesAno(item.dataInicio);
                                                        const fimFmt = formatarMesAno(item.dataFim);
                                                        const periodo =
                                                            inicioFmt && fimFmt
                                                                ? `${inicioFmt} - ${fimFmt}`
                                                                : inicioFmt || fimFmt;

                                                        return (
                                                            <div
                                                                key={item.id}
                                                                className="flex items-start gap-4 min-w-0"
                                                            >
                                                                <div className="flex flex-col min-w-0">
                                                                    <span className="font-(family-name:--font-jost) text-lg font-medium break-words">
                                                                        {item.curso}
                                                                    </span>
                                                                    <span className="font-(family-name:--font-jost) text-base text-gray-500 break-words">
                                                                        {item.instituicao}
                                                                    </span>
                                                                    {periodo && (
                                                                        <span className="font-(family-name:--font-jost) text-sm text-gray-500">
                                                                            {periodo}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleRemoverFormacao(item.id)}
                                                                    aria-label={`Remover ${item.curso}`}
                                                                    className="hover:opacity-75 transition-opacity cursor-pointer shrink-0 mt-1"
                                                                >
                                                                    <X size={16} />
                                                                </button>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="contato" className="info">Contatos</label>
                                        <textarea
                                            id="contato"
                                            name="contato"
                                            rows={2}
                                            value={valorContato}
                                            onChange={atualizarContato}
                                            placeholder={"LinkedIn - www.linkedin.com/in/...\nGitHub - https://github.com/..."}
                                            className="textareaAuto"
                                        />
                                    </div>
                                </div>

                                {/* Seção de habilidades */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="habilidade" className="info">Habilidades</label>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-[60%]">
                                        <input
                                            id="habilidade"
                                            type="text"
                                            value={novaHabilidade}
                                            onChange={(e) => setNovaHabilidade(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    handleAdicionarHabilidade();
                                                }
                                            }}
                                            placeholder="Digite uma habilidade..."
                                            className="inputPerfil sm:flex-1"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAdicionarHabilidade}
                                            className="botaoAdicionar h-10 sm:h-auto cursor-pointer"
                                        >
                                            <Plus size={18} />
                                            <span>Adicionar</span>
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {formData.habilidades.map((skill) => (
                                            <span
                                                key={skill}
                                                className="tagHabilidade"
                                            >
                                                <span>{skill}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoverHabilidade(skill)}
                                                    aria-label={`Remover ${skill}`}
                                                    className="hover:opacity-75 transition-opacity cursor-pointer"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Currículo em PDF */}
                                <div className="flex flex-col gap-2">
                                    <label className="info">Currículo</label>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="application/pdf,.pdf"
                                        onChange={handleSelecionarArquivo}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="envioCurriculo"
                                    >
                                        <Upload size={18} className="shrink-0" />
                                        <span className="truncate">{formData.nomeArquivoPdf || 'Anexar currículo em PDF'}</span>
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Botões inferiores */}
                        <div className="flex flex-col sm:flex-row justify-end self-end gap-4 w-full sm:w-[45%]">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="botaoClaro w-full sm:w-[40%] cursor-pointer"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="botaoEscuro w-full sm:w-[60%] cursor-pointer"
                            >
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}