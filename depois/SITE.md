# Pedido do site

Rode uma vez, neste repositório, quando pelo menos dois modelos tiverem terminado o mesmo jogo.

## O pedido

Quero um site para mostrar o que cada modelo fez com o mesmo pedido. A pessoa chega pelo vídeo, no celular, e em dez segundos entende a ideia: um pedido, as mesmas fotos, vários jogos diferentes. O que ela quer é ver um ao lado do outro e discutir quem ganhou. O site mostra, e os números ficam por perto para quem duvidar.

## O todo

- **Início:** os dez jogos, cada um com as versões dos modelos rodando em clipes curtos. Jogo que ninguém fez ainda aparece como "em breve".
- **Página do jogo:** primeiro o pedido e as fotos, exatamente como o modelo recebeu. Depois as versões lado a lado, com os clipes tocando ao mesmo tempo. Em seguida o que cada modelo entendeu, tirado de `VISAO.md`, as capturas, as notas e o que faltou.
- **Página do modelo:** todos os jogos dele, com tempo, tokens, ambiente e skills usadas.
- **Como funciona:** o contrato, os critérios e os limites da comparação, em linguagem comum.

## De onde vêm os dados

- Os jogos são os repositórios públicos da conta com o tópico `xqc-bench`. De cada um, leia `entrega.json`, `VISAO.md`, `midia/capturas/` e `midia/clipe.mp4`.
- As notas estão em `resultados/<jogo>/<modelo>/notas.json`, no formato de `AVALIACAO.md`.
- Valor que não existe aparece como "não medido". Não complete, não estime e não invente ordem entre modelos.

## Precisa existir

1. HTML, CSS e JavaScript estáticos em `site/`, publicados no GitHub Pages. Um comando atualiza os dados.
2. Clipes sem som, que só tocam quando aparecem na tela. O vídeo inteiro fica no YouTube.
3. Leitura boa em 390 px de largura, no claro e no escuro, com teclado e com movimento reduzido.
4. Link para o código, para baixar o `.exe` e para o vídeo de cada versão.
5. Crédito das fotos, tirado de `CREDITOS.md`, e o aviso de que o projeto não tem ligação com o xQc.

## Pronto significa

Abra o site em 390 px e em 1440 px, tire capturas de todas as páginas e olhe para elas. Confira que nenhum link quebra e que cada número da tela bate com o arquivo de origem.
