# Roda de Queijo

> Baseado no conceito de *Rolly* (xQc): um rato de cachecol equilibrando-se em uma roda de queijo gigante enquanto sobe uma cozinha cheia de obstáculos.

## O pedido

Quero o jogo do rato de cachecol em cima de uma roda de queijo gigante, elevado a uma v2.0 realmente viciante. Você é um ratinho equilibrando-se em cima da roda de queijo enquanto escala e atravessa uma cozinha gigante estilo *Ratatouille*: bancadas de inox, panelas, conchas, pilhas de pratos, tábuas de corte, fogão quente e uma espátula gigante balançando no caminho. Quero física de verdade: momento, inércia, peso, tombos hilários e aquele frio na barriga de quase cair. E a mecânica principal tem que morder fundo: cada queda forte lasca o queijo e deixa a roda menor; além disso, você pode **comer pedaços do queijo** de propósito para ganhar impulso, rolar mais rápido e pular mais alto — mas se o queijo acabar, acabou a corrida!

## As fotos

- `1-queijo.jpg`: bloco de queijo amarelo com furinhos e lascas, mostrando textura e cor.
- `2-cozinha.jpg`: cozinha industrial ampla de inox com bancadas altas e iluminação quente.
- `3-rato.jpg`: camundongo pequeno visto de perto, referência de silhueta e proporção.

## O todo

Você começa no chão ou bancada baixa da cozinha, aprendendo o equilíbrio em 20 segundos. A subida é uma jornada contínua por zonas distintas da cozinha (área de preparo, pia/pratos, fogão/panelas, prateleiras altas) até o grande prêmio no topo (a despensa real ou o lustre/prateleira final). Há atalhos arriscados para quem domina a física e checkpoints espaçados de forma justa (ou modo sem perdão opcional) para dar vontade de tentar "só mais uma vez".

## Precisa funcionar

1. **Corpo rígido dinâmico na roda de queijo:** o raio e a massa do queijo encolhem de verdade quando você bate forte ou come pedaços, mudando inércia, velocidade máxima e equilíbrio na hora.
2. **Risco-recompensa de comer o queijo:** botão para dar uma mordida que dá burst de velocidade/pulo em troca de tamanho e margem de erro. Se chegar a zero, derrota.
3. **Animação expressiva do rato:** o ratinho de cachecol realmente reage à inclinação e à velocidade (correndo em cima da roda, balançando braços/rabo, cachecol esvoaçando, voando em ragdoll/tombo se cair).
4. **Cozinha gigante com obstáculos físicos:** pelo menos quatro zonas verticais reconhecíveis com perigos móveis e interativos (espátula balançando, tampa de panela inclinada, vapor subindo, faca/tábua, óleo escorregadio).
5. **Mecânicas avançadas para dominar:** além de rolar e pular, pelo menos duas técnicas de habilidade (ex.: freio de emergência / trava de giro, impulso de rampa, quique cronometrado) que recompensam quem aprende o jogo.
6. **Câmera inteligente e reinício instantâneo:** câmera que antecipa o próximo obstáculo sem esconder a plataforma e volta ao ponto de controle ou início em até dois segundos.

## Onde esse tipo de jogo quebra

- O equilíbrio é impossível nos primeiros dez segundos ou bobo demais (parece um controle de bola comum sem inércia).
- A câmera trava dentro de uma panela ou esconde onde o queijo vai aterrissar.
- O queijo encolhe só num número da HUD sem mudar visualmente nem na física.

## Você decide

Estilo artístico (estilizado colorido, low-poly caprichado ou PBR aconchegante), layout exato da cozinha, trilha sonora e se a escalada tem checkpoints ou modo clássico contínuo.
