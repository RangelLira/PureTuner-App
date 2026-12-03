# Changelog — Pure Tuner

O que mudou em cada versão. Até 02/12/2026 nenhuma chegou à produção:
1.0 e 1.1 foram só para o teste fechado da Play Store; 1.2 ainda não foi
enviada.
`versionName` / `versionCode` ficam em `android/app/build.gradle`.

## 1.2 (versionCode 4) — 2026-11-18

### Alterado
- **Ícone do app**: o diapasão em P ficou menor (de 81% para 58% da
  altura), com as três pontas aparadas e traço um pouco mais grosso, e é
  centralizado pelo centro óptico: antes era pela caixa delimitadora, e a
  haste longa à esquerda puxava o peso visual pro lado. Virou adaptive
  icon (fundo laranja + símbolo vetorial na zona segura), então o launcher
  aplica a própria máscara (círculo, squircle…) sem cortar. Também ganhou
  versão monocromática pros ícones temáticos do Android 13+. PNGs legados
  e ícone da loja (`logo/icone-512.png`) regenerados a partir da mesma geometria
  (`scripts/icon/`).
- **Sobre** e **site**: textos reescritos com as cinco ferramentas. O
  Sobre só descrevia o Afinador e mostrava a versão 1.0.0; o site não
  tinha o Campo Harmônico, o Montar acorde, o 6/8 nem o tap tempo.
- **Metrônomo**: número do BPM centralizado no círculo, na mesma linha dos
  botões − e +, e fonte maior (52 → 60). O rótulo "BPM" ficou fixo logo
  abaixo, sem empurrar o número pra cima.
- **Busca de acordes** aceita as grafias de cifra além do símbolo do app:
  7M / 7+ (sétima maior), m7M, º, ø, m7(5-), 7(9-), 7(4), tons com bemol
  (Db = C#) e ♯/♭. Cada grafia que casa é uma linha própria na lista e o
  acorde é mostrado com a grafia digitada ("C7+"), com "mesmo acorde que
  Cmaj7" embaixo — o leigo que copiou o nome de uma cifra vê o mesmo nome.
  Maiúsculas e minúsculas são ignoradas, exceto no "M" (Cm7M ≠ Cm7m).
- **Campo Harmônico**: nomes dos graus revisados, todos no sistema de
  funções (secundários = relativas dos principais). Maior: ii =
  Subdominante relativa, iii = Dominante relativa. Menor: v = Dominante
  menor (era "Dominante", mas sem sensível não tem a força da dominante),
  VI = Subdominante relativa, VII = Dominante relativa.
- **Campo Harmônico**: disco um pouco maior, aros externo e do meio mais
  finos e aro interno mais largo — os diminutos não ficam mais apertados.
- **Círculos de Acordes, Escalas e Metrônomo**: texto centralizado de
  verdade (ficava baixo); nome do acorde maior, e os nomes longos
  ("C#m7(b5)") só encolhem o necessário; "BPM" mais perto do número.
- **Ajustes visuais**: Afinador sem o contador de cents (só a frase de
  status, maior); chips de compasso e subdivisão do Metrônomo em azul;
  mais espaço entre as notas e o texto explicativo em Acordes e Escalas;
  barra inferior um pouco mais alta; escalas "Blues Maior/Menor" viram
  "Penta Blues Maior/Menor".
- **Busca de acordes**: primeira letra sempre maiúscula (o leigo não
  precisa do shift pro "C").

### Novo
- **Orientação das cordas** (D-022), em Acordes, Escalas e Montar acorde:
  "Orientação ↑" (padrão, Mi grave embaixo) ou "Orientação ↓" (Mi grave
  em cima), à esquerda da linha do `1 / 5`; salva no aparelho. O `1 / 5`
  ficou maior, na mesma fonte e cor dos controles.
- **Montar acorde** (aba Acordes): o usuário marca notas no braço
  (toque, pestana arrastando na vertical, cordas soltas/abafadas, até a
  casa 15) e o app mostra as notas, o grau de cada uma e o nome do acorde
  assim que ele forma um acorde de verdade — inclusive inversões ("C/E").
  Ao concluir, o acorde montado aparece como "Personalizado", seguido dos
  formatos convencionais do mesmo acorde; trocar o tom o transpõe.
- **Graus acima das notas** em Acordes e Escalas, em notação brasileira
  (T, 3m, 3M, 5J, 7m, 7M…).

### Corrigido e ajustado (2026-12-03, ainda dentro da 1.2 — não enviada)
- **Tela travada em retrato** (D-020): o app aceitava paisagem sem ter
  layout para ela e ficava desorganizado ao girar o celular.
- **Acordes mais limpo**: um só botão, "Buscar acorde"; o Montar acorde
  virou "Montar meu acorde" dentro da busca, acima do Cancelar.
- **Destro/Canhoto** (Acordes e Escalas): deixou de ser chip e virou
  texto maior à direita da linha do `1 / 5`, alinhado ao fim do braço,, que não mudou de lugar.
- **Chips de notas** com largura igual, previstos para 7 notas e grafias
  com ♭/♯ (até 3 caracteres), nota centralizada.
- **Títulos alinhados**: Acordes, Escalas e Campo estavam 8 pt mais
  altos que Afinador e Metrônomo (e o do Campo, menor). Agora todos na
  mesma altura e tamanho, alinhados com o "?". Em Escalas, o espaço
  abaixo do botão da escala ficou igual ao dos Acordes (12 pt).
- **Campo: Escolha o Tom** — tocar no centro do disco abre a mesma grade
  de tons da aba Acordes (padrão do app); mantém maior/menor e gira o
  disco até o tom escolhido.
- **Sobre**: a rolagem parava no meio e o contato (GitHub, e-mail,
  privacidade) nunca aparecia. O card agora tem altura fixa, o texto rola
  dentro dele até o fim com barra lateral visível, o "Fechar" fica fixo
  no rodapé e tocar fora do card também fecha.

### Organização (sem efeito no app)
- Documentação no padrão da Contest Software: `PRD.md`, `UserFlow.md`,
  `StyleGuide.md`, `TechSpec.md` e `Decisions.md` criados a partir do
  antigo `CLAUDE.md`, que virou só a porta de entrada.
- Imagens organizadas: ícone em `logo/` (agora também em SVG), material
  da loja em `store/` (prints renomeados para `NN-tela.jpeg`).
  `PRODUCT.md` e o `ROADMAP.md` de Escalas foram para
  `documentation/archive/`.

## 1.1 (versionCode 3) — 29/10/2026

### Novo
- **Aba Campo Harmônico**: círculo das quintas giratório com 3 aros
  (maiores, relativas menores, diminutos) e janela fixa no topo mostrando
  os 7 acordes do campo. Arrastar gira o disco e encaixa no setor mais
  próximo; tocar num setor gira até ele.
  - Quatro tipos de campo: Maior, Maior com Sétima, Menor Natural e Menor
    Natural com Sétima.
  - Lista dos 7 acordes em matriz 3-2-2, na ordem dos graus, com o grau
    (I, ii…) acima e a função abaixo (Tônica, Subdominante, Dominante,
    Subdominante fraca, Dominante fraca, Variante tônica, Relativa
    menor/maior). Tônica em laranja, demais em azul-escuro.
  - Tocar num acorde abre a aba Acordes já nele.
  - Armadura de clave mostra só a quantidade ("3 bemóis", "Sem acidentes").
  - O setor da base do círculo é sempre Sol♭ maior / Mi♭ menor (nunca
    Fá♯ maior, que teria Mi♯ como 7º grau).

### Alterado
- **Barra inferior**: emojis trocados por ícones SVG desenhados no mesmo
  estilo (diapasão, metrônomo analógico, diagrama de acorde, notas,
  círculo das quintas). O ícone da aba ativa fica laranja junto com o
  nome; os demais ficam cinza.

## 1.0 (versionCode 1 e 2) — primeira versão (teste fechado)

- Afinador (autocorrelação com correção de oitava, agulha com física de
  mola, tela sempre acesa enquanto ouve).
- Metrônomo (compassos 1/4 a 4/4 e 6/8, subdivisões, tap tempo, continua
  tocando em segundo plano).
- Acordes (busca por nome, 5 shapes CAGED por acorde) e Escalas
  (16 escalas × 5 shapes), ambos com modo canhoto.
- Tela Sobre com política de privacidade.
- versionCode 2 foi só reenvio à Play Console (o 1 foi rejeitado), sem
  mudança de funcionalidade.
