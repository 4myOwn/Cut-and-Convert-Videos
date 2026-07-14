# Qwen Video Compressor

Aplicativo desktop de edição e compressão de vídeo leve e portável para Windows, construído com Electron, React, TypeScript e Zig.

## 🚀 Características

- **Ultra-leve**: Sem dependências pesadas como .NET
- **Backend em Zig**: Performance nativa envelopando FFmpeg
- **Interface Moderna**: Inspirada no Clipchamp, otimizada para monitores Ultra-wide
- **Zoom Nativo**: Suporte completo a Ctrl++ e Ctrl+- para escalabilidade
- **WebM Focus**: Codecs VP8 e VP9 com controle de Qualidade Constante (CRF)
- **Fila de Processamento**: Codificação em lote de múltiplos vídeos
- **Atalhos de Teclado**: Produtividade máxima com shortcuts globais

## 📋 Requisitos

- Windows 10/11 (64-bit)
- Node.js 18+
- Zig 0.11+ (para compilar o backend)
- FFmpeg libraries (opcional, incluído via bindings)

## 🛠️ Instalação

### 1. Instalar dependências Node.js

```bash
cd QwenCoder
npm install
```

### 2. Compilar o Backend Zig

```bash
npm run build:zig
```

Ou manualmente:

```bash
cd src/zig
zig build --release=fast
```

### 3. Desenvolvimento

```bash
npm run electron:dev
```

### 4. Build para Produção

```bash
npm run electron:build
```

O arquivo portátil será gerado em `release/Qwen Video Compressor-Portable.exe`

## ⌨️ Atalhos de Teclado

| Tecla | Ação |
|-------|------|
| `Espaço` | Play / Pause |
| `←` / `→` | Voltar / Avançar 1 segundo |
| `[` | Definir início do corte |
| `]` | Definir fim do corte |
| `Ctrl + N` | Adicionar novo vídeo |
| `Ctrl + Q` | Adicionar à fila de encoding |
| `Ctrl + E` | Iniciar codificação em lote |
| `Ctrl + +` | Zoom in |
| `Ctrl + -` | Zoom out |
| `Ctrl + 0` | Resetar zoom |

## 🏗️ Arquitetura

```
QwenCoder/
├── src/main/           # Processo Electron principal (Node.js)
│   ├── main.ts         # Entry point
│   ├── preload.ts      # Bridge seguro para renderer
│   └── video-processor.ts # Integração com Zig/FFmpeg
│
├── src/renderer/       # Interface React
│   ├── components/     # Componentes UI
│   ├── hooks/          # Hooks customizados
│   ├── store/          # Gerenciamento de estado (Zustand)
│   └── styles/         # TailwindCSS
│
└── src/zig/            # Backend de performance
    ├── build.zig       # Configuração de build
    └── src/main.zig    # Encoder em Zig
```

## 🎯 Funcionalidades

### Editor de Vídeo
- Player centralizado com controles intuitivos
- Timeline interativa com marcadores de corte
- Visualização de clips carregados
- Definição precisa de pontos de início e fim

### Compressor WebM
- **Codecs**: VP8 e VP9 (recomendado)
- **Qualidade Constante**: Slider CRF de 0-63
- **Faixa Recomendada**: 30-40 para melhor equilíbrio qualidade/tamanho
- **Fila de Processamento**: Adicione múltiplos vídeos e processe em lote

### Interface
- **Tema Escuro**: Nativo por padrão
- **Responsivo**: Otimizado para Ultra-wide
- **Zoom**: Suporte nativo do Electron para todas as escalas
- **Minimalista**: Foco na produtividade sem distrações

## 🔧 Configuração do Zig

O backend em Zig envelopa as APIs do FFmpeg para processamento de mídia:

```zig
// Exemplo de configuração de encode
pub const EncodeConfig = struct {
    input_path: []const u8,
    output_path: []const u8,
    codec: VideoCodec,  // vp8 ou vp9
    crf: u8,            // 0-63 (recomendado: 30-40)
    start_time: f64,    // segundos
    end_time: f64,      // segundos
};
```

Para produção, linke contra as bibliotecas FFmpeg:

```zig
exe.linkSystemLibrary("avcodec");
exe.linkSystemLibrary("avformat");
exe.linkSystemLibrary("avutil");
exe.linkSystemLibrary("swscale");
```

## 📦 Build Portátil

O aplicativo é empacotado como um executável portátil único:

- Sem instalação necessária
- Executa diretamente do USB ou HD
- Todas as dependências incluídas
- Ideal para uso em múltiplas máquinas

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja o arquivo LICENSE para detalhes.

## 🙏 Agradecimentos

- [Electron](https://www.electronjs.org/) - Framework para apps desktop
- [React](https://react.dev/) - Biblioteca UI
- [Zig](https://ziglang.org/) - Linguagem de programação systems
- [FFmpeg](https://ffmpeg.org/) - Processamento de mídia
- [TailwindCSS](https://tailwindcss.com/) - Estilização utilitária
- [Lucide Icons](https://lucide.dev/) - Ícones modernos

---

**Desenvolvido com ❤️ usando Electron + React + Zig**
