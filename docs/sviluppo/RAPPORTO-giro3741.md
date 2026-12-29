# Giro 3741 · PO-3968: la rete di sicurezza non interrompe un ingresso in campo lento

**Segnalato** dal collaudo automatico (29/12): sulla 809 una partita importante col processore a un quarto non entra in campo e mostra «La partita in 3D non si carica»; sulla 805 entra.

**Causa.** La rete del giro 3707 rimonta il 3D se la tela non finisce un disegno per 12 s. Sotto l'attesa «Si entra in campo» la partita però non disegna apposta (giro 1237). Con un telefono lento la preparazione passa i 12 s, la rete rimonta, ricomincia tutto, scatta la seconda volta e si arriva all'avviso.

**Correzione** (src/15, segno di vita in src/12). Rosso `__CPM_NO_G3741`.
- Ogni pezzo di preparazione finito vale come un disegno.
- Il tempo in cui la pagina è stata occupata non si conta.
- L'attesa lunga conta solo se da 12 s non finisce più niente.

**Guardiano** `npm run rete-lenta-3741` (percorso vero, processore 6 volte più lento):

| | prima | dopo |
|---|---|---|
| rimontaggi | 2 | 0 |
| avviso | sì, con la prova al 93% | no |
| ingresso | mai | 38,1 s |

La rete continua a fare il suo lavoro: `rete-3707` (disegni rotti, grafica persa, scena ferma) verde.

**Resta.** 38 s col processore 6 volte più lento sono tanti: qui si evita il blocco, non si accorcia l'attesa. Telefono vero non misurato.
