---
title: "Markdraw"
date: "2026-06-19"
description: "Um workspace local-first no desktop para AsciiDoc, Markdown e Excalidraw — painéis divididos, diagramas, IA e sem telemetria."
tags: ["desktop", "asciidoc", "markdown", "tauri", "solidjs"]
external_url: "https://markdraw.app"
featured: true
---

O **Markdraw** é o app de desktop para ler e escrever documentos técnicos no
próprio disco. Ele mantém edição e preview lado a lado, trata o sistema de
arquivos como fonte da verdade e não envia telemetria.

A extensão para Chrome que antes vinha no mesmo produto agora é o
**[AsciiMark](/pt/projects/asciimark/)**.

![Workspace do Markdraw com sidebar, abas e sumário](/projects/markdraw/workspace.png)

## O que ele faz

Abra uma pasta e o Markdraw indexa os arquivos `.adoc` e `.md` num workspace:
painéis divididos, abas de preview no estilo do VS Code, Quick Open, Command
Palette, backlinks e busca de títulos em todo o workspace. Mermaid, Kroki e
KaTeX renderizam no preview. Telas Excalidraw abrem no lugar. Um painel de IA
opcional fala com os seus próprios providers e servidores MCP.

Os arquivos ficam na máquina. Builds assinados para macOS, Linux e Windows
chegam pelo auto-updater.

![Painéis divididos](/projects/markdraw/split-panes.png)

![Command palette](/projects/markdraw/command-palette.png)

![Excalidraw no workspace desktop](/projects/markdraw/excalidraw.png)

## Disponibilidade

Source-available, não open source: o código é público para auditoria, os
binários são de graça, e a licença não permite reuso ou redistribuição.

- **Desktop**: [GitHub Releases](https://github.com/djalmajr/markdraw/releases/latest)
- **Site**: [markdraw.app](https://markdraw.app)
- **Código**: [github.com/djalmajr/markdraw](https://github.com/djalmajr/markdraw)
