# Giro 3578 · PO-3805 — La scena toccata non perde il posto

Antonio 28/12: «il caricamento è molto lento, a volte diversi secondi».

## Difetto
Trovato mentre si provava il 3577 a banco carico: `scena-davanti-3576` rosso a volte, matrimonio aperto dopo 30 s o piu'.
Fotografia dello stato: scelta gia' registrata, nessuna scena davanti, `scelta` in fila, `partenza` e `ritiro` pronti dietro.

## Causa
Fra il tocco e l'apertura passano almeno 250 ms (`coda2569`). Se in quel momento comincia a prepararsi un'altra scena, `preparaScena3441` libera il posto della piu' vecchia fra quelle pronte: anche quella appena toccata.
Tornata in fila, non si rimonta (i due posti restano occupati) e la Home aspetta il limite di 25 s. Riguarda scelte, impegni e infermeria.

## Correzione
`scelta3578(k)` segna la scena al tocco (src/18: scelte, impegno, infermeria). Finche' non e' aperta, chi chiede un posto va in fila (`_scelto3578`, src/16). Il segno cade all'apertura o dopo 26 s. Rosso `__CPM_NO_G3578`.

## Misure (banco, CPU x2, incrocio provocato)
Dal tocco al matrimonio visibile: 27,8 s senza il giro, 0,9 s col giro. Telefono vero non misurato.

## Guardiano
`npm run posto-scelto-3578` (verde + rosso): A apertura entro 12 s · B posto tenuto, terza scena in fila.

## Prove
Verdi: posto-scelto-3578, scena-davanti-3576, fila-3559, pronta-3437, pronta-3441, pronta-3499, pronta-3524, regia-2593, attesa-3467, toast-scene-1308, design-system, test:logic, mappa-unica, check-src IDENTICO.
Rosso: `pronta-3498` A, ritiro toccato a meta' preparazione, campo 4,6 s dopo la pagina. Non viene da questi giri: spenti 3576, 3577 e 3578 da' 5,75 s. Con due browser insieme e' verde (0,3 s). I giri 3501-3502 (ramo aqxl9a, non ancora qui) lavorano su quel tocco: da rifare dopo l'unione.
Non girati: gate, partita-vera, sentinelle, career-critical (al treno).
