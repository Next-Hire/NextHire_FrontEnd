import {
    AnotacaoCandidato,
    BlocoQuestionario,
    CandidatoDetalhesModal,
    ComentarioCandidato,
    ItemFeedbackCandidato,
    RedeSocialCandidato,
    SecaoSobreId,
    obterInicial,
} from '@/@types/typesModalDetalhesCandidato';


export const QUESTIONARIOS_MOCK: BlocoQuestionario[] = [
    {
        id: 'tecnico',
        titulo: 'Perguntas técnicas',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 't-1',
                tipo: 'alternativa',
                enunciado: 'Quais seriam algumas boas práticas para melhorar o SEO de uma solução web?',
                alternativas: [
                    'A) Usar apenas divs sem título ou meta tags',
                    'B) Utilizar tags HTML semânticas, atributos alt descritivos, meta tags e boa performance',
                    'C) Bloquear a indexação de todas as rotas públicas no robots.txt',
                    'D) Carregar todas as imagens sem compressão e sem dimensões definidas',
                ],
                resposta:
                    'B) Utilizar tags HTML semânticas, atributos alt descritivos, meta tags e boa performance',
            },
            {
                id: 't-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Uma chamada assíncrona permite aguardar operações de I/O ou requisições HTTP sem bloquear a execução principal.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 't-3',
                tipo: 'dissertativa',
                enunciado: 'No contexto de desenvolvimento de APIs REST, para que serve um controller?',
                resposta:
                    'Recebe a requisição HTTP, valida e encaminha os dados para a camada de serviço e devolve a resposta adequada ao cliente.',
            },
        ],
    },
    {
        id: 'comportamental',
        titulo: 'Perguntas comportamentais',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 'c-1',
                tipo: 'alternativa',
                enunciado: 'Como você costuma agir ao lidar com prioridades conflitantes em prazos apertados?',
                alternativas: [
                    'A) Trabalhar sem avisar e entregar partes incompletas sem alinhamento',
                    'B) Alinhar impacto e urgência com o time e liderança, comunicando riscos cedo',
                    'C) Ignorar o prazo mais curto e focar apenas na tarefa mais fácil',
                    'D) Esperar cobrança para reordenar as entregas',
                ],
                resposta:
                    'B) Alinhar impacto e urgência com o time e liderança, comunicando riscos cedo',
            },
            {
                id: 'c-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Comunicar atrasos ou bloqueios assim que eles surgem ajuda a replanejar escopo e expectativas com mais transparência.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 'c-3',
                tipo: 'dissertativa',
                enunciado: 'Conte como você lida com feedbacks construtivos em revisões de código ou entregas.',
                resposta:
                    'Encaro como oportunidade de melhoria técnica e de clareza, tirando dúvidas objetivas e aplicando os ajustes nos próximos ciclos.',
            },
        ],
    },
    {
        id: 'situacional',
        titulo: 'Perguntas situacionais',
        totalQuestoes: 3,
        respondidas: 3,
        questoes: [
            {
                id: 's-1',
                tipo: 'alternativa',
                enunciado:
                    'O que você faz primeiro ao identificar um gargalo de performance pouco antes de uma entrega?',
                alternativas: [
                    'A) Reescrever o sistema inteiro do zero antes da entrega',
                    'B) Medir o tempo de resposta, isolar a causa raiz e aplicar correção pontual testada',
                    'C) Desativar logs e monitoramento para esconder o problema',
                    'D) Adiar a entrega sem investigar onde está a lentidão',
                ],
                resposta:
                    'B) Medir o tempo de resposta, isolar a causa raiz e aplicar correção pontual testada',
            },
            {
                id: 's-2',
                tipo: 'verdadeiro_falso',
                enunciado:
                    'Em incidentes de lentidão em produção, medir e reproduzir o gargalo antes de alterar várias partes evita introduzir novos bugs.',
                respostaVerdadeiroFalso: true,
                resposta: 'Verdadeiro',
            },
            {
                id: 's-3',
                tipo: 'dissertativa',
                enunciado:
                    'Descreva como você avalia o risco antes de aplicar uma correção urgente perto de um deploy.',
                resposta:
                    'Verifico o impacto direto na funcionalidade afetada, reviso possíveis efeitos colaterais em fluxos próximos e valido com testes antes de liberar.',
            },
        ],
    },
];

export const ANOTACOES_MOCK: AnotacaoCandidato[] = [
    {
        id: 'an-1',
        autor: 'G. Souza',
        texto: 'Um bom possível futuro contratado, demonstrou saber SQL, Next.js, C# e ASP.NET Core! Boa clareza ao explicar decisões técnicas.',
    },
    {
        id: 'an-2',
        autor: 'J. Emiliano',
        texto: 'Não demonstrou profundidade sobre como aplica IA no dia a dia para o cargo pretendido.',
    },
];

export const COMENTARIOS_MOCK: ComentarioCandidato[] = [
    {
        id: 'aval-questionario',
        autor: 'Avaliação do questionário - Sistema',
        texto:
            'Demonstra boa base teórica e clareza nas respostas técnicas e comportamentais, com espaço para aprofundar exemplos práticos em cenários de maior pressão.',
    },
    {
        id: 'aval-curriculo',
        autor: 'Avaliação do currículo - Sistema',
        texto:
            'Currículo bem estruturado, com histórico coerente com a área pretendida e projetos relevantes para a vaga.',
    },
];

export const REDES_SOCIAIS_MOCK: RedeSocialCandidato[] = [
    { nome: 'LinkedIn', url: '#' },
    { nome: 'Instagram', url: '#' },
    { nome: 'X', url: '#' },
    { nome: 'GitHub', url: '#' },
    { nome: 'YouTube', url: '#' },
];