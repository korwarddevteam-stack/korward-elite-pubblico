# Giro 1511 (PO-1733) — popolarita' piu' lenta in alto (scelta di Antonio)

**Scelta.** Antonio sulla scheda, 23/12 10:04 ora di Roma: «Più lenta in alto» — all'inizio cresce come ora, poi rallenta; a 82 arriva
solo chi fa stagioni forti o vince trofei. Da registrare in DECISIONI.md (treno).

**Perche' il freno del giro 993 non bastava.** `popGain` frena oltre 65, ma la popolarita' la scrivono decine di fonti senza passare da
li' (eventi della settimana, premi di fine stagione, partite, coppe). Nelle carriere di prova una carriera da 6-10 gol in Lega B arrivava
a 82-90, e una forte saltava a 100 gia' nella prima stagione.

**Regola (src/17 `tettoPop1511`/`frenoPop1511`, applicata da un `useEffect` di CareerApp a ogni cambio di settimana o di popolarita').**
- fino a 72: come prima;
- sopra 72 ogni rialzo vale la meta' (arrotondato);
- tetto del merito: 72, +6 con una stagione da 15 gol, +12 da 22 gol (la migliore fra la corrente e lo storico), +4 a trofeo (massimo +16):
  a 82 si arriva con una stagione da 22 gol, o una da 15 e un trofeo, o tre trofei;
- oltre il tetto non sale; un salvataggio gia' sopra il tetto non perde niente di colpo: -1 ogni due settimane fino al tetto
  (una volta sola per settimana, `popCalo1511`).
Nuovi campi salvati, additivi: `popRif1511`, `popCalo1511` (nessun cambio di versione del salvataggio). Rosso `__CPM_NO_G1511` = come prima.

**Misura, otto carriere da cinque stagioni** (`misura-carriera-1353`, eroe attaccante, popolarita' iniziale 40; tra parentesi gol e trofei
della stagione). Fra due giri lo stesso profilo oscilla di circa ±10.

| carriera | prima | dopo |
|---|---|---|
| Lega B, OVR 62 | 48 64 74 78 90 | 43 52 65 69 72 |
| Lega B, OVR 66 | 44 58 71 71 82 | 52 64 72 72 72 |
| Lega A p67, OVR 64 | 47 67 76 82 84 | 47 67 76 76 76 |
| Lega A p67, OVR 70 | 51 67 100 100 95 | 58 69 72 72 72 |
| Lega A p74, OVR 70 | 54 75 79 81 86 | 61 72 76 80 80 |
| Lega A p82, OVR 76 | 51 75 100 100 100 | 45 74 78 88 88 (33 gol, 1 trofeo) |
| Lega A p84, OVR 80 | 100 100 100 100 100 | 72 77 82 85 90 |
| Lega A p95, OVR 84 | 100 100 100 100 99 | 86 93 100 100 100 (2-6 trofei) |

Sotto 72 la crescita e' la stessa di prima (le differenze dei primi due anni stanno nell'oscillazione fra giri). Le carriere modeste
restano sotto 82; le forti ci arrivano, piu' tardi (la p84 in tre stagioni invece che in una).

**Guardiano** `npm run testi-1511`: freno sui casi (70 resta 70; 72→80 senza merito resta 72; con 23 gol e 2 trofei tetto 92 e 80→90
diventa 85; salvataggio a 90 senza merito: 89 in settimana pari, 90 in dispari) e nel gioco vero (settimana 31 con popolarita' 80 → 72).
Rosso: nessun freno.
