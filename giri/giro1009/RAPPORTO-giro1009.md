# Giro 1009 · PO-555 — card «Prossima»: ultime 5 V/P/S + record della stagione

Decisione di Antonio 15/12 20:07: «Ultime 5 + record stagione».

- La striscia delle ultime 5 (già presente per il club e, dal giro 834, per l'avversario) ora usa **V/P/S** (vittoria · pareggio · sconfitta) invece di V/N/P, solo nella card «Prossima» (`FormaV2` ha il parametro `vps`; gli altri posti restano come prima).
- Sotto «Xª in classifica», per entrambe le squadre: **«Stagione nV nP nS»**, letto dalla riga di classifica (stessi numeri della classifica). Non compare alla 1ª giornata né sotto la Nazionale.
- Frammenti toccati: `src/11` (FormaV2), `src/18` (card). Ricomposto con `build-src` + `check-src`.
- Guardiano nuovo `npm run prossima-1009` (verde a 412x915: VVPSV, record 3V3P4S e 7V2P1S, righe allineate dy 0; rosso `CPM_ROSSO=1` / `__CPM_NO_G1009` cade su A e B). Aggiornato `forma-avv-834` (attesa VVPSV): verde.
- Non girati: gate 14/14, catena completa (lavoro di sola grafica: andrebbero `griglia-mobile`, `design-system`, `career-critical`, `test:logic`, `save-compat` dal treno). GAME_VERSION non toccata (la bumpa il rilascio).
- Foto prima/dopo: `giri/giro1009/1009-prossima-prima-dopo.jpg` (dati di prova del banco).
