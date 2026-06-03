---
title: "AI Memory UI"
date: "2026-05-26"
description: "Um navegador de conhecimento em SolidJS que transforma um store do ai-memory em um wiki rápido, pesquisável e multi-workspace que dá para realmente ler."
tags: ["solidjs", "ai-memory", "tanstack", "tailwind", "typescript"]
external_url: "https://github.com/djalmajr/ai-memory-ui"
featured: true
---

Os agentes escrevem na memória o dia inteiro. O **AI Memory UI** é a janela por
onde as pessoas conseguem _ler_ tudo isso. É um frontend customizado para o
[ai-memory](https://github.com/akitaonrails/ai-memory) que transforma um store de
memória append-only em um wiki rápido e navegável — cada página, cada workspace,
cada link entre projetos, em uma única SPA de mesma origem.

![Início — todos os workspaces e namespaces de relance](/projects/ai-memory-ui/home.png)

## Somente leitura por princípio

O ai-memory é feito para máquinas: os agentes falam com ele via MCP e ele acumula
em silêncio tudo o que eles aprendem. Faltava uma forma de **as pessoas** verem o
que está se acumulando. O AI Memory UI é exatamente essa peça — e nada além
disso. É servido pelo próprio engine via `--web-ui-dir` e lê exclusivamente da API
JSON `/api/v1`; nunca acessa o SQLite nem os arquivos do wiki diretamente. O MCP
fica para os agentes, a `/api/v1` para os navegadores, e a interface jamais
corrompe aquilo que exibe.

## Navegue por todo o grafo de conhecimento

Vá de um workspace para um projeto, até uma única página — com backlinks, tags e
metadados. O que um agente registrou três sessões atrás está a dois cliques de
distância.

![Visão geral do workspace](/projects/ai-memory-ui/workspace-overview.png)

![Visão geral do projeto](/projects/ai-memory-ui/project-overview.png)

![Lendo uma página, com backlinks e metadados](/projects/ai-memory-ui/document.png)

## Busca que respeita o escopo

A interface segue o layout multi-workspace do ai-memory — cada empresa ou cliente
pode ser seu próprio workspace, enquanto o conhecimento compartilhado vive em
workspaces separados. A busca tem três modos deliberados, para que a recuperação
seja intencional, e nunca uma varredura global às cegas:

- **Project** — fique dentro do escopo em que você está trabalhando.
- **Selected** — combine um conjunto explícito de escopos workspace/projeto (ex.:
  o produto de um cliente mais as suas notas de prática compartilhadas).
- **Global** — varra todas as páginas mais recentes quando você realmente não sabe
  onde a informação está.

![Paleta de busca com modos cientes de escopo](/projects/ai-memory-ui/search.png)

## Stack

SolidJS com TanStack Router (baseado em arquivos) e TanStack Query, Tailwind CSS
v4 e componentes Kobalte, e i18n via inlang Paraglide (`en` / `pt-BR` / `es`). O
nome e o slogan do cabeçalho são variáveis de ambiente em build, então dá para
fazer rebranding por deploy, e um modo de fixtures offline (`VITE_FIXTURES=1`)
permite rodar sem backend algum.

## Disponibilidade

- **Código**: [github.com/djalmajr/ai-memory-ui](https://github.com/djalmajr/ai-memory-ui)
- **Relacionado**: [AI Memory Ops](/pt/projects/ai-memory-ops) — o empacotamento para Kubernetes

Source-available; o engine do ai-memory é licenciado pelo projeto original.
