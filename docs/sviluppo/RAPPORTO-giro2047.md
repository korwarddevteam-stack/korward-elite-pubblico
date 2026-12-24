# Giro 2047 · PO-2274: i volti dei bambini e del presidente

Origine: coordinatore 24/12 («volti dello staff da vicino … e visi diversi per i bambini»), dentro «spingi tanto sulla grafica» di Antonio.

## Cosa si vedeva
- Il modello del bambino è uno solo: a scuola calcio, in ospedale e in parata tutti avevano lo stesso viso e la stessa rasatura, con la fronte alta e l'attaccatura ad angoli.
- Il presidente alla firma aveva la fronte bruciata: la taratura della pelle era quella dell'eroe, che sta di spalle alla luce. Punti bruciati del viso: 68,8%.

## Cosa è cambiato (src/16)
- `_viso2047`: cinque visi (guance, mascella, naso, bocca, mento, orecchie). Attorno agli occhi non si muove niente. Angoli della bocca appena in su.
- `_chioma2047`: quattro chiome (rasata, corta folta col ciuffo, riccia, coda di cavallo). L'attaccatura scende sulla fronte (`_fronte2047`), appoggiata alla testa. Sotto le chiome folte resta la rasatura, così il bordo sfumato non mostra lo sfondo.
- Nessuna trama e nessun disegno in più: una geometria per variante, in memoria col modello e liberata con lui.
- `RESA240.firma`: taratura a parte per il presidente (1,75 · 1,05 · 0,89).
- Rosso: `window.__CPM_NO_G2047`.

## Misure (guardiano `npm run visi-2047`, giri verde-rosso-rosso-verde)
| scena | teste diverse | un disegno | disegni |
|---|---|---|---|
| scuola | 4 su 4 (prima 1) | 125,3 ms contro 128,7 | 84 / 84 |
| ospedale | 3 su 3 (prima 1) | 82,7 ms contro 84,6 | 105 / 105 |
| parata | 8 su 8 (prima 1) | 194,3 ms contro 202,9 | 325 / 319 (il pullman si muove) |
| firma | viso bruciato 0% (prima 68,8%) | 145,7 ms contro 156,5 | 99 / 99 |

## Fuori da questo giro
- La striscia scura alla tempia di presidente e fisioterapista e i riccioli del medico nascono nelle teste comuni (TESTE470, ricci478): li corregge il thread dei calciatori.

## Controlli
- Verdi: visi-2047 (verde e rosso), bimbo-1108, bimbo-1109, bimbi-1095, mani-bimbi-1581, scuola-1770, ospedale-1170, ospedale-1772, parata-1163, capelli-parata-1029, tifosi-1904, impegni-863, pelle-1046, firma-1019, firma-1029, firma-1617, firma-1754, penna-firma-1819, foto-firma-1820, persone-1902 (firma, infermeria, fisio, scuola, ospedale, sala), test:logic, mappa-unica.
- parata-1755 è uscito rosso due volte per 0,07 Mpx di trame oltre la soglia. Il ramo verde vale come prima (22,39 Mpx sul commit b402de5d e qui); oscilla il suo braccio di confronto (20,8-21,9). Sul commit di prima è uscito verde con 21,87: soglia al limite, non effetto di questo giro.
- persone-1902 su autografi, parata e galà: costi pari, ma la corsa completa non è finita nel tempo; beneficenza non rigirata (nessun bambino, niente di toccato).
- Non finito in sessione: memoria-275 (oltre 5 minuti). Non girati: gate completo e partita-vera.
