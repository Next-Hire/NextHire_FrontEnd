'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import './editarPerfil.css';
import { Plus, Upload, UserRound, X } from 'lucide-react';

interface Perfil {
    nomeCompleto: string;
    email: string;
    telefone: string;
    dataNascimento: string;
    localidade: string;
    formacaoAcademica: string;
    periodoFormacao: string;
    resumoProfissional: string;
    habilidades: string[];
    nomeArquivoPdf: string;
}

const PERFIL_MOCK: Perfil = {
    nomeCompleto: 'Fulano da Silva',
    email: 'Fulano@gmail.com',
    telefone: '(11) 99999-9999',
    dataNascimento: '2000-01-01',
    localidade: 'São Paulo, SP',
    formacaoAcademica: 'Técnico em Desenvolvimento de Sistemas',
    periodoFormacao: '2025-2026',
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

export default function EditarPerfilPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [formData, setFormData] = useState<Perfil>(PERFIL_MOCK);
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
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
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
                                            <label htmlFor="formacaoAcademica" className="info">Formação acadêmica</label>
                                            <input
                                                id="formacaoAcademica"
                                                name="formacaoAcademica"
                                                type="text"
                                                value={formData.formacaoAcademica}
                                                onChange={atualizarCampo}
                                                placeholder="Técnico em Desenvolvimento de Sistemas"
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="periodoFormacao" className="info">Período da formação</label>
                                            <input
                                                id="periodoFormacao"
                                                name="periodoFormacao"
                                                type="text"
                                                value={formData.periodoFormacao}
                                                onChange={atualizarCampo}
                                                placeholder="2025-2026"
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