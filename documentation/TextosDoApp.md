# Textos do app — Pure Tuner 1.2 (para revisão)

Levantado do código em 2026-12-03: todos os textos que o usuário lê, por
tela. Marque o que quiser enxugar ou reescrever; depois aplicamos de uma
vez antes da versão final. Os textos do Sobre também estão no site
(`docs/index.html`): o que mudar num, revisar no outro.
Entre chaves `{ }` = parte que muda conforme o que está na tela.

---

## Geral

- Abas: Afinador · Metrônomo · Acordes · Escalas · Campo
- Botão `?` (todas as telas): abre o Sobre

## Afinador

- Título: Afinador
- Subtítulo parado: Pressione Iniciar para começar
- Subtítulo ouvindo: Toque uma corda para afinar
- Estado da agulha: Aguardando sinal... · Afinado! · Quase lá... · Muito agudo · Muito grave
- Botão: Iniciar / Parar
- Erro de microfone: Não foi possível acessar o microfone. Verifique as permissões do app.

## Metrônomo

- Título: Metrônomo
- Subtítulo parado: Pressione Iniciar para começar
- Subtítulo tocando: Toque com o metrônomo
- Unidade: BPM
- Dica abaixo do BPM: Toque para marcar o tempo · segure para digitar
- Modal Compasso: 1/4 · 2/4 · 3/4 · 4/4 · 6/8
- Modal Subdivisão: Semínima · Colcheia · Tercina · Semicolcheia (no 6/8: Colcheia · Semicolcheia)
- Modal de digitar: Informe o BPM · Cancelar / OK
- Botão: Iniciar / Parar

## Acordes

- Título: Acordes
- Botão: Buscar acorde
- Linha do braço: Orientação ↑ / Orientação ↓ · `1 / 5` (ou Personalizado) · Destro / Canhoto
- Botões: Anterior / Próxima
- Sem desenho: Acorde não disponível
- Modal do tom: Escolha o Tom · Cancelar
- Modal de busca:
  - título: Buscar Acorde
  - exemplo no campo: Ex.: C, Em7(b5), F#m...
  - campo vazio: Digite o nome de um acorde para buscar.
  - sem resultado: Acorde não encontrado.
  - abaixo de uma grafia alternativa: mesmo acorde que {Cmaj7}
  - Montar meu acorde · Cancelar

### Montar acorde

- Instruções (no lugar da descrição): Toque nas casas para marcar notas e no círculo da corda para soltá-la ou abafá-la. Arraste na vertical para fazer pestana e para o lado para subir no braço. Segure uma nota para torná-la a tônica.
- Botões: Voltar (braço vazio) ou Limpar · Concluir
- Dicas enquanto monta:
  - 1 nota: Marque mais notas para formar o acorde.
  - 2 notas, quinta: {Quinta justa}: o power chord, tônica e quinta sem a terça.
  - 2 notas, outro intervalo: Intervalo de {terça maior}. Marque mais uma nota para formar a tríade.
  - acorde só com outra tônica: Com {C} como tônica, essas notas não formam um acorde. Segure a nota {A} para ler como {Am7}.
  - não forma acorde: Essas notas não formam um acorde — veja o grau de cada uma.
  - inversão: Inversão: o baixo é {E}, não a tônica.
- Nomes dos intervalos (usados nas dicas): Uníssono · Segunda menor · Segunda maior · Terça menor · Terça maior · Quarta justa · Trítono · Quinta justa · Sexta menor · Sexta maior · Sétima menor · Sétima maior

### Descrição de cada tipo de acorde (texto abaixo das notas)

- **C** (`major`): Tríade com terça maior e quinta justa. Som brilhante e resolvido — a base da harmonia tonal ocidental.
- **Cm** (`minor`): Tríade com terça menor e quinta justa. Som mais escuro e introspectivo que o maior, muito usado em baladas e rock.
- **Cdim** (`dim`): Terça menor e quinta diminuta. Acorde tenso e instável, usado como passagem para resolver em outro acorde.
- **Cdim7** (`dim7`): Empilha terças menores. Simétrico e altamente tenso, clássico em jazz e trilhas de suspense.
- **Csus2** (`sus2`): Substitui a terça pela segunda. Som aberto e ambíguo, nem maior nem menor.
- **Csus4** (`sus4`): Substitui a terça pela quarta, criando tensão que pede resolução para a tríade maior.
- **C7sus4** (`7sus4`): Sétima dominante com a terça substituída pela quarta. Muito usado em introduções e levadas de rock e gospel.
- **C7alt** (`alt`): Dominante com tensões alteradas (b9, #9, #5). Típico do jazz para criar máxima tensão antes da resolução.
- **Caug** (`aug`): Terça maior e quinta aumentada. Som tenso e ambíguo, comum em passagens cromáticas e jazz.
- **C6** (`6`): Tríade maior acrescida da sexta. Som suave e nostálgico, comum em jazz e swing.
- **C6/9** (`69`): Acorde com sexta e nona sobre a tríade maior. Sonoridade rica, típica de finais de música e jazz.
- **C7** (`7`): Tríade maior com sétima menor. O acorde dominante clássico do blues, funk e rock.
- **C7(b5)** (`7b5`): Dominante com a quinta abaixada. Som tenso, comum em jazz e substituições tritônicas.
- **C7(sg)** (`7sg`): Variação de voicing do acorde de sétima dominante.
- **Caug7** (`aug7`): Sétima dominante com quinta aumentada. Cria forte tensão antes de resolver, comum no jazz.
- **C9** (`9`): Sétima dominante acrescida da nona. Som mais colorido, muito usado em funk e R&B.
- **C9(b5)** (`9b5`): Nona dominante com a quinta abaixada. Sonoridade tensa, usada em harmonias de jazz mais elaboradas.
- **Caug9** (`aug9`): Nona dominante com quinta aumentada. Combina a tensão da quinta alterada com o colorido da nona.
- **C7(b9)** (`7b9`): Dominante com nona abaixada. Som tenso e dissonante, clássico em cadências de jazz.
- **C7(#9)** (`7#9`): Dominante com nona aumentada — o acorde usado por Jimi Hendrix. Mistura maior e menor no mesmo acorde.
- **C11** (`11`): Empilha até a décima primeira sobre o dominante. Sonoridade densa, comum em jazz modal.
- **C9(#11)** (`9#11`): Nona dominante com a décima primeira aumentada. Cor lídio-dominante, comum no jazz fusion.
- **C13** (`13`): Empilha até a décima terceira sobre o dominante. O acorde de tensão mais completo da harmonia funcional.
- **Cmaj7** (`maj7`): Tríade maior com sétima maior. Som suave e sonhador, marca registrada da bossa nova e do jazz.
- **Cmaj7(b5)** (`maj7b5`): Sétima maior com a quinta abaixada. Cor incomum, usada em harmonias mais ousadas do jazz.
- **Cmaj7(#5)** (`maj7#5`): Sétima maior com quinta aumentada. Som etéreo e tenso ao mesmo tempo, comum em jazz moderno.
- **Cmaj9** (`maj9`): Sétima maior acrescida da nona. Sonoridade aberta e sofisticada, típica da bossa nova.
- **Cmaj11** (`maj11`): Sétima maior estendida até a décima primeira. Textura densa e moderna, comum no jazz contemporâneo.
- **Cmaj13** (`maj13`): Sétima maior estendida até a décima terceira. O acorde maior mais completo da harmonia funcional.
- **Cm6** (`m6`): Tríade menor acrescida da sexta. Som nostálgico, muito usado em jazz e valsas.
- **Cm7** (`m7`): Tríade menor com sétima menor. O acorde menor mais comum do jazz, funk e MPB.
- **Cm7(b5)** (`m7b5`): Menor com sétima e quinta abaixadas — o acorde meio-diminuto. Típico do 2º grau em progressões menores de jazz.
- **Cm9** (`m9`): Menor com sétima acrescida da nona. Sonoridade suave e sofisticada, comum em jazz e neo-soul.
- **Cm6/9** (`m69`): Menor com sexta e nona. Cor suave e jazzística, usada como acorde de repouso em tons menores.
- **Cm11** (`m11`): Menor estendido até a décima primeira. Textura aberta e modal, comum em jazz e fusion.
- **Cm(maj7)** (`mmaj7`): Menor com sétima maior. Som dramático e cinematográfico, clássico em trilhas sonoras.
- **Cm(maj7)(b5)** (`mmaj7b5`): Menor com sétima maior e quinta abaixada. Sonoridade rara e altamente tensa.
- **Cm(maj9)** (`mmaj9`): Menor com sétima maior e nona. Combina o drama da sétima maior com um colorido extra.
- **Cm(maj11)** (`mmaj11`): Menor com sétima maior estendido até a décima primeira. Harmonia densa e pouco comum.
- **Cadd9** (`add9`): Tríade maior com a nona adicionada, sem a sétima. Som aberto e moderno, muito usado no pop.
- **Cm(add9)** (`madd9`): Tríade menor com a nona adicionada, sem a sétima. Sonoridade suave e contemporânea.
- **Baixo invertido** (C/E, C/G…): Tríade maior tocada com o baixo em {Mi} em vez da fundamental. Cria uma linha de baixo melódica ou uma inversão do acorde.

## Escalas

- Título: Escalas
- Botão: nome da escala (abre o modal)
- Linha do braço: Orientação ↑ / ↓ · `1 / 5` · Destro / Canhoto
- Botões: Anterior / Próxima
- Modal do tom: Escolha o Tom (tons em solfejo: Dó, Dó#, Ré, Réb…) · Cancelar
- Modal da escala: Tipo de Escala · Cancelar

### Nome e descrição de cada escala

- **Maior**: A escala fundamental da música ocidental. Som alegre e estável, base do tonalismo. Usada no pop, rock e MPB. Cada modo grego é derivado das suas 7 notas.
- **Menor Natural**: Menor natural com som melancólico e expressivo. Muito usada no rock, metal e clássico. Relativa menor de uma escala maior: mesmas notas, outra tônica.
- **Menor Melódica**: Menor com 6ª e 7ª elevadas. No jazz é usada igual em subida e descida. Gera modos sobre acordes alterados e dominantes com tensões.
- **Menor Harmônica**: Menor com 7ª maior, criando a 2ª aumentada característica. Base de progressões clássicas e flamencas. Muito usada em metal e música árabe.
- **Pentatônica Maior**: 5 notas retiradas da escala maior, sem 4ª e 7ª. Som aberto e universal, funciona sobre qualquer progressão maior. Muito usada no country, blues e rock.
- **Pentatônica Menor**: As 5 notas mais clássicas do rock e blues. Funciona sobre progressões I–IV–V em tons maiores e menores. O shape mais aprendido por guitarristas no mundo.
- **Penta Blues Maior**: Pentatônica maior acrescida da b3 (blue note). Som cálido e expressivo, muito usado no country blues e rockabilly. Combina o brilho da maior com a ginga do blues.
- **Penta Blues Menor**: Pentatônica menor acrescida da blue note (b5). Essa nota dissonante cria tensão típica do blues e rock. Os 5 shapes cobrem toda a extensão do braço.
- **Jônio**: Primeiro modo da escala maior — idêntico à escala Maior. Som luminoso e estável, o modo mais comum na música ocidental tonal.
- **Dórico**: Segundo modo da maior. Menor com 6ª maior, som jazzístico e modal. Usado no jazz, funk e rock progressivo. Clássico sobre acordes m7.
- **Frígio**: Terceiro modo com b2, criando som espanhol e árabe. Muito usado no flamenco e metal. Característico pela resolução meio-tom acima da tônica.
- **Lídio**: Quarto modo com #4, som etéreo e sonhador. Favorito de compositores de trilha sonora. Funciona sobre acordes Maj7#11 e progressões não-funcionais.
- **Mixolídio**: Quinto modo: maior com b7. Som do blues, rock e música celta. Padrão sobre dominantes sem resolução. Base do rock clássico e da progressão I–bVII–IV.
- **Eólio**: Sexto modo, idêntico à Menor Natural. Relativa menor de uma escala maior. Som sombrio e emocional, base da harmonia em modo menor.
- **Lócrio**: Sétimo modo: o menos usado por ter tônica diminuta (b2, b5). Som instável e tenso. Aparece em metal extremo, jazz moderno e músicas de videogame.
- **Árabe**: Escala com duas segundas aumentadas (b2 e b6), criando som árabe e exótico. Base do flamenco, da música do Oriente Médio e do metal com sonoridade étnica.

## Campo Harmônico

- Título: Campo Harmônico
- Centro do disco: {Dó} · maior / menor
- Armadura: Sem acidentes · {1} sustenido / {2} sustenidos · {1} bemol / {2} bemóis
- Botão e modal Tipo de Campo: Campo Maior · Campo Maior com Sétima · Campo Menor Natural · Campo Menor Natural com Sétima · Cancelar
- Modal do tom: Escolha o Tom · Cancelar
- Função abaixo de cada acorde:
  - maior: I Tônica · ii Subdominante relativa · iii Dominante relativa · IV Subdominante · V Dominante · vi Relativa menor · viiº Dominante fraca
  - menor natural: i Tônica · iiº Subdominante fraca · III Relativa maior · iv Subdominante · v Dominante menor · VI Subdominante relativa · VII Dominante relativa

## Sobre (botão ?)

- Pure Tuner
- O canivete suíço do músico brasileiro
- Sobre o app
- O Pure Tuner reúne num só lugar as ferramentas do dia a dia de estudo: afinador, metrônomo, acordes, escalas e campo harmônico. Tudo em português, pensado para quem está aprendendo. Os diagramas do braço têm modo canhoto, e a corda grave pode ficar embaixo ou em cima.
- Afinador
- Toque uma corda e o app mostra a nota e se ela está baixa, alta ou afinada. Afinação padrão A 440 Hz. A tela fica acesa enquanto o afinador escuta.
- Metrônomo
- De 40 a 220 BPM, compassos de 1/4 a 4/4 e 6/8, subdivisões e acento no primeiro tempo. Toque no círculo do BPM no ritmo de uma música para descobrir o andamento; segure para digitar o valor. Continua tocando com o app em segundo plano.
- Acordes
- Busque o acorde do jeito que ele aparece na cifra (C7M, C7+, Cmaj7…) e veja até 5 formas de tocar, com as notas e o grau de cada uma. Na busca, em Montar meu acorde, marque as notas no braço e o app diz qual acorde você formou.
- Escalas
- 16 escalas em qualquer tom, cada uma com 5 desenhos no braço, as notas e os graus.
- Campo Harmônico
- Gire o círculo das quintas (ou toque no centro para escolher o tom) e veja os 7 acordes de cada tom, maior ou menor natural, com ou sem sétima, e a função de cada um: tônica, subdominante ou dominante.
- Versão
- 1.2
- Afinação padrão
- A 440 Hz
- Idioma
- Português (BR)
- Desenvolvido por
- Contest Software
- Contato
- Feito para músicos brasileiros
- Fechar

## Leitor de tela (acessibilidade — não aparece na tela)

- Orientação: corda grave embaixo. Tocar para pôr em cima / Orientação: corda grave em cima. Tocar para pôr embaixo
- Destro: tocar para mudar para canhoto / Canhoto: tocar para mudar para destro
- Contato do Sobre: Reportar problema no GitHub · Enviar e-mail · Política de Privacidade
- Fundo escuro do Sobre: Fechar Sobre
