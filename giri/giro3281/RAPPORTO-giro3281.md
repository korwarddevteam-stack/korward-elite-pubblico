# Giro 3281 · PO-3508 — in carriera i minuti corrono a 2× fino al primo highlight

Stato: PRONTO, NON RILASCIATO. Il ritmo lo sceglie Antonio (video affiancati in /mnt/project-files/misure/giro3281/).
Commit solo locale sul ramo giro3281-pronto; va al treno solo dopo il suo sì.

## Difetto misurato (giro 3280, banco CPU 4×)
Dopo l'ingresso in campo il campo 2D resta 12-14 s prima del primo highlight; 9,5-13,6 s sono i minuti fino all'8'
a 1,7 s l'uno (MATCH_TICK_MS 1700). Il primo provino corre già a 2× in quel tratto (giro 115); la carriera no.

## Correzione
`_g3281` (src/15, accanto a MATCH_TICK_MS) entra nella condizione di `_per115`: con `hlIdx===0` il battito usa
`max(2, velocità scelta)` anche fuori dal primo provino. Escluso chi parte dalla panchina (`benchStart`). Dopo il primo
highlight torna la velocità scelta dal giocatore (tasto 1× / 1,5× / 2× rispettato: a 2× resta 2×).
Rosso: `window.__CPM_NO_G3281`. `match-speed-test` lo accende (misura la velocità scelta, come già faceva con `__CPM_NO_G115_22`).

## Misure
- Una pagina, provino a CPU 1×: dall'inizio del gioco al primo highlight 15,1 → 11,2 s. Quattro pagine in parallelo 17,4/18,2 → 14,8/15,2 s.
- Cronaca a 2×: una riga ogni ~1,9 s (1× ~3,5 s).
- Guardiano `ritmo-3281` (partita di carriera da save-194): verde prima del 1° highlight 889 ms/minuto (atteso 850), dopo 1744 (atteso 1700);
  rosso `__CPM_NO_G3281` 1713 ms/minuto prima → fallisce come deve. Limite: in quella partita il primo highlight arriva al 4', la prima
  finestra conta 3 minuti (soglia di cieco: meno di 3).
- Telefono: non confermato sul telefono.

## Guardiano e catena
`npm run ritmo-3281` (verde + rosso, ~3 min), riga MAPPA src/15. Catena `node ci-runner.mjs giro ritmo-3281`: vedi esito in coda.

## Esito
- Catena `node ci-runner.mjs giro ritmo-3281` su 7.999.778 + questo giro: **18/18 verdi**.
- `match-speed` (con `__CPM_NO_G3281`): 1715 / 1179 / 922 ms per minuto contro 1700 / 1133 / 850, verde.

## Sopra main 786 (28/12, scelta di Antonio 09:30 UTC «Sì, veloci fino al primo»)
Riportato su main 786: conflitti solo nelle righe di elenco di ci-runner e package.json. ritmo-3281 verde 890/1747 ms al minuto, rosso 1720 prima del primo highlight; match-speed verde; catena `giro ritmo-3281` **18/18 verdi**.
