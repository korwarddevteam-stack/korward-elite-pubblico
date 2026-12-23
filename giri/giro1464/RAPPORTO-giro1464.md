# Giro 1464 · PO-1691 — corpi della formazione e della panchina a pezzi anche quando si tocca subito

Seguito del giro 1463 (coordinatore 23/12 06:26: «spezza le due parti che non dipendono dalla compilazione … risultato identico a video,
attesa totale non piu' lunga, controllo verde e rosso. Se il guadagno e' piccolo, dillo e fermati li'»).

## Causa (misurata)

`_drena720a` (src/12): a tocco arrivato («presto», scena a schermo) il generatore girava fino alla fine in UN compito (scelta del
7.999.16). Percorso vero (`__CPM_COMEVERO703`), «Gioca» e pilota automatico subito: formazione 2,2-2,5 s e panchina 0,8-1,0 s, ciascuna
in un compito, col filo fermo (Chrome 161 come il runner).

## Correzione

Solo per `formazione` e `panchina`, a tocco arrivato si lavora a pezzi da 100 ms (`_BUD1464`) e il pezzo dopo parte col primo timer
(setTimeout 0), senza aspettare un fotogramma. Stesso generatore, stesso ordine. Prova del primo fotogramma, compilazione e texture come
prima (la prova la decidono i numeri dal telefono). Rosso `__CPM_NO_G1464`.

## Misura (pagina scaldata, poi verde e rosso)

| | formazione: pezzi, il piu' lungo | panchina | attesa fino a scena compilata | corpi |
|---|---|---|---|---|
| 161 verde | 8-12, 0,7-1,0 s | 6, 0,19-0,23 s | 12,7-13,4 s | 964, impronta uguale |
| 161 rosso | 1, 2,2-2,5 s | 1, 0,8-1,0 s | 12,2-14,4 s | 964 |
| 158 verde | 6-7, 0,45-0,48 s | 4, 0,15-0,18 s | 9,3-9,9 s | 964 |
| 158 rosso | 1, 1,03-1,14 s | 1, 0,47-0,54 s | 9,0-10,3 s | 964 |

Il pezzo piu' lungo della formazione e' un corpo intero (un passo del generatore, `_applyHyperKit`): sotto non si scende senza toccare
la preparazione del corpo.

**Il guadagno e' parziale:** il compito piu' lungo dell'avvio resta la prova del primo fotogramma (5-6 s col 161, compilazione dei
programmi), che non si tocca finche' non arrivano i numeri del telefono. Cio' che spariva qui sono 2-3 s di filo fermo.

**La pelle delle teste (2,3 s): non fatta.** E' una sola `getImageData` (la prima lettura di pixel da una tela della scheda), non si
spezza; passarla al processore sposta il costo sulla lettura dopo (giro 1424) e col 161 cambia i pixel di 1 livello. Si decide coi
numeri della riga «letture di pixel» (giro 1461) dal telefono.

## Guardiano

`npm run avvio-1464`: pagina di riscaldamento, poi verde e rosso. Verde: formazione >= 3 pezzi, panchina >= 2, impronta dei corpi
uguale al rosso (nome, colore, trama di ogni maglia skinned, 8 s dopo la compilazione), attesa <= 1,25 x rosso. Rosso: un pezzo solo.
⚠️ L'impronta non guarda il livello di dettaglio: cambia fra due pagine anche col codice di prima (161, due pagine del rosso:
part_00000001005 a 1024 o 512). ⚠️ La prima pagina del browser e' piu' lenta (16,6 s contro 12-13): da qui la pagina di riscaldamento.
Verdi anche tocco-720, avvio-714 (ING, SALTA, INVIO), vesti-1252 (vestiti identici).
