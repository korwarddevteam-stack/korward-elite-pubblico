# Giri 2180-2181 · due inquadrature trovate guardando partite vere (seme 70)

Voce nuova (giro 2180, PO-2407): punizione messa in area, la camera si avvicina dietro l'eroe.
Voce nuova (giro 2181, PO-2408): esultanza sotto porta, il portiere battuto non copre il marcatore.

## 2180 — PO-2407
- Difetto: punizione messa in area con mischia. Camera a 28-39 u dall'eroe, oltre i 24 u del finale: eroe, area e porta schiacciati in cima, sotto due terzi di prato vuoto per circa 2,5 s.
- Ora: un carrello di 1,2 s, senza stacco, la porta 12 u dietro l'eroe sulla retta della porta. Si vedono lui, la mischia e la porta. Vale per tutte le punizioni messe in area con occasione creata (anche gi14/15: prima un primo piano di lato, senza la mischia).
- Codice: blocco O9 in `src/12-three-match-view.jsx`. Rosso `__CPM_NO_G2180`.
- Guardiano `area-piazzato-2180`: verde 12 u dietro l'eroe in 20 fotogrammi su 20; rosso 35-39 u, 0 su 20.

## 2181 — PO-2408
- Difetto: gol sotto porta. La camera, girando attorno all'eroe, passava alle spalle del portiere che si rialzava: la sua schiena copriva il marcatore per circa mezzo secondo.
- Ora: se il portiere (entro 4,6 u dall'eroe) sta sull'arco piu' corto, la camera arriva davanti all'eroe dall'altra parte, quando quella e' libera e il giro resta sotto 3,8 rad.
- Codice: `_fr1413` in `src/12-three-match-view.jsx`. Rosso `__CPM_NO_G2181`.
- Guardiano `portiere-festa-2181`: fotogrammi di fila con un corpo a meno di 3 u dall'obiettivo, verde 2, rosso 14.
- Limite: vale per l'esultanza da solo, non per l'abbraccio di gruppo (li' decide la regola del giro 651/656).

Scelte ed esiti invariati, nessun disegno in piu'.

## Controlli
Verdi: area-piazzato-2180, portiere-festa-2181, cross-piazzato-2137, finale-1801, testa-2086, ritmo-1979, gol-subito-1708, esultanza-fronte-1413, gol-diversi-1977, festa-libera-1806, mezza-via-2178, mappa-unica, test:logic, quick-gate.
Non girati: gate completo, camera-241, esultanza-656.
