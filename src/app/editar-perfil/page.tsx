'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import './editarPerfil.css';
import { Plus, Upload, UserRound, X } from 'lucide-react';

export default function EditarPerfilPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [nomeCompleto, setNomeCompleto] = useState('Fulano da Silva');
    const [email, setEmail] = useState('Fulano@gmail.com');
    const [telefone, setTelefone] = useState('(11) 99999-9999');
    const [dataNascimento, setDataNascimento] = useState('2000-01-01');
    const [cidade, setCidade] = useState('São Paulo');
    const [estadoUF, setEstadoUF] = useState('SP');
    const [resumoProfissional, setResumoProfissional] = useState(
        'Desenvolvedor Back-end Pleno com 4 anos de experiência sólida em Java, Spring Boot e arquitetura de microserviços. Liderei a refatoração de uma API crítica, o que reduziu o tempo de resposta do servidor em 30%. Objetivo contribuir com código limpo e soluções escaláveis.'
    );
    const [habilidades, setHabilidades] = useState<string[]>([
        'Trabalho em equipe',
        'C#',
        'Sql Server',
        'Comunicação',
    ]);
    const [novaHabilidade, setNovaHabilidade] = useState('');
    const [nomeArquivoPdf, setNomeArquivoPdf] = useState<string>('');

    const handleAdicionarHabilidade = () => {
        const habilidadeLimpa = novaHabilidade.trim();
        if (!habilidadeLimpa) return;

        const jaExiste = habilidades.some(
            (item) => item.toLowerCase() === habilidadeLimpa.toLowerCase()
        );
        if (jaExiste) {
            setNovaHabilidade('');
            return;
        }

        setHabilidades((prev) => [...prev, habilidadeLimpa]);
        setNovaHabilidade('');
    };

    const handleRemoverHabilidade = (habilidadeParaRemover: string) => {
        setHabilidades((prev) =>
            prev.filter((item) => item !== habilidadeParaRemover)
        );
    };

    const handleSelecionarArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const arquivo = e.target.files?.[0];
        if (arquivo) {
            setNomeArquivoPdf(arquivo.name);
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
                        <div className="flex flex-col">
                            <h4 className="nomeUsuario">{nomeCompleto}</h4>
                            <p className="emailUsuario">{email}</p>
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
                            <div className="grid grid-cols-2 gap-5">
                                <div className="flex flex-col">
                                    <label htmlFor="nome" className="label">Nome</label>
                                    <input
                                        id="nome"
                                        type="text"
                                        value={nomeCompleto}
                                        onChange={(e) => setNomeCompleto(e.target.value)}
                                        placeholder="Fulano da Silva"
                                        className="input"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="email" className="label">Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Fulano@gmail.com"
                                        className="input"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="telefone" className="label">Telefone</label>
                                    <input
                                        id="telefone"
                                        type="tel"
                                        value={telefone}
                                        onChange={(e) => setTelefone(e.target.value)}
                                        placeholder="(11) 99999-9999"
                                        className="input"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="dataNascimento" className="label">Data de Nascimento</label>
                                    <input
                                        id="dataNascimento"
                                        type="date"
                                        value={dataNascimento}
                                        onChange={(e) => setDataNascimento(e.target.value)}
                                        className="input"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="cidade" className="label">Cidade</label>
                                    <input
                                        id="cidade"
                                        type="text"
                                        value={cidade}
                                        onChange={(e) => setCidade(e.target.value)}
                                        placeholder="São Paulo"
                                        className="input"
                                    />
                                </div>

                                <div className="flex flex-col">
                                    <label htmlFor="estadoUF" className="label">Estado(UF)</label>
                                    <input
                                        id="estadoUF"
                                        type="text"
                                        maxLength={2}
                                        value={estadoUF}
                                        onChange={(e) => setEstadoUF(e.target.value.toUpperCase())}
                                        placeholder="SP"
                                        className="input"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="resumoProfissional" className="label">Resumo Profissional</label>
                                <textarea
                                    id="resumoProfissional"
                                    rows={4}
                                    value={resumoProfissional}
                                    onChange={(e) => setResumoProfissional(e.target.value)}
                                    placeholder="Insira seu resumo profissional, experiências anteriores ou links relevantes..."
                                    className="input h-auto py-3 resize-y"
                                />
                            </div>

                            {/* Seção de habilidades */}
                            <div className="flex flex-col gap-2">
                                <label htmlFor="habilidade" className="label">Habilidades</label>
                                <div className="flex flex-col sm:flex-row gap-3">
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
                                        className="input"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAdicionarHabilidade}
                                        className="botaoAdicionar cursor-pointer"
                                    >
                                        <Plus size={18} />
                                        <span>Adicionar</span>
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-1">
                                    {habilidades.map((skill) => (
                                        <span
                                            key={skill}
                                            className="bg-blue-950 text-white px-3 rounded-md font-(family-name:--font-jost) text-sm flex flex-row items-center gap-2 py-1 w-fit"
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
                                <label className="label">Currículo</label>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="application/pdf,.pdf"
                                    onChange={handleSelecionarArquivo}
                                    className="hidden w-[40%]"
                                />
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full py-3 px-4 rounded-md border border-dashed border-[#D5E3F5] bg-blue-50 text-blue-950 font-(family-name:--font-jost) text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                    <Upload size={18} />
                                    <span>{nomeArquivoPdf || 'Anexar currículo em PDF'}</span>
                                </button>
                            </div>
                        </section>

                        {/* Botões inferiores */}
                        <div className="flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="botaoClaro w-40 cursor-pointer"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="botaoEscuro w-40 cursor-pointer"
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