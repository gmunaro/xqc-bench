# Barrel Sim

> Baseado no conceito de *Surfing* (xQc): simulador de surfe focado na física real da água, com ondas oceânicas quebrando em tubo.

## O pedido

Quero um simulador de surfe onde **a água é a estrela absoluta**. Nada de um boneco deslizando num trilho invisível sobre um plano azul parado: quero **ondas oceânicas simuladas em tempo real** formando parede, crista, lip caindo em **tubo (barrel)** e espuma espessa! A prancha precisa obedecer à água: quando você desce a parede (drop), a gravidade e a inclinação da onda aceleram você; quando crava a borda (carve / bottom turn), o spray voa e você sobe para atacar o lip ou freia para se encaixar bem fundo dentro do tubo antes que a cortina de água feche! Quero som pesado de oceano, luz atravessando a água turquesa do tubo e aquela adrenalina de sair vivo pela boca da onda.

## As fotos

- `1-tubo-gigante.jpg`: surfista dentro da boca de uma onda gigante quebrando em tubo com cortina de espuma.
- `2-carve-crista.jpg`: surfista cravando a borda na crista da onda e levantando leque de spray.
- `3-drop-espuma.jpg`: surfista descendo a parede de uma onda agitada cercado por espuma.

## O todo

Você escolhe o pico / condição do mar (pelo menos três condições distintas: beach break amigável, point break longo para tubos e recife pesado com ondas grandes), rema para entrar na série, escolhe a onda certa e tenta extrair a melhor linha possível até a onda morrer na areia. A sessão tem pontuação baseada em fluidez, velocidade, tempo real dentro do tubo, carves limpos e aéreos — com modo livre para ficar pegando ondas sem parar e um modo desafio/bateria para fechar uma meta de pontos.

## Precisa funcionar

1. **Onda oceânica simulada com tubo:** superfície 3D dinâmica com parede, crista, lip que arremessa à frente formando um tubo atravessável, e espuma/whitewater — tudo legível com segundos de antecedência.
2. **Física real de prancha na onda:** remar, drop, trim (manter linha alta na parede), bottom turn, cutback, frear para entrar no tubo e cair (wipeout) se o lip acertar você ou se a borda travar. A velocidade nasce da inclinação da água e do bombeio (pumping), não de um acelerador artificial.
3. **Efeitos visuais da água:** transparência/luz na parede da onda, rastro na água, spray proporcional à força do carve e espuma borbulhando na base.
4. **Três condições/picos jogáveis:** variação real de altura, velocidade, formato do tubo e direção da quebra (esquerda/direita).
5. **Áudio oceânico reativo:** som do mar que muda drasticamente quando você entra dentro do tubo (abafado e grave), chiado da quilha/borda cortando a água e estrondo da quebra.
6. **Câmera cinematográfica:** câmera de acompanhamento estável que entra no tubo com você (e opção de alternar ângulo) sem mergulhar para baixo da malha da água.

## Onde esse tipo de jogo quebra

- A água parece gelatina uniforme ou um tubo rígido pré-animado sem relação com a prancha.
- Não dá para saber onde a onda vai fechar; o wipeout parece aleatório.
- A prancha vira um barco motorizado que ignora a gravidade e a parede da onda.

## Você decide

Estilo visual (estilizado luminoso ou realista em wgpu/shaders customizados), câmera padrão (3ª pessoa próxima ou opção 1ª pessoa dentro do tubo), sistema exato de pontuação da bateria e animações do surfista.
