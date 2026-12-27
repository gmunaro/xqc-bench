# Como comparar

## 1. Portão

Vale sim ou não, igual para todos. Ninguém conserta o jogo de um modelo à mão.

| Item | Como conferir |
|---|---|
| Compila | `cargo build --release` num clone limpo |
| Tem começo, meio e fim | Uma partida do menu ao final |
| Tem os quatro modos | `--seed`, `--vitrine`, `--capturas` e `--medir` |
| Roda bem | `--medir` com 60 fps ou mais |

Quem não passa aparece no resultado como "não passou", com o motivo, e sem nota.

## 2. Notas de quem joga

Jogue pelo menos vinte minutos cada versão, sem saber de quem é. Peça a um agente para copiar os `.exe` do mesmo jogo como `A`, `B` e `C` e guardar a chave num arquivo que você só abre depois de dar as notas.

| Critério | Peso | A pergunta |
|---|---:|---|
| Diversão e controle | 30 | Deu vontade de jogar de novo? |
| Interpretação | 20 | Entendeu o pedido e as fotos, e preencheu bem o que não foi dito? |
| Visual e som | 20 | Tudo parece do mesmo jogo? |
| Acabamento | 15 | Menus, textos, erros e primeira partida estão resolvidos? |
| Profundidade | 10 | A segunda hora é diferente da primeira? |
| Técnica | 5 | O código, os testes e o desempenho se sustentam? |

Régua: **2** irrita, **5** funciona e se esquece, **8** eu jogaria de novo, **10** eu pagaria. O total é a soma de nota × peso ÷ 10.

## 3. Júri

A skill `curadoria` compara as capturas e os vídeos sem saber o autor. Os jurados são Opus e Gemini, e os dois também competem. Por isso o voto do júri é só um segundo sinal: aparece ao lado da nota e não entra no total.

## 4. O que não concluir

- Uma rodada por modelo é uma amostra só. Diferença pequena não define vencedor. Quando dois modelos ficarem perto, rode os dois de novo.
- O ambiente faz parte do resultado. Ferramentas, skills e instruções globais mudam de um programa para outro. Publique `ambiente`, `esforco` e `skills` junto da nota.
- Compare modelos só com o mesmo valor em `bench`, que é a versão destes pedidos.

## 5. Formato

Cada resultado fica em `resultados/<jogo>/<modelo>/`, com o `entrega.json` do modelo e este `notas.json`:

```json
{
  "jogo": "01-correio-balistico",
  "modelo": "opus-5-6",
  "portao": { "compila": true, "partida_completa": true, "modos": true, "fps": true },
  "notas": {
    "diversao": 8,
    "interpretacao": 7,
    "visual_som": 8,
    "acabamento": 6,
    "profundidade": 7,
    "tecnica": 9
  },
  "total": 74.5,
  "juri": null,
  "melhor_momento": "exemplo",
  "pior_problema": "exemplo"
}
```
