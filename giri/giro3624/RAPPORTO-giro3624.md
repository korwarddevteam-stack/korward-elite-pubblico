# Giro 3624 · PO-3851 — l'ingresso in campo non resta fermo al tunnel col montaggio a pezzi

## Il difetto
Sulla 7.999.799 la prova-sito era rossa: la partita restava ferma sull'ingresso («Le squadre sono nel tunnel…») per 240 s,
sia intera sia salienti. Riprodotto sulla build del sito (dist-web, cpmtest senza COMEVERO703, CPU x2): fasi
matchday@3 formations@5 walkout@6 e poi niente. Con `__CPM_NO_G3587` (montaggio tutto in una volta) verde.
Il montaggio a pezzi finiva regolarmente (`__CPM_W3587` pezzi 6, max 729-854 ms, fine true), nessun errore.

## La causa misurata
Al tunnel: `__CPM_WALKHOLD74` vero col contatore del 74 a 0, cioe' la trattenuta veniva da `__CPM_ATT196 === true`.
- Il 3D, al primo fotogramma dell'ingresso, mette `__CPM_ATT196 = true` se i corpi non sono ancora pronti (giro 196).
- A toglierlo e' LiveMatch, con l'effetto dell'ingresso che chiama `_chk196` ogni 250 ms. Ma quell'effetto usciva subito
  se `window.__CPM_PRONTI196` non era una funzione.
- Col montaggio sincrono la funzione c'era sempre (l'effetto del figlio gira prima di quello del padre). Col montaggio a
  pezzi (giro 3587) nasce dopo alcuni pezzi, quando l'ingresso e' gia' cominciato (ingresso a 6 s, montaggio fino a ~6,7-7 s):
  l'effetto usciva, nessuno controllava piu', e l'attesa restava accesa per sempre.

## La correzione
- src/15: l'effetto dell'ingresso non esce piu' se la funzione manca; il suo intervallo la aspetta e poi controlla come prima.
- src/12: all'inizio del montaggio `__CPM_PRONTI196` torna a `null`, cosi' una partita nuova non legge la funzione della
  partita di prima (che col montaggio a pezzi resterebbe in giro fino al pezzo che la rimette).
- Rosso `__CPM_NO_G3624` = uscita di prima (e niente azzeramento).
- Il montaggio a pezzi (3587) resta ACCESO di default su questa base (main 799): questo giro sostituisce lo spegnimento
  17f45cbab.

## Misure (build del sito, prova-sito, CPU x2)
| braccio | intera | salienti |
|---|---|---|
| 3587 acceso, senza correzione | ferma al tunnel 240 s | ferma al tunnel 240 s (2 corse su 2) |
| 3587 acceso + correzione | verde 103 s | verde 87 s, 78 s |
| rosso `__CPM_NO_G3624` | — | fermo al tunnel (tetto 90 s), 2 corse su 2 |
| 3587 spento (riferimento) | verde 108 s | verde 76-83 s |

## Guardiano
`npm run ingresso-3624` = prova-sito salienti sulla build del sito (la ricostruisce) verde, e con `__CPM_NO_G3624` deve
restare fermo (tetto 90 s). Nella riga src/15 e nella riga di prova-sito.mjs. Verde e rosso nella stessa corsa: ok.

## Non confermato sul telefono.
