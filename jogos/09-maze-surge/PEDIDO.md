# Maze Surge

> Baseado no conceito de *Swarm Runner* (xQc): parkour de altíssima velocidade estilo *Deadlock* dentro de um labirinto monumental que se reconstrói a cada corrida.

## O pedido

Quero um jogo de parkour em primeira (ou terceira) pessoa dentro de um **labirinto monumental estilo *Maze Runner*** que **muda de configuração a cada corrida**! O foco absoluto é **movimentação absurda estilo *Deadlock***: corrida fluida, dash, slide que ganha velocidade em declive, wall-run / wall-jump em paredes gigantes de concreto cobertas de musgo, mantling automático em bordas e conservação de momento quando você emenda uma manobra na outra. Dentro do labirinto há salas de loot/artefatos, eventos cronometrados e muros gigantes se movendo com estrondo para fechar rotas enquanto o tempo para escapar até o portão de saída vai acabando!

## As fotos

- `1-labirinto.jpg`: pessoa entrando num corredor estreito e escuro de labirinto com paredes muito altas.
- `2-concreto-brutalista.jpg`: complexo monumental de concreto brutalista misturado com vegetação.
- `3-arcos-concreto.jpg`: passagens e arcos de concreto em múltiplos níveis para rotas verticais.

## O todo

Cada corrida dura de 2 a 5 minutos: os portões do labirinto se abrem, você dispara pelos corredores monumentais coletando chaves/artefatos (ou escolhendo rotas mais altas e perigosas para ganhar tempo), foge enquanto setores começam a fechar e tenta cruzar o portão final antes do trancamento total. Com o `--seed`, qualquer jogador pode correr exatamente o mesmo labirinto e bater o próprio fantasma de tempo.

## Precisa funcionar

1. **Movimentação de parkour de elite:** pelo menos seis ações que se emendam conservando momento — corrida, salto, dash aéreo/terrestre, slide (agachar em velocidade), wall-jump / wall-run, e escalada rápida de borda (mantle) — com sensação de velocidade crescente (FOV dinâmico, linhas/som de vento, passos).
2. **Labirinto procedural com garantia de solução:** toda semente gera um labirinto jogável com múltiplas rotas (chão, plataformas intermediárias e atalhos aéreos de wall-jump), validado por teste automático em centenas de sementes.
3. **Labirinto vivo e cronometrado:** muros que deslizam/fecham por fases com aviso sonoro e visual claro, pressionando o jogador a manter o ritmo sem parar.
4. **Loot e risco-recompensa:** núcleos/artefatos opcionais em rotas difíceis que dão bônus de tempo, recarga de dash ou pontuação final para quem domina o parkour.
5. **Fantasma (ghost) do melhor tempo e placar de corrida:** ver sua melhor corrida como silhueta translúcida correndo ao lado e poder reiniciar com um botão em menos de um segundo.
6. **Orientação espacial em alta velocidade:** marcos visuais (luz entrando por cima, cores de setores, sinalização nos muros e áudio direcional) para o jogador nunca se perder em corredores idênticos.

## Onde esse tipo de jogo quebra

- A velocidade morre do nada ao encostar numa quina ou num degrau baixo.
- O labirinto procedural gera corredores cinzas idênticos onde você anda em círculos sem saber onde está a saída.
- Wall-jump ou slide parecem travados/duros em vez de fluidos e encadeáveis.

## Você decide

Primeira ou terceira pessoa, tema exato do labirinto (ruína brutalista coberta de musgo, megastrutura industrial ou templo antigo), perigos extras nos corredores e trilha eletrônica/percussiva.
