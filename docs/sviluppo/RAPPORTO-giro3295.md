# Giro 3295 · PO-3522 — Nel passaggio la gamba carica, colpisce e accompagna

**Richiesta.** Antonio, 27/12 (riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto.** Partite vere, semi 452 (azione 3), 454 (azione 2), 455 (azione 6). Il pallone parte 0,27 s dopo l'inizio del gesto, a circa il 60% della clip `pass`; le tabelle del giro 576 mettevano invece il contatto al 96%.
- Filtrante: la gamba andava solo in avanti, senza caricamento, e tornava giù appena partito il pallone. Pallone a 0,37 u dalla punta.
- Uno-due: la gamba si apriva di lato e il pallone partiva da sotto il bacino, a 0,83 u dalla punta. Il pallone in attesa era portato sempre verso lo stesso lato del campo, non davanti al corpo.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3295`).
- Tabelle `CHIAVI3295P` (clip nuova `pass3295`, filtrante e passaggi dei compagni) e `CHIAVI3295C` (`corto576`): caricamento indietro, colpo quando parte il pallone, accompagnamento in avanti.
- Il pallone aspetta nel punto in cui arriva il piede che calcia, come nel tiro (giro 2129).
- Il compagno che passa durante la costruzione (giro 1893) ha il contatto al 64% della clip.
- Durate, momento della partenza ed esito non cambiano.

**Misura** (lungo la direzione del passaggio, ossa disegnate).

| | gamba dietro il bacino | punta-pallone alla partenza | punta davanti dopo 0,1 s |
|---|---|---|---|
| 452 az. 3 prima | mai (-0,25 u) | 0,37 u | 0,21 u |
| 452 az. 3 dopo | 0,61 u | 0,09 u | 0,62 u |
| 455 az. 6 prima | 0,41 u | 0,83 u | 0,26 u |
| 455 az. 6 dopo | 0,67 u | 0,03 u | 0,45 u |

Compagno che passa (banco gi25 az. 1): piede a 0,10-0,21 u dal pallone alla partenza.

**Guardiano.** `npm run gamba-passaggio-3295`, due azioni, verde e rosso.

**Ritoccati.** `passaggio-piedi-3253`: il braccio rosso gira col 3295 spento (il pallone davanti al piede copriva il difetto). `piede-preferito`: conosce le clip nuove.
