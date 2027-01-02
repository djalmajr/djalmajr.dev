---
title: "Zomme Games"
date: "2027-01-02"
description: "Jogos clássicos em outros mundos. Abrem no navegador, sem anúncios e sem precisar de conta."
tags: ["games", "threejs", "pwa", "typescript"]
external_url: "https://games.zommehq.com/hub/"
featured: true
---

**Zomme Games** é uma pequena casa de jogos casuais, para uma pausa curta. Eles
abrem no navegador, no celular ou no computador, e depois da primeira visita
também funcionam sem internet.

![Maré, um 2048 numa enseada](/projects/games/mare.webp)

## Os jogos

- **[Maré](https://games.zommehq.com/mare/)** é um 2048 numa enseada: cada bloco
  é uma ilha, cada jogada é uma onda, e o farol acende no 2048.
- **[Sudoku](https://games.zommehq.com/sudoku/)** acontece numa horta, no céu do
  sul ou num vitral, e a mesma partida continua quando você troca.
- **[Goma](https://games.zommehq.com/goma/)** é de lançar gomas numeradas de um
  saquinho de balas e juntar as iguais.

![Sudoku na horta](/projects/games/sudoku.webp)

![Goma](/projects/games/goma.webp)

## Como são feitos

Cenários, água, sons e animações saem do código, com three.js e Web Audio, sem
framework de interface. Cada jogo guarda três partidas, as conquistas e o
idioma: português, inglês ou espanhol.
