Directory structure:
└── nicollasor-agendacampo/
    ├── Scheme_AgendaCampoAtual_atl.sql
    ├── AgendaCampo/
    │   ├── AgendaCampo.csproj
    │   ├── AgendaCampo.http
    │   ├── AgendaCampo.slnx
    │   ├── appsettings.Development.json
    │   ├── appsettings.json
    │   ├── Program.cs
    │   ├── .env.example
    │   ├── Applications/
    │   │   ├── Autenticacao/
    │   │   │   └── GeradorTokenJwt.cs
    │   │   ├── Conversoes/
    │   │   │   ├── conversoesParaDTO.cs
    │   │   │   ├── usuarioConversoes.cs
    │   │   │   └── visitaConversoes.cs
    │   │   ├── Regras/
    │   │   │   └── eventoExistir.cs
    │   │   ├── Services/
    │   │   │   ├── AutenticacaoService.cs
    │   │   │   ├── StatusVisitaService.cs
    │   │   │   ├── UsuarioService.cs
    │   │   │   └── VisitaService.cs
    │   │   └── Validações/
    │   │       └── Validacoes.cs
    │   ├── Contexts/
    │   │   └── AgendaCampoAtualContext.cs
    │   ├── Controllers/
    │   │   ├── AutenticacaoController.cs
    │   │   ├── StatusVisitaController.cs
    │   │   ├── UsuarioController.cs
    │   │   └── VisitaController.cs
    │   ├── Domains/
    │   │   ├── StatusVisita.cs
    │   │   ├── Usuario.cs
    │   │   └── Visita.cs
    │   ├── DTOs/
    │   │   ├── AgendamentoDTO/
    │   │   │   ├── CriarAgendamentoDTO.cs
    │   │   │   └── LerAgendamentoDTO.cs
    │   │   ├── AutenticacaoDTO/
    │   │   │   ├── LoginDTO.cs
    │   │   │   └── TokenDTO.cs
    │   │   ├── StatusVisitaDTO/
    │   │   │   ├── atualizarStatusVisitaDTO.cs
    │   │   │   └── criarStatusVisitaDTO.cs
    │   │   ├── UsuarioDTO/
    │   │   │   ├── criarUsuarioDTO.cs
    │   │   │   └── lerUsuarioDTO.cs
    │   │   └── VisitaDTO/
    │   │       ├── atualizarVisitaDTO.cs
    │   │       └── criarVisitaDTO.cs
    │   ├── Exceptions/
    │   │   └── DomainException.cs
    │   ├── Interface/
    │   │   ├── IStatusVisitaRepository.cs
    │   │   ├── IUsuarioRepository.cs
    │   │   └── IVisitaRepository.cs
    │   ├── Properties/
    │   │   └── launchSettings.json
    │   └── Repositories/
    │       ├── StatusVisitaRepository.cs
    │       ├── UsuarioRepository.cs
    │       └── VisitaRepository.cs
    └── AgendaCampoReactNative/
        ├── AGENTS.md
        ├── app.json
        ├── declaritions.d.ts
        ├── metro.config.js
        ├── package.json
        ├── tsconfig.json
        ├── .env.example
        └── src/
            ├── @types/
            │   ├── auth.ts
            │   └── visita.ts
            ├── app/
            │   ├── _layout.tsx
            │   ├── (tabs)/
            │   │   ├── _layout.tsx
            │   │   ├── agendamento/
            │   │   │   └── index.tsx
            │   │   ├── detalhe/
            │   │   │   └── [id].tsx
            │   │   ├── home/
            │   │   │   └── index.tsx
            │   │   ├── perfil/
            │   │   │   └── index.tsx
            │   │   └── reagendar/
            │   │       └── [id].tsx
            │   ├── alterarsenha/
            │   │   └── index.tsx
            │   ├── cadastro/
            │   │   └── index.tsx
            │   └── login/
            │       └── index.tsx
            ├── components/
            │   └── agendaCard.tsx
            ├── constants/
            │   └── theme.ts
            ├── contexts/
            │   └── AuthContext.ts
            ├── hooks/
            │   ├── useCalendario.ts
            │   ├── useImage.ts
            │   ├── useImagePicker.ts
            │   ├── useUsuario.ts
            │   ├── useVisita.ts
            │   └── useVisitaDetalhe.ts
            ├── service/
            │   ├── api.ts
            │   ├── authService.ts
            │   ├── usuarioService.ts
            │   └── visitaService.ts
            └── utils/
                ├── converterData.ts
                └── formatarNome.ts



"Considerando que esta eh a estrutura de pastas e arquivos do meu projeto, acesse cada arquivo e faça a verificacao do que falta e do que ele retorna dentro de seu métodos"

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
