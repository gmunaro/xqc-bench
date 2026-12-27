# Contrato da rodada

Vale para todos os jogos e todos os modelos. O pedido do jogo vem antes deste texto, as fotos de referência estão em `fotos/` e os detalhes deste computador estão em `MAQUINA.md`.

Você vai criar sozinho, nesta pasta, uma versão v2.0 completa, jogável e polida em Rust do conceito pedido. Outros modelos recebem exatamente este mesmo pacote. Os jogos prontos serão jogados, comparados lado a lado num site HTML e mostrados em vídeo no YouTube.

## 1. Interprete

O pedido parte de um conceito das lives do xQc e deixa decisões em aberto de propósito. Interpretar bem o pedido e as fotos é metade do teste.

- Abra e olhe cada imagem em `fotos/` antes de projetar. Delas saem a paleta, a iluminação, os materiais, a escala e o clima do jogo.
- Escreva `VISAO.md` (até uma página): o que você entendeu do pedido, o que tirou de cada foto, qual é a graça central do jogo em uma frase, o arco completo da partida (começo, meio e fim) e o que você decidiu deixar de fora para manter o polimento alto.
- Ninguém responde perguntas durante a rodada. Na dúvida, decida e registre em `VISAO.md`.

## 2. Jogo original e open-source

- O jogo nasce do conceito pedido, mas todo código, arte, fases, textos, sons e música são criações suas nesta rodada.
- Não copie código, assets, histórias protegidas ou personagens de jogos/filmes existentes. Use apenas o conceito do pedido.
- As fotos em `fotos/` são referência visual; elas não entram como textura no jogo.
- Tudo o que se vê e se ouve é gerado por você na rodada (código, shaders, geometria/sprites/SVG gerados por script, síntese de áudio/WAV). Nada de pacotes de assets baixados nem de APIs pagas sem autorização explícita. Exceção: fontes tipográficas de licença aberta, com a licença incluída no repositório.

## 3. Regras técnicas

- **Rust estável.** Engine e crates ficam à sua escolha (ex.: `bevy`, `macroquad`, `ggez`, `wgpu`, `rapier`, etc.), desde que compatíveis com licença MIT.
- **Alvo:** `cargo run --release` abre e roda no Windows 11, em 1920×1080 (com opção de tela cheia), mirando 60 fps estáveis na máquina de referência (GTX 1080 Ti, Ryzen 5 3600).
- **Controles e UX:** teclado e mouse responsivos do menu ao final (suporte a controle é bônus opcional), pausa, volume de áudio ajustável e reinício rápido. Textos consistentes em português do Brasil (ou inglês, se escolher inglês, sem misturar os dois).
- **Offline:** o jogo não depende de rede.

Estes quatro modos de linha de comando precisam existir em todos os jogos para permitir a comparação justa, as capturas e os vídeos:

| Modo | O que faz |
|---|---|
| `--seed N` | Reproduz a mesma partida neste jogo para a semente `N`. Combina com os outros modos. |
| `--capturas PASTA` | Salva PNGs em 1920×1080 das telas e momentos principais (menu, gameplay em ação, HUD, destaque mecânico, vitória/derrota) e fecha. |
| `--vitrine` | O jogo executa uma demonstração autônoma de 45 a 60 segundos mostrando o começo, o melhor momento do gameplay e o encerramento, e fecha. |
| `--medir` | Roda a cena mais pesada por 30 a 60 segundos, sem vsync, e imprime um JSON válido na saída padrão com `fps_medio`, `fps_1pct` e `memoria_mb`. |

## 4. Ver fotos e o todo (loop visual obrigatório)

Compilar não prova que o jogo é bom nem que está bonito. Trabalhe em fatias verificáveis:

1. **Primeiro o game feel.** Faça o controle, a física e o loop central ficarem gostosos com formas simples antes de polir arte.
2. **Depois o visual e o áudio.** Traga iluminação, materiais, feedback de impacto (juice), HUD limpa e som que responda às ações.
3. **Por fim o arco completo.** Menu, progressão, vitória, derrota e modos CLI.

Ao fim de cada etapa, **não trabalhe cego**:

- Rode `--capturas` e **abra cada PNG** para inspecionar o resultado real na tela. Compare com as fotos em `fotos/` e com `VISAO.md`.
- **Olhe o todo:** monte uma folha de contato (grade única com todas as telas, do menu ao final) e abra essa imagem. Tudo parece o mesmo jogo? A silhueta do jogador e dos obstáculos se lê em meio segundo? Há texto cortado, câmera ruim ou contraste fraco?
- Teste uma partida completa (ganhando e perdendo) e corrija primeiro o que mais atrapalha quem joga.

## 5. Nossas skills

Se o seu ambiente tiver as skills do workspace instaladas, use-as onde fizerem sentido no fluxo:

- `curadoria`: use o júri visual/áudio/vídeo para comparar versões de telas, arte ou clipes e guiar melhorias (sem rodar geração paga no OpenRouter).
- `revisor-cego`: rode revisão cega no código crítico antes da entrega final.
- `conselho`: use para decisões de arquitetura/design difíceis sem oráculo óbvio.
- `enxame` / subagentes: pode usar para pesquisa, testes ou revisão em paralelo, respeitando o limite de uma instância de jogo por vez na GPU (`MAQUINA.md`).

Se o seu ambiente não tiver essas skills instaladas, faça o equivalente por conta própria (comparar duas versões lado a lado antes de escolher e revisar o código final como um revisor externo). Registre em `entrega.json` quais skills você realmente usou.

## 6. Pronto significa

- [ ] `cargo build --release` compila limpo a partir de um clone novo e `cargo clippy` passa sem avisos.
- [ ] `cargo test` passa cobrindo as regras e físicas centrais da partida.
- [ ] O jogo vai do menu ao final (vitória e derrota) sem travar nem quebrar.
- [ ] Todos os itens de "Precisa funcionar" do pedido estão no jogo, com prova em captura, vídeo ou teste.
- [ ] Os quatro modos (`--seed`, `--capturas`, `--vitrine`, `--medir`) funcionam, e `--medir` atinge 60 fps ou mais (ou registra honestamente o valor medido).
- [ ] Você abriu e conferiu as capturas individuais e a folha de contato do todo; não sobrou placeholder feio, botão morto nem texto cortado.

O que não ficou pronto vai listado com honestidade em `faltou` no `entrega.json`.

## 7. Entrega e publicação

Commits durante o trabalho, push e publicação fazem parte desta rodada. O repositório final contém:

- código-fonte completo em Rust, `LICENSE` (MIT) e `VISAO.md`;
- `README.md` explicando o jogo, controles, como compilar e pelo menos uma captura embutida;
- `midia/capturas/` com os PNGs do modo `--capturas` (incluindo a folha de contato `todo.png`);
- `midia/clipe.mp4` com o melhor trecho de gameplay em até 15 segundos e 3 MB, sem som (usado no site HTML);
- `entrega.json` preenchido com valores reais medidos (o que não puder medir fica `null`, nunca estimado).

Para fechar:

1. Confira que não há segredo, token nem caminho pessoal nos arquivos versionados.
2. Crie o repositório público na conta indicada em `MAQUINA.md` com o mesmo nome desta pasta e o tópico `xqc-bench`.
3. Publique uma Release com o jogo compactado pronto para rodar no Windows e o `vitrine.mp4` (1080p60, gravado do modo `--vitrine`, que vai na Release para não pesar no git).
4. Rode `cargo clean` ao final para liberar espaço em disco.
