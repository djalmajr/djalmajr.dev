---
title: "Figma Capture"
date: "2025-11-01"
description: "Uma extensão para Chrome que copia o DOM de qualquer página web direto para a área de transferência, pronto para colar no Figma como camadas editáveis."
tags: ["chrome-extension", "figma", "dom", "typescript"]
external_url: "https://chromewebstore.google.com/detail/figma-capture/hpfddkbihgmhfbbimeoipehenhijemph"
featured: false
---

Pare de reconstruir telas reais na mão. O **Figma Capture** serializa o DOM de
qualquer página web e o copia para a área de transferência, para você colar no
Figma como camadas editáveis — texto, frames e estrutura preservados. Um clique
no ícone da extensão, sem popup e sem configuração.

## Um clique, nada no caminho

A captura é feita com um clique e o resto fica fora do seu caminho. O fluxo é
apenas pela área de transferência: sem arquivo de destino para escolher, sem
recarregar a página, sem mudanças de URL. O ícone da extensão permanece ativo
enquanto a barra de captura está visível, então você sempre sabe quando está
capturando — e quando terminou.

## Privado por princípio

Nada sai da sua máquina. O Figma Capture não coleta nenhum dado e não transmite
nada: a página vai do DOM para a sua área de transferência, e essa é toda a
jornada.

## Stack e licença

Desenvolvido com TypeScript e empacotado com Bun (`bun build.js`).

## Disponibilidade

- **Chrome Web Store**: [Figma Capture](https://chromewebstore.google.com/detail/figma-capture/hpfddkbihgmhfbbimeoipehenhijemph)
- **Código**: [github.com/djalmajr/figma-capture-extension](https://github.com/djalmajr/figma-capture-extension)

Open source sob a licença MIT.
