# Giro 1213 (PO-1439) — infermeria-1018: il controllo misurava i tempi con l'orologio sbagliato

## Rimisura
Treno 22/12: «C: Salta non chiude (fine salta, 1,28 s)». Era il primo della lista, perché un «Salta» che non chiude bloccherebbe il giocatore.

Riprodotto con `CPM_CPU_LENTO=6`: `{"durata":4087,"dalTocco":1518,"fine":"salta"}`. A pieno ritmo, ma con la macchina carica, è uscito anche «chiusura a tempo 6872» (atteso fra 7000 e 9500).

## Causa: è il controllo, il gioco chiude bene
1. **«Salta».** Il controllo faceva partire il cronometro prima di `page.click`. Playwright, prima di cliccare, aspetta che il tasto resti fermo per più fotogrammi della scena 3D, e su una macchina lenta quell'attesa finiva nel conto. Ho misurato dal `pointerdown` vero (ascoltatore in cattura): la scena si chiude **1-3 ms** dopo il tocco, contro 1431-1446 ms «da prima di page.click».
2. **Chiusura a tempo.** Il gioco conta `DURATA1018` = 8 s dall'apertura del velo, senza il tempo passato sotto il velo dei volti (`_fermoVelo1029`). Il controllo invece contava da `__CPM_INF1018.t0`, cioè da quando la scena 3D è pronta, che arriva più tardi. Sul runner il risultato era 6,9 s.

## Correzione
- **Gioco, solo banco:** testimone `window.__CPM_INF1213 = {tApre, VL}` (solo sotto `_CPM_TEST`). È l'istante in cui il timer parte e il conto del velo che il timer salta.
- **Controllo:**
  - la durata ora è `tFine − tApre − velo`, la stessa regola del gioco;
  - il tempo dal tocco parte dal `pointerdown`.
  - `CPM_NO1213=1` rimette le misure di prima.

## Misura
| Corsa | Chiusura a tempo | Tocco→chiusura | Esito |
|---|---|---|---|
| `CPM_CPU_LENTO=6` | 8198 e 8311 (prima 7592 e 9298 «da t0»; velo 8,7-10,3 s) | 1-3 ms | verde |
| `npm run infermeria-1018` | 8139 e 8051 | 1 ms | 3 prove, 0 guasti |

Nella seconda riga i tre bracci rossi cadono tutti come devono:
- A: scena assente in 2/2;
- D ed E: corpi nel lettino e medico che si muove, in 2/2;
- F: pelle fuori soglia, in 2/2.
