# Roadmap — Pure Tuner

<!--
Só PRESENTE e FUTURO. Etapa concluída sai daqui e vai para Changelog.md.
Legenda: ⬜ a fazer · 🔧 em andamento · ⏸ bloqueado
-->

## Estado atual

03/12/2026 — o app **nunca foi para produção**. A versão 1.1
(versionCode 3) está só no **teste fechado** da Play Store, que não
conseguiu nenhum testador. A versão 1.2 (versionCode 4) foi revisada no
aparelho pelo Rangel e está **pronta para o mercado** (ver
`Changelog.md`); o AAB foi gerado para o novo teste fechado. Afinador,
Metrônomo, Acordes, Escalas e Campo Harmônico funcionais.

## Próximas etapas

- ⬜ **Revisar os textos do app** — lista completa em
  `documentation/TextosDoApp.md`. O Rangel quer enxugar e reescrever
  alguns antes da versão final; aplicar tudo de uma vez (Sobre + site
  juntos).
0. ⬜ **Teste fechado com serviço de testadores → produção** — conta
   pessoal criada depois de 13/11/2023: o Google exige, **por app**,
   ≥ 12 testadores inscritos sem interrupção nos 14 dias antes de pedir
   acesso à produção. Plano: enviar a 1.2 ao teste fechado e usar um
   serviço de testadores pago (serviço A DEFINIR). Antes de contratar,
   conferir: pessoas e aparelhos reais (sem emulador/bot), feedback por
   escrito, reposição de quem sair. Folga de testadores (15+). Preparar
   roteiro de teste por ferramenta e registrar o feedback recebido e o
   que mudou por causa dele (é perguntado no pedido de produção).
1. ⬜ **Navegar entre telas arrastando pro lado** (branch própria) — além
   da barra inferior. Conflita com gestos que já existem: disco do Campo
   e arraste horizontal no braço do Montar acorde. Regra proposta: o
   arraste dentro desses componentes é deles; fora, troca de tela.
   Provável dependência nova (`react-native-pager-view`) — pedir antes.
2. ⬜ **Revisão geral das telas** — mais enxutas, fáceis de entender.
3. ⬜ **Rotação de tela e acessibilidade (fonte grande)** (branch própria)
   — relatos de 2026-12-02:
   - **Fonte grande do sistema:** botões somem e o app "trava", porque as
     telas não têm rolagem (regra "telas cabem sem rolagem" do
     `CLAUDE.md`). Hoje nada limita a escala da fonte
     (`maxFontSizeMultiplier`/`allowFontScaling` não usados).
   - **Tela girada:** resolvido de forma simples em 2026-12-03 — app
     travado em retrato (D-020). Layout em paisagem só se um dia valer.
   - A decidir com o Rangel: rolagem como reserva quando não couber ou
     limite de escala por componente. Revisar a regra "telas cabem sem
     rolagem" junto.
4. ⬜ **Screenshots novas da Play Store** — com a aba Campo e o Montar
   acorde; subir junto o ícone novo (`logo/icone-512.png`); prints em `store/screenshots/`.

## Ideias (não priorizadas)

- Tocar o som do acorde montado.
- Montar acorde: indicar quando há notas fora da janela de casas visível
  (hoje elas soam e entram no nome, mas não aparecem até arrastar de volta).
