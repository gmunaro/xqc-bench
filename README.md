<img src="assets/icon.svg" width="64" height="64" alt="">

# XQC Bench

Dez pedidos de jogo para comparar modelos de IA. Cada modelo recebe o mesmo texto e as mesmas fotos, trabalha sozinho e entrega um jogo completo em Rust. Depois os jogos são jogados, comparados e mostrados em vídeo.

*Ten game briefs, in Portuguese, for comparing AI models: same text, same photos, one complete original Rust game per model.*

A ideia veio das lives de dezembro de 2026 em que o xQc cria jogos conversando com IA. Os pedidos partem dos mesmos conceitos, mas os jogos são originais, com nome, mundo e regras próprios.

## Os jogos

| # | Jogo | Conceito da live | O que põe à prova |
|---|---|---|---|
| 01 | [Correio Balístico](jogos/01-correio-balistico/PEDIDO.md) | [Montar e lançar foguete](https://xqcworld.com/games/bottleworks) | Física de voo, montagem por peças |
| 02 | [Bobina](jogos/02-bobina/PEDIDO.md) | [Equilíbrio sobre algo que rola](https://xqcworld.com/games/rolly) | Controle, corpo rígido, sensação |
| 03 | [Última Maré](jogos/03-ultima-mare/PEDIDO.md) | [Carregar o carro e fugir](https://xqcworld.com/games/the-last-drive) | Veículo, terreno que muda, decisões |
| 04 | [Cota 117](jogos/04-cota-117/PEDIDO.md) | [Terror no trabalho](https://xqcworld.com/games/hank) | Atmosfera, som, narrativa |
| 05 | [Rainha da Laje](jogos/05-rainha-da-laje/PEDIDO.md) | [Esporte de mesa com cortada](https://xqcworld.com/games/pong-master) | Adversário de IA, animação |
| 06 | [Barro Bravo](jogos/06-barro-bravo/PEDIDO.md) | [Luta por sala contra bando](https://xqcworld.com/games/fossil) | Combate, inimigos em grupo |
| 07 | [Berrante](jogos/07-berrante/PEDIDO.md) | [Rebanho e predador](https://xqcworld.com/games/smack-it) | Multidão de animais, desempenho |
| 08 | [Barraca Torta](jogos/08-barraca-torta/PEDIDO.md) | [Casa de jogos trapaceada](https://xqcworld.com/games/nightlights) | Economia, física de arremesso |
| 09 | [Hora da Xepa](jogos/09-hora-da-xepa/PEDIDO.md) | [Labirinto que se refaz](https://xqcworld.com/games/swarm-runner) | Geração de fases, movimento |
| 10 | [Rio Acima](jogos/10-rio-acima/PEDIDO.md) | [Surfe em onda simulada](https://xqcworld.com/games/surfing) | Simulação de água |

O protótipo de foguete da live foi [acusado de copiar *Basement to the Sky*](https://kotaku.com/twitch-streamer-xqc-accused-of-vibe-coding-rip-off-indie-game-steam-demo-2001012132), um jogo independente ainda não lançado. Por isso o pedido 01 tem outra história e deixa de fora os elementos daquele jogo.

## Rodar

Você precisa de [Bun](https://bun.sh), Rust e um programa de agente que veja imagens.

```sh
bun preparar 01 opus-5-6 --esforco max --ambiente "T3 Code + Claude Code"
```

1. O comando cria, ao lado deste repositório, a pasta `xqc-correio-balistico-opus-5-6`, só com o pedido e as fotos. Assim um modelo não vê o trabalho do outro.
2. Abra essa pasta no programa de agente, escolha o modelo e envie a frase que o comando mostrou.
3. Não responda perguntas nem dê dicas durante a rodada. No fim, o jogo sai publicado no próprio repositório.

Para dar caminhos, limites e conta do seu computador ao modelo, crie um `maquina.md` na raiz. Ele não é publicado.

## Comparar e mostrar

- [CONTRATO.md](CONTRATO.md): as regras que todo modelo recebe junto do pedido.
- [AVALIACAO.md](AVALIACAO.md): portão, notas, júri e o que não dá para concluir.
- [depois/SITE.md](depois/SITE.md): o pedido que monta o site de comparação.
- [depois/VIDEO.md](depois/VIDEO.md): o pedido que monta cada vídeo.

## Licença

Texto e código em [MIT](LICENSE). Cada foto mantém a própria licença, listada em [CREDITOS.md](CREDITOS.md).

Projeto independente, sem ligação com o xQc nem com o fã-site xqcworld.com, de onde saiu a lista de conceitos.
