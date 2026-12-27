# Pedido do vídeo

Rode uma vez por jogo, depois das notas. Troque `<jogo>` pela pasta do jogo.

## O pedido

Quero um vídeo de YouTube, de seis a dez minutos, sobre `<jogo>`: o mesmo pedido, as mesmas fotos, e o que cada modelo entregou. O público não precisa saber programar. A graça é a revelação: cada modelo entendeu uma coisa diferente. Quero que a pessoa escolha o favorito dela antes de eu dizer o meu.

## O todo

1. **Gancho, até 15 segundos.** O melhor momento e o pior momento, sem dizer de quem são.
2. **O pedido, até 45 segundos.** O texto lido em voz alta, com as fotos na tela.
3. **As revelações.** De 60 a 90 segundos por modelo: o que ele entendeu, o jogo rodando, uma coisa ótima e uma coisa que quebrou.
4. **Lado a lado.** O mesmo tipo de momento em todos: o começo, o primeiro erro, o final.
5. **O resultado.** As notas, o que surpreendeu e o convite para baixar e discordar.

## Material

- `vitrine.mp4`, na Release de cada repositório do jogo, e `midia/capturas/`.
- A minha gravação jogando, se estiver em `gravacoes/<jogo>/`.
- As notas e o "pior problema" de `resultados/<jogo>/`.

## Entregue em `videos/<jogo>/`

- `roteiro.md`: a narração para eu gravar, em frases curtas de fala, com o que aparece na tela em cada trecho.
- `montar.ts`: monta o vídeo em 1080p60 com `ffmpeg`, a partir do material e da minha narração. Sem a narração, gera uma prévia com o texto na tela.
- `previa.mp4` e `legendas.srt`.
- `youtube.md`: três títulos, descrição com capítulos e links para os repositórios, e o crédito das fotos.
- Três miniaturas em PNG, de 1280×720, legíveis no tamanho em que aparecem no celular.

## Regras

- Mostre só o que aconteceu. Se um trecho foi acelerado ou cortado, avise na tela.
- Diga o ambiente e o esforço de cada modelo, e que foi uma rodada por modelo, se foi.
- Não use a imagem, a voz nem clipes do xQc. Citar que a ideia veio das lives dele é suficiente.
- Música só original ou de licença livre, com o crédito na descrição.
- Não publique. Eu reviso e subo.

Antes de entregar, assista à prévia inteira por quadros extraídos a cada dois segundos e confira se a legenda bate com o que está na tela.
