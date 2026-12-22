# Giro 1179 · PO-1405 · La serata di presentazione

**Richiesta.** Antonio 21/12 14:27: «Mi raccomando, alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e
realistici.» Coordinatore 21/12 17:43: secondo blocco di scene fuori partita, stesso metodo e stesso tetto di costo (15%).

**Scena.** `PresentationStage3D` (src/16), a tutto schermo (412 x 915).

## Prima (foto a sinistra in `docs/sviluppo/giro1179/presentazione-prima-dopo.jpg`)
Metà del quadro è il prato a strisce: da vicino un verde piatto, senza un filo d'erba. Sopra il tetto della tribuna un nero pieno. Il
cerchio di centrocampo, dove la squadra si schiera, vuoto.

## Dopo (`_pres1179`, rosso `window.__CPM_NO_G1179`, testimone `window.__CPM_PRES1179`)
- fili d'erba e qualche zolla nello stesso materiale del prato (trama fine ogni 50 cm, moltiplicata al disegno largo con le righe:
  nessuna chiamata in più), taglio a quadri del tosaerba incrociato alle strisce;
- lo stemma del club dipinto nel cerchio di centrocampo (vernice consumata: l'erba si vede sotto);
- sopra gli spalti il cielo di notte schiarito dal bagliore dei fari (fascia a colori nei vertici) e 180 stelle.

## Misure (guardiano `npm run presentazione-1179`, 412 x 915, pagine nuove, beat 2: il chiamato, camera bassa)
| | verde | rosso |
|---|---|---|
| dettaglio prato vicino (righe 65-95%) | 2,93 | 0,50 |
| luminanza cielo (righe 0-12%) | 11,4 | 8,0 |
| chiamate di disegno | 96 | 93 |
| fotogrammi/s (migliore di 4 finestre) | 11,0 | 12,0 (−8%) |
| texture | 7,52 Mpx | 7,26 Mpx |
| heap dopo 2 raccolte | 36 MB | 36 MB |

## Guardiani vicini
VERDI: `serata-492` (porte e fari), `serata-314` (solo tifosi di casa), `presentazione-1313` (tifosi), `test:logic` 81/81,
`mappa-unica` 0. Il guardiano nuovo sta nella riga di src/16 della MAPPA.
ROSSO NON MIO: `serata-261`, braccio verde, «testa davanti alle spalle (nuca 0,0055 > 0,005)». Sul codice di partenza (HEAD 48abc1df,
senza questo giro) lo stesso rilievo: nuca 0,0051 > 0,005. Questo giro non tocca corpi né pose (solo prato, stemma e cielo).

## Foto
`docs/sviluppo/giro1179/presentazione-prima-dopo.jpg` (rosso a sinistra, verde a destra), `squadra-dopo.png` (beat 1, la squadra
schierata sullo stemma).
