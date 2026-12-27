# Como avaliar e comparar

## 1. Portão objetivo

Vale sim ou não, igual para todos os modelos. Ninguém edita o jogo de um modelo à mão depois que a rodada acaba.

| Item | Como conferir |
|---|---|
| Compila | `cargo build --release` num clone limpo |
| Jogo completo | Dá para ir do menu ao final (vitória e derrota) sem travar |
| Modos do benchmark | `--seed`, `--capturas`, `--vitrine` e `--medir` funcionam |
| Desempenho | `--medir` registra 60 fps ou mais na máquina de referência |

Quem falha no portão continua visível no site e nos vídeos (mostrando exatamente o que quebrou), com status "não passou" e sem entrar no ranking de notas.

## 2. Teste cego de quem joga

Jogue cada versão por pelo menos 10 a 20 minutos sem saber qual modelo a criou. Peça a um agente para copiar os executáveis do mesmo jogo como `A`, `B`, `C`... e salvar a tabela de correspondência num arquivo que só é aberto depois de dar todas as notas.

| Critério | Peso | O que responde |
|---|---:|---|
| Diversão e game feel | 30 | Deu vontade de jogar "só mais uma"? O controle responde bem? |
| Interpretação do conceito | 20 | Capturou a essência da ideia do xQc e das fotos e elevou para v2.0? |
| Visual, áudio e coesão | 20 | Tudo parece o mesmo jogo? Dá impacto assistir no vídeo? |
| Acabamento e UX | 15 | Menu, HUD, câmera, reinício e primeira partida funcionam sem atrito? |
| Profundidade e rejogabilidade | 10 | Há risco-recompensa, variedade ou domínio de mecânica? |
| Técnica | 5 | Código limpo, testes úteis, clippy limpo e FPS estável? |

Régua: **2** quebrado/irritante, **5** protótipo jogável mas esquecível, **8** divertido de verdade, **10** nível indie comercial.
Total = soma de `(nota × peso) / 10`.

## 3. Segundo sinal: júri visual (`curadoria`)

A skill `curadoria` pode avaliar capturas e clipes de forma cega (opções embaralhadas sem nome do modelo). Como modelos da família Claude e Gemini competem no próprio benchmark, o veredito do júri entra como sinal secundário ao lado da nota humana — quem define a nota oficial é quem joga.

## 4. Transparência e limites

- **Uma rodada é uma amostra:** diferenças pequenas (ex.: 2 ou 3 pontos) são empate técnico; se ficar apertado, rode de novo.
- **Harness faz parte do resultado:** sempre publique `modelo`, `esforco`, `ambiente` e `skills` junto da nota.
- **Mesma versão de prompt:** só compare diretamente rodadas com o mesmo hash em `bench`.

## 5. Formato dos resultados

Cada avaliação fica em `resultados/<jogo>/<modelo>/`, com o `entrega.json` do jogo e este `notas.json`:

```json
{
  "jogo": "02-cheese-wheel",
  "modelo": "opus-5-6",
  "portao": {
    "compila": true,
    "partida_completa": true,
    "modos": true,
    "fps": true
  },
  "notas": {
    "diversao": 8,
    "interpretacao": 8,
    "visual_som": 7,
    "acabamento": 7,
    "profundidade": 7,
    "tecnica": 8
  },
  "total": 76.5,
  "juri": null,
  "melhor_momento": "Equilíbrio na espátula com o queijo quase no fim",
  "pior_problema": "Câmera trava no canto da panela"
}
```
