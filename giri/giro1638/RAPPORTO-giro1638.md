# Giro 1638 — trame-1338 rosso dalla 7.999.676: è lo strumento

**Voce:** dal treno (corsa 51546422493, 676): trame-1338 rosso con «firma dei materiali DIVERSA» fra i bracci (33798531 contro 33811186)
mentre il giro delle trame scende da 6,5 a 2,3 ms.

## Misura (678, Chrome 161 come il runner)
- Elenco degli oggetti con materiale uguale alla visita della scena 6/6: la cache `_conMateriale1338` non perde né aggiunge oggetti.
- Le 6 firme, nell'ordine delle finestre (verde, rosso, verde, rosso, verde, rosso): 34292308 ×3, poi 34305355 ×3. La firma cambia
  UNA volta nel tempo, fra la 2ª verde e la 2ª rossa, e poi resta. Se i due bracci dessero materiali diversi la firma cambierebbe a
  ogni finestra (5 cambi).
- Nello stesso periodo ho misurato (giro 1637) che le teste della fila 470 cambiano materiale anche durante l'highlight
  (`…SMDGO` / `…SMDGOS`): una scena viva che cambia materiale una volta non è un difetto del giro 1338.

## Correzione (solo guardiano)
`trame-1338.mjs`: si accetta al massimo un cambio di firma nella sequenza delle finestre alterne; due o più cambi = rosso.
`CPM_NO_G1638=1` rimette il giudizio di prima (nessun cambio). Soglie invariate (tetto 0,5).
- verde: giro 1,27-1,88 ms contro 4,20-4,77 del rosso, rapporto 0,30, firma cambiata una volta → PASS
- braccio rosso (`CPM_ROSSO1338=1`): rapporto 1,00 → FAIL, come deve
mappa-unica verde. Nessun codice di gioco toccato.
