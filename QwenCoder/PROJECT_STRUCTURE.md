QwenCoder/
├── package.json                 # Configuração do projeto Electron + React
├── tsconfig.json                # Configuração TypeScript
├── tailwind.config.js           # Configuração TailwindCSS
├── electron-builder.json        # Configuração de build do Electron
├── vite.config.ts               # Configuração Vite para React
├── .gitignore
│
├── src/
│   ├── main/                    # Processo Principal do Electron (Node.js)
│   │   ├── main.ts              # Entry point do Electron
│   │   ├── ipc-handlers.ts      # Handlers de comunicação IPC
│   │   └── video-processor.ts   # Integração com Zig/FFmpeg
│   │
│   ├── renderer/                # Processo de Renderização (React)
│   │   ├── App.tsx              # Componente raiz
│   │   ├── index.tsx            # Entry point React
│   │   ├── index.html           # HTML template
│   │   │
│   │   ├── components/          # Componentes React
│   │   │   ├── VideoPlayer.tsx  # Player de vídeo centralizado
│   │   │   ├── Timeline.tsx     # Linha do tempo interativa
│   │   │   ├── ExportPanel.tsx  # Painel de exportação
│   │   │   ├── QueuePanel.tsx   # Fila de processamento
│   │   │   └── Controls.tsx     # Controles de reprodução
│   │   │
│   │   ├── hooks/               # Custom Hooks
│   │   │   ├── useVideoPlayer.ts
│   │   │   ├── useTimeline.ts
│   │   │   └── useShortcuts.ts
│   │   │
│   │   ├── store/               # Gerenciamento de estado
│   │   │   └── videoStore.ts
│   │   │
│   │   └── styles/              # Estilos globais
│   │       └── globals.css
│   │
│   └── zig/                     # Backend em Zig
│       ├── build.zig            # Configuração de build Zig
│       ├── src/
│       │   └── main.zig         # Código principal Zig
│       ├── include/             # Headers FFmpeg (se necessário)
│       └── libs/                # Bibliotecas FFmpeg compiladas
│
├── assets/                      # Ícones e recursos estáticos
│   └── icon.png
│
└── dist/                        # Output de build (gerado automaticamente)
