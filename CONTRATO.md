# Contrato da rodada

Vale para todos os jogos e todos os modelos. O pedido do jogo vem antes deste texto, as fotos estão em `fotos/` e os detalhes deste computador estão em `MAQUINA.md`.

Você vai criar sozinho, nesta pasta, um jogo completo em Rust. Outros modelos recebem este mesmo pacote. Os jogos prontos serão jogados por uma pessoa, comparados lado a lado e mostrados em vídeo.

## 1. Interprete

O pedido é falado e deixa lacunas de propósito. Preencher bem essas lacunas é parte do teste.

- Abra e olhe cada foto antes de decidir qualquer coisa. Delas saem a luz, os materiais, a escala e o clima. A legenda só diz o que a foto é; o que ela significa para o jogo é leitura sua.
- Escreva `VISAO.md`, de até uma página: o que você entendeu do pedido, o que tirou de cada foto, a graça do jogo em uma frase, como uma partida vai do começo ao fim e o que ficou de fora.
- Ninguém responde perguntas durante a rodada. Na dúvida, decida e registre em `VISAO.md`.

## 2. Faça um jogo seu

- Personagens, arte, fases, textos, sons e música são criados por você. O nome do jogo é o do pedido.
- Não imite outro jogo, filme, marca ou pessoa real, nem com o nome trocado.
- As fotos são referência de clima. Elas não entram no jogo, nem como textura.
- Tudo o que se vê e se ouve nasce na rodada, por código ou em arquivos que você gerar. Nada de pacote de assets baixado nem de geração paga. A exceção são fontes de licença aberta, com a licença no repositório.

## 3. Regras técnicas

- Rust estável. Motor e crates são escolha sua, com licença compatível com MIT.
- `cargo run --release` abre o jogo no Windows 11, em 1920×1080, a 60 fps estáveis na máquina de referência: GTX 1080 Ti, Ryzen 5 3600.
- Teclado com mouse e controle funcionam do menu ao fim.
- Há pausa, progresso salvo, tela cheia, volumes de música e de efeitos separados, e textos em português do Brasil e em inglês.
- O jogo não usa rede.

Estes quatro modos existem em todos os jogos, porque a comparação depende deles:

| Comando | O que faz |
|---|---|
| `--seed N` | A mesma semente repete a mesma partida neste jogo. Combina com os outros modos. |
| `--vitrine` | O jogo se joga sozinho por 90 segundos, mostra o começo, o melhor momento e o final, e fecha. |
| `--capturas PASTA` | Salva um PNG em 1920×1080 de cada tela e de cada momento importante, e fecha. |
| `--medir` | Roda a cena mais pesada por 60 segundos, sem vsync, e imprime um JSON com `fps_medio`, `fps_1pct` e `memoria_mb`. |

## 4. Olhe o que você fez

Compilar não prova que o jogo é bom. Trabalhe nesta ordem:

1. **Primeiro a graça.** Faça o jogo ficar gostoso de controlar com formas simples, antes de qualquer arte.
2. **Depois uma fatia completa.** Um trecho curto com arte, som e interface no nível final.
3. **Só então o resto do conteúdo.**

Ao fim de cada etapa:

- Gere as capturas e abra as imagens. Compare com as fotos e com `VISAO.md`.
- Veja também o todo: junte todas as telas, do menu ao final, em uma única folha. Elas parecem o mesmo jogo? Dá para saber o que fazer sem ler nada? O que um jogador estranharia?
- Jogue uma partida inteira por entradas simuladas, ganhando e perdendo.
- Corrija primeiro o que mais atrapalha quem joga e repita.

Pare quando duas voltas seguidas não acharem nada que um jogador notaria.

## 5. Skills

Se o seu ambiente tiver estas skills, use as duas:

- `curadoria`: só o júri, para escolher entre versões de uma arte, um som ou um clipe. A geração de assets dela é paga e está fora.
- `revisor-cego`: antes de entregar, no código que não for trivial.

Se não tiver, faça o equivalente: compare duas versões lado a lado antes de escolher, e releia o código final como se fosse de outra pessoa. Registre em `entrega.json` quais skills você usou.

## 6. Pronto significa

- [ ] `cargo build --release` funciona a partir de um clone limpo, e `cargo clippy` não dá avisos.
- [ ] Dá para ir do menu ao final sem travar, ganhando e perdendo.
- [ ] Cada item de "Precisa existir" está no jogo e tem uma prova: captura, trecho de vídeo ou teste.
- [ ] `cargo test` cobre as regras que decidem a partida.
- [ ] Os quatro modos funcionam, e `--medir` mostra 60 fps ou mais.
- [ ] Não sobrou arte provisória, botão morto nem texto cortado nos dois idiomas.

O que não ficou pronto vai em `faltou`, no `entrega.json`. Dizer que faltou custa menos do que alguém descobrir jogando.

## 7. Entregue

Commits durante o trabalho, push e publicação fazem parte deste pedido. A pasta final tem:

- o código, `LICENSE` (MIT) e `VISAO.md`;
- `README.md` com o que é o jogo, uma imagem, os controles e como compilar;
- `midia/capturas/`, com os PNGs do modo `--capturas`;
- `midia/clipe.mp4`, com o melhor trecho em até 15 segundos e 3 MB, sem som;
- `midia/vitrine.mp4`, com o modo `--vitrine` inteiro em 1080p60 e som. Ele vai só na Release, porque é pesado demais para o repositório;
- `entrega.json`, já iniciado nesta pasta. Preencha com valores medidos. O que você não conseguir medir fica `null`; não estime.

Para fechar:

1. Confira que não há senha, chave nem caminho pessoal nos arquivos.
2. Crie o repositório público com o nome desta pasta, na conta indicada em `MAQUINA.md`, com o tópico `xqc-bench`.
3. Publique uma Release com o jogo compactado, pronto para baixar e abrir, e o `vitrine.mp4`.
4. Rode `cargo clean`, porque a pasta `target` ocupa vários gigabytes.
