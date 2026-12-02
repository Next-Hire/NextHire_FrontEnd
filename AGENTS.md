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