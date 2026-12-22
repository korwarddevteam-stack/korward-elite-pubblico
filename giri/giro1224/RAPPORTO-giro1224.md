# Giro 1224 · PO-1451 — il gesto del mister seduto con la statura vera

**Rosso del treno grande del 22/12:** `gesti-sguardi-992`, UFFICIO GESTO: la mano del mister si alza al massimo 0,070 m sopra il piano della scrivania, soglia 0,08.

## Causa misurata
- Bisezione su main: 7.999.451 → 0,114 (verde); 7.999.452 → 0,070 (rosso). Il commit è il giro 1096 (b3994008, «statura vera dei corpi fuori dalla partita»): i corpi diventano 1,126 volte più bassi.
- Sul main di oggi con `__CPM_NO_G1096`: 0,114.
- Il calo è più che proporzionale (0,114 / 1,126 = 0,101, non 0,070): scrivania e sedia sono rimaste alla stessa quota (piano a 0,785) mentre il mister si è abbassato, quindi il gomito sta quasi all'altezza del piano e la stessa alzata dell'avambraccio (0,45 rad) porta la mano meno in alto.
- Per questo la soglia non si poteva riscalare con la statura: 0,114 × 0,89 = 0,101 avrebbe bocciato anche il gesto corretto. Decisione del treno (22/12 11:13): giro di gioco.

## Correzione (src/16, `_parlaSeduto992`)
L'avambraccio si alza di 0,62 rad (circa 35°) invece di 0,45 (`_al1224`). Omero, torsione, mano e dita invariati. Busto, testa e gambe fermi. Rosso `window.__CPM_NO_G1224` = 0,45 rad.

## Misure (telefono 412x915, corpi accesi)
| | mano più alta sul piano | strada mano destra | testa durante il gesto |
|---|---|---|---|
| prima (`__CPM_NO_G1224`) | 0,070 m | 0,97 m | 0 cm |
| dopo | 0,096 m | 1,13 m | 0 cm |

Polsi a riposo dopo il gesto: 0,816-0,819 m, invariati. Sguardo verso la camera: 0,6°.

Foto prima/dopo a 412 px, nello stesso istante della battuta: `ufficio-gesto-prima-dopo.jpg` (a sinistra 0,45 rad, a destra 0,62). Il gesto resta contenuto: la mano sale all'altezza del petto, non oltre.

⚠️ Nel gioco questo gesto è SPENTO per scelta di Antonio (giro 1026, 15/12: «solo le mani dalla scrivania»): vive solo col rosso del 1026, e il controllo lo tiene sano per il giorno in cui si riaccende. Il giocatore oggi non vede differenze.

## Guardiano
`npm run gesto-1224` = `gesti-sguardi-992` intero (verde, soglia 0,08 invariata) + braccio rosso `CPM_SOLO=ufficio CPM_ROSSO1224=1`, che deve uscire con ❌ UFFICIO GESTO (misurato: 0,070). 3 min 37 s. Riga della MAPPA di src/16 in `ci-runner.mjs`; `mappa-unica` verde.
