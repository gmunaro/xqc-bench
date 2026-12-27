<img src="assets/icon.svg" width="64" height="64" alt="">

# XQC Bench

Benchmark prático de criação de jogos em Rust para comparar modelos de IA de ponta. Cada modelo recebe o mesmo pedido aberto (baseado nos conceitos reais das lives do xQc) e as mesmas fotos de referência, usa as skills do ambiente, inspeciona visualmente o próprio jogo e entrega uma versão **v2.0 completa, jogável e open-source em Rust**.

*Ten game prompts inspired by xQc's AI game-dev streams, designed to benchmark AI models building polished v2.0 Rust games from the same brief and reference photos.*

## Os 10 jogos (v2.0 dos conceitos do xQc)

| # | Jogo | Origem nas lives do xQc | O que testa no modelo |
|---|---|---|---|
| 01 | [Foguete de Garagem](jogos/01-bottle-rocket/PEDIDO.md) | [Bottleworks](https://xqcworld.com/games/bottleworks) — foguete caseiro estilo KSP | Montagem por peças, física aerodinâmica e falha estrutural |
| 02 | [Roda de Queijo](jogos/02-cheese-wheel/PEDIDO.md) | [Rolly](https://xqcworld.com/games/rolly) — rato de cachecol na roda de queijo | Equilíbrio em corpo rígido, escala dinâmica e level design 3D |
| 03 | [Last Drive](jogos/03-last-drive/PEDIDO.md) | [The Last Drive](https://xqcworld.com/games/the-last-drive) — 60s para empacotar e fugir da névoa | Inventário físico por blocos, direção e sobrevivência com escolhas |
| 04 | [Andar B2](jogos/04-floor-b2/PEDIDO.md) | [Hank](https://xqcworld.com/games/hank) — terror psicológico de escritório (*Severance*) | Atmosfera, iluminação, som espacial e horror sem jumpscare barato |
| 05 | [Smash Pong](jogos/05-smash-pong/PEDIDO.md) | [Pong Master](https://xqcworld.com/games/pong-master) — tênis de mesa estilo anime | Física de spin/efeito, game feel de impacto e IA justa |
| 06 | [Raptor Spear](jogos/06-raptor-spear/PEDIDO.md) | [Fossil](https://xqcworld.com/games/fossil) — brawler de lança estilo *Hades* com raptores | Combate responsivo, IA em matilha e builds por sala |
| 07 | [Lã e Lobos](jogos/07-wool-and-wolves/PEDIDO.md) | [Smack It](https://xqcworld.com/games/smack-it) — tosquiar ovelhas, socar lobos e upgrades | Juice arcade, curva econômica incremental e caos legível |
| 08 | [Neon Claw](jogos/08-neon-claw/PEDIDO.md) | [Nightlights](https://xqcworld.com/games/nightlights) — fliperama neon com garra manipulada | Física real na máquina de garra, economia e iluminação neon |
| 09 | [Maze Surge](jogos/09-maze-surge/PEDIDO.md) | [Swarm Runner](https://xqcworld.com/games/swarm-runner) — parkour *Deadlock* em *Maze Runner* | Movimentação com conservação de momento e labirinto procedural |
| 10 | [Barrel Sim](jogos/10-barrel-sim/PEDIDO.md) | [Surfing](https://xqcworld.com/games/surfing) — surfe em ondas oceânicas simuladas | Simulação de água/tubo em tempo real e física de prancha |

> **Nota sobre o jogo 01:** o protótipo original da live foi [acusado de parecer demais com o indie *Basement to the Sky*](https://kotaku.com/twitch-streamer-xqc-accused-of-vibe-coding-rip-off-indie-game-steam-demo-2001012132). O pedido 01 mantém o conceito de engenharia de foguetes caseiros com materiais que falham pela física, mas em um campo de testes aberto e original — sem fuga de casa nem polícia.

## Como rodar uma rodada

Pré-requisitos: [Bun](https://bun.sh), Rust estável e um agente/harness capaz de ler imagens.

```sh
bun preparar 02 opus-5-6 --esforco max --ambiente "T3 Code + Claude Code"
bun preparar 02 gemini-4-neon --esforco high --ambiente "T3 Code + Antigravity"
bun preparar 02 deepseek-v4-1 --esforco high --ambiente "T3 Code + DeepSeek"
```

1. O comando cria, ao lado deste repositório, uma pasta isolada (ex.: `xqc-cheese-wheel-opus-5-6`) contendo apenas `PROMPT.md`, `fotos/`, `MAQUINA.md` e `entrega.json`. Nenhum modelo vê o código do outro.
2. Abra a pasta isolada no agente com o modelo escolhido e envie a frase exibida pelo comando.
3. Não dê dicas nem corrija código durante a rodada. No final, o modelo testa, inspeciona as capturas e publica o jogo em repositório público na sua conta.

Para passar caminhos locais, limites de GPU/disco e conta do GitHub ao modelo, crie um `maquina.md` na raiz deste repo (ele está no `.gitignore` e nunca é publicado).

## Documentos e próximos passos

- [CONTRATO.md](CONTRATO.md): regras técnicas, uso das skills, loop visual ("ver fotos e o todo") e entrega.
- [AVALIACAO.md](AVALIACAO.md): portão objetivo, teste cego humano, júri secundário e schema de notas.
- [depois/SITE.md](depois/SITE.md): prompt para gerar o site HTML estático de comparação lado a lado.
- [depois/VIDEO.md](depois/VIDEO.md): prompt para gerar roteiro, montagem e miniaturas dos vídeos no YouTube.
- [CREDITOS.md](CREDITOS.md): autoria e licença de cada foto de referência.

## Licença

Texto e scripts sob licença [MIT](LICENSE). Cada foto de referência mantém sua licença livre, listada em [CREDITOS.md](CREDITOS.md).

Projeto independente e open-source, sem afiliação com xQc nem com o fã-site xqcworld.com.
