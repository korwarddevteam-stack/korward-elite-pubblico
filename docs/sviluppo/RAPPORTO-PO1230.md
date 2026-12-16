# PO-1230 · Memoria su 6 partite di fila (sola misura, il gioco non è toccato)

Corsa su GitHub Actions: workflow `misura-memoria-1230.yml`, run 49909408856 (ubuntu-latest, Chromium headless con GL software, quindi i numeri valgono come confronto fra punti, non come prestazione di un telefono).

## Risultato in breve
- **Punto pulito dopo 2 partite giocate: tele 35,8 Mpx, heap 328 MB** (guardiano memoria-938, verde, budget 400). È lo stesso valore del giro 1034 (36,1 Mpx): **ripetibile**.
- **Non posso confermare se tele e teste smettono di crescere dopo la 3ª partita**: la sonda non arriva alla 4ª partita pulita (vedi sotto). L'unico punto pulito disponibile è quello dopo 2 partite.
- Le teste in cache (`rit`) dopo 2 partite sono 47, con 47 cotte e 0 trattenute (nessuna perdita visibile in quel punto).

## I numeri (stessa corsa ripetuta su 5 macchine, valori identici entro ±1 %)
| punto | tele (Mpx) | heap dopo GC (MB) | scene (Skin) | teste cotte |
|---|---|---|---|---|
| avvio partita 1 (agganci di collaudo ON) | 24,2 | 232 | 869 | 2 |
| fine partita 1 | 27,7 | 271 | 869 | 26 |
| avvio partita 2 (agganci ON) | 51,3 | 468-484 | 1846 | 30 |
| avvio partita 3 (agganci ON) | 74,7 | 661-682 | 2823 | 43-45 |
| **avvio partita 3, agganci tolti (pulito)** | **35,8** | **328** | **883** | **47** |
Con gli agganci di collaudo il gioco tiene una scena in più per partita (Skin 869 → 1846 → 2823): è l'effetto dello strumento, non del gioco. La crescita 24,2 → 51,3 → 74,7 Mpx NON va letta come una perdita del gioco; il confronto valido è 24,2 (partita 1) contro 35,8 (dopo 2 partite pulite), come già nel giro 1034.

## Perché non ci sono le partite 4-6 pulite
`memoria-275.mjs` toglie gli agganci solo all'avvio dell'ultima partita (che poi non gioca). Le cinque corse N = 3…7 avrebbero dato un punto pulito ciascuna dopo 2…6 partite, ma:
- N=3: ok (il punto sopra).
- N=4: il guardiano è rosso per la **sonda**: all'avvio della 4ª partita la scena non c'è (scene 0, heap 114 MB, tele 13,7 Mpx), cioè non si è nella partita.
- N=5, 6, 7: la sonda si ferma con `window.__CPM_AUTOPLAY is not a function` all'avvio della 4ª partita (`memoria-275.mjs`, riga 63).
Causa non verificata: sembra che dopo la 3ª partita il percorso di avvio della sonda non porti più in una partita giocabile (il ciclo dei 14 tentativi di click non trova il tasto giusto). Non posso dire se è un limite della sonda o del gioco in quel punto della carriera.
La sonda del giro 1034 su 6 partite (job `sonda6`) era ancora in corso all'ultimo controllo; se produce numeri li aggiungo sotto.

## Cosa serve per rispondere davvero (proposta, da decidere)
Un giro Sonnet: far arrivare `memoria-275.mjs` fino alla 6ª partita (capire perché dopo la 3ª non si riparte), e togliere gli agganci a ogni avvio invece che solo all'ultimo, così ogni partita ha il suo punto pulito. Poi rilanciare questo stesso workflow.

## Cosa non è stato fatto
Nessuna modifica al gioco. Nessun dato su telefoni veri: il rallentamento CPU/GL software di Actions non è un dispositivo.
