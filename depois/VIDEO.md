# Pedido do vídeo para o YouTube

Rode uma vez por jogo, depois de jogar e fechar as notas. Troque `<jogo>` pela pasta do jogo (ex.: `02-cheese-wheel`).

## O pedido

Quero um vídeo de YouTube de 6 a 10 minutos sobre `<jogo>` no **XQC Bench**: pegamos o conceito do jogo que o xQc tentou fazer em live, demos o mesmo prompt v2.0 em Rust e as mesmas fotos de referência para vários modelos de IA (Opus, Gemini, DeepSeek, etc.) e jogamos às cegas para ver quem entregou o melhor jogo de verdade. O público não precisa saber programar — o foco é a revelação, o game feel, os bugs engraçados e o veredito final.

## Estrutura do vídeo

1. **Gancho (0:00–0:15):** corte rápido entre o momento mais impressionante e o bug mais hilário das versões, sem revelar ainda qual modelo fez qual.
2. **O conceito e o pedido (0:15–1:00):** de qual jogo do xQc veio a ideia, o pedido lido em resumo e as fotos de referência na tela.
3. **As revelações (60–90s por modelo):** mantendo o suspense ou revelando um a um — o que o modelo interpretou, gameplay rodando, um acerto genial e um problema real.
4. **Lado a lado:** tela dividida comparando o mesmo tipo de momento (menu/abertura, mecânica principal, física/caos, final).
5. **Veredito e placar:** notas do teste cego, métricas (FPS, esforço, ambiente, skills), surpresas e convite para o espectador baixar os jogos open-source no site e comentar quem venceu.

## Material de entrada

- `vitrine.mp4` (da Release de cada repositório do jogo) e `midia/capturas/`.
- Gravações do gmunaro jogando, se existirem em `gravacoes/<jogo>/`.
- `entrega.json`, `VISAO.md` e `resultados/<jogo>/<modelo>/notas.json`.

## Entregue em `videos/<jogo>/`

- `roteiro.md`: narração falada em frases naturais e diretas (pt-BR), com indicação do que entra na tela em cada trecho.
- `montar.ts`: script com `ffmpeg` que gera o vídeo 1080p60 a partir do material e do áudio da narração (e gera uma prévia legendada mesmo antes da narração existir).
- `previa.mp4` e `legendas.srt`.
- `youtube.md`: 3 opções de título, descrição com capítulos, links para o site e todos os repositórios open-source, e créditos das fotos.
- 3 opções de thumbnail em PNG (1280×720), testadas em tamanho pequeno (como aparecem no feed do celular).

## Regras

- Mostre apenas gameplay real. Se acelerar ou cortar um trecho, avise na tela.
- Informe ambiente, esforço e se foi uma única rodada por modelo.
- Não use clipes, voz ou imagem do xQc (citar a inspiração nas lives basta).
- Música apenas original ou livre de direitos, com crédito na descrição.
- Nunca publique automaticamente; entregue para revisão.

Antes de fechar, extraia quadros da prévia a cada 2 segundos e inspecione visualmente se cortes, enquadramento e legendas batem com a tela.
