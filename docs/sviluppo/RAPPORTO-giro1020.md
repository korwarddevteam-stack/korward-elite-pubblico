# Giro 1020 · PO-1209 — Il pullman che arriva allo stadio (versione piccola)

Scelta di Antonio sulla scheda del 15/12 (giro 1012, scena S3): «Fai più piccola» → solo il pullman che arriva allo stadio visto da fuori, niente interno. Raccomandazione del 16/12: «Mi raccomando alle scene 3D, devono essere dettagliate e di qualità».

## Cosa vede il giocatore
Prima di una trasferta che conta, premendo **Gioca** (o «momenti salienti») nel pre-partita, parte una scena 3D di ~9 s:
- piazzale di notte con cielo di città, lampioni accesi, marciapiede a lastre, paletti, transenne;
- la facciata curva dello stadio avversario: galleria illuminata, fascia nel colore di casa, tetto a lamelle col bordo acceso, torri dei fari;
- ingresso con pensilina, tornelli, quattro bandiere del club di casa che sventolano e **il nome dello stadio** sull'insegna;
- tifosi (la folla della partita, ~320 figure): di casa dietro le transenne, un gruppo dei nostri più in là;
- il **pullman della squadra** (sagoma vera estrusa, spigoli arrotondati, parabrezza inclinato) nei colori del club, col nome sulla fiancata, finestrini incorniciati con le sagome dei compagni (alcuni con le cuffie), insegna luminosa «SIGLA · SQUADRA», fari con alone; entra, rallenta, beccheggia alla frenata e si ferma davanti all'ingresso con le quattro frecce.
- Didascalia: «Il pullman del <club> arriva allo stadio · stasera contro <avversario>». «Salta» sempre in alto. Poi le formazioni, come prima.

Foto (412×915, 1 s · 4 s · 7,5 s): `docs/sviluppo/giro1020/pullman-tre-momenti-412.jpg`.

## Quando
`pullman1020` (src/16): trasferta del club (campionato, coppa, coppa europea), da professionista, peso della gara ≥ 6 (lo stesso «big match» del pre-partita) oppure qualsiasi trasferta di Coppa Europa. Mai in casa, nel provino, in Nazionale, da Under 18. Una sola volta per partita (alla prima uscita dal pre-partita; tornando indietro dalle formazioni non si ripete).

## Cosa cambia nel codice
- src/16: `Pullman1020` (scena procedurale, nessun asset nuovo, rilascio di geometrie/tele/renderer allo smontaggio), `pullman1020`, banco `__CPM_APRI1020`/`__CPM_QUANDO1020` (solo `?cpmtest=1`).
- src/15: `_apri1020` in `handleGoToFormations`; la scena della partita (preparazione del giro 714) **non si monta mentre c'è il pullman**, parte quando finisce (due scene 3D insieme sul telefono).
- Sotto `?cpmtest=1` la scena è spenta salvo `__CPM_PUL1020_ON` (i guardiani della partita vedono il flusso di prima).

## Cosa NON cambia
Motore, esiti, carriera, salvataggio (nessun campo nuovo), partite in casa, Simula.

## Controlli
- **`npm run pullman-1020`** (nuovo, riga src/16 della MAPPA): PASS. Verde: QUANDO, PRONTA (324 tifosi), ARRIVO (x 62 → 0, mai indietro, fermo dopo 5,3 s), QUADRO (100% nel quadro, alto 0,121 da fermo), NOMI, FRECCE, SALTA 28/28, DURATA 9,04 s, SALTO 3 ms, ERRORI 0, VERA (partita vera: pullman compare, formazioni non preparate sotto, Salta → formazioni). Rosso `__CPM_NO_G1020`: ROSSO su tutto (QUANDO tutto «no», partita vera dritta alle formazioni).
- `spogliatoio-854` braccio verde: VERDE (stesso passaggio formazioni → ingresso).
- `test:logic`: verde. `quick-gate`: PASS (161 s).
- `mappa-unica`: **rossa anche su main prima del giro** («riga src/01-|src/1[178]-: guardiani ripetuti modo-903»), non toccata qui.
- Non girati qui (lasciati al treno su GitHub): gate completo, catena completa, partita-vera.

## Aperto
- Sul banco la scena gira a pochi fotogrammi al secondo: la fluidità va guardata sul telefono.
- In verticale l'insegna lunga dello stadio a fine scena è tagliata a sinistra (si legge la seconda parola intera).

## Giro 1020 b — insegna dello stadio tagliata sul telefono (412 px in verticale)

- Difetto: a pullman fermo l'insegna col nome dello stadio usciva dal bordo sinistro del quadro (nomi lunghi come «Stadio Olimpico Granata»).
- Correzione (src/16): l'insegna è larga al massimo 17 e un nome lungo va su due righe bilanciate; camera e panoramica verso l'ingresso finiscono quando il pullman si ferma (5,2 s), non più a 8,2 s; niente lampioni davanti all'ingresso e all'insegna.
- Misura: angoli dell'insegna proiettati nel quadro (`__CPM_G1020.insQ`/`insFermo`). Prima: x min −1,04 appena fermo. Dopo: 17/17 campioni dentro, x da −0,94 a 0,29 a 5,3 s e da −0,86 a 0,37 a 7,5 s; pullman sempre nel quadro (100%, altezza da fermo 0,112).
- Guardiano `npm run pullman-1020`: nuova prova INSEGNA (ogni campione a pullman fermo dentro [−1,1]). Verde VERDE, rosso ROSSO su QUANDO e VERA.
- Foto: `docs/sviluppo/giro1020/insegna-intera-412.jpg` (5,3 s e 7,5 s).
