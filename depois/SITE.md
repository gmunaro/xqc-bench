# Pedido do site HTML de comparação

Rode neste repositório quando pelo menos dois modelos tiverem entregue o mesmo jogo.

## O pedido

Quero um site HTML estático, rápido e bonito para mostrar o **XQC Bench**: o mesmo pedido (baseado no jogo do xQc), as mesmas fotos de referência e o que cada modelo de IA conseguiu criar em Rust. Quem chega pelo vídeo no YouTube abre no celular e em dez segundos entende a disputa, assiste aos clipes lado a lado, vê as notas e baixa o executável para jogar.

## Estrutura do site

- **Home (Placar + Vitrine):** os 10 jogos do XQC Bench em cards visuais, mostrando quais modelos já completaram cada um (com clipe curto rodando em hover/visibilidade) e o ranking agregado de quem passou no portão. Jogos ainda sem rodada aparecem como "em breve".
- **Página do jogo:**
  1. O conceito original da live + o pedido exato (`PEDIDO.md`) e as fotos de referência (`fotos/`), como os modelos receberam.
  2. **Comparação lado a lado:** os clipes dos modelos tocando sincronizados + slider/galeria de capturas (`midia/capturas/`).
  3. **O que cada modelo interpretou:** resumo de `VISAO.md`, motor Rust escolhido, skills usadas, FPS/memória de `entrega.json`, notas de `notas.json`, melhor momento e pior problema.
  4. Links diretos: repositório open-source, download da Release (`.exe`) e vídeo no YouTube.
- **Página do modelo:** todos os jogos daquele modelo, taxa de aprovação no portão, médias por critério, tempo, tokens, esforço, ambiente e skills usadas.
- **Metodologia:** resumo claro de `CONTRATO.md` e `AVALIACAO.md`, explicando o teste cego e os limites da comparação.

## De onde vêm os dados

- Dos repositórios públicos da conta com tópico `xqc-bench`: `entrega.json`, `VISAO.md`, `midia/capturas/` e `midia/clipe.mp4`.
- De `resultados/<jogo>/<modelo>/notas.json` neste repositório.
- Campo `null` ou ausente aparece como "não medido" — nunca estime ou invente nota.

## Precisa existir

1. HTML, CSS e JS estáticos em `site/`, prontos para GitHub Pages, com um script `bun atualizar-site` que coleta os dados.
2. Clipes leves (<= 3 MB, sem som) que só dão play quando entram na viewport (`IntersectionObserver`).
3. Responsivo real (390 px no celular até 1440 px no desktop), tema escuro/claro, navegação por teclado e respeito a `prefers-reduced-motion`.
4. Créditos das fotos (`CREDITOS.md`) e aviso de projeto independente.

## Pronto significa

Abra o site em 390 px e 1440 px, tire capturas de todas as páginas e olhe visualmente para elas. Verifique que todos os links funcionam e que cada número exibido bate exatamente com os JSONs de origem.
