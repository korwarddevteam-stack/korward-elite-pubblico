# Giro 3904 · PO-4131 — Le stanze arredate tornano veloci come quelle spoglie

Antonio, 30/12: «spingi mi raccomando su stabilizzazione, ottimizzazione e collaudo!». Le stanze arredate col 3927 (mental coach, preparatore, nutrizionista, riunione tecnica, salotto
degli investimenti) sul banco si aprivano piu' lente. Richiesta: stesso tempo di prima, senza togliere i dettagli.

## Causa misurata
1. **Un programma grafico per ogni persona seduta.** `_seduta2804` scriveva quota del sedile e direzione del corpo dentro il testo del programma: ogni posto ne faceva compilare uno suo.
   Era gia' cosi' prima del 3927, ma con le quote nuove degli arredi i programmi non erano piu' in comune con le altre scene. Nel salotto da solo valeva circa 1 s.
2. Materiali degli arredi in 5-7 varianti (con e senza tinta dei vertici, con e senza immagine): altrettanti programmi in piu'.
3. La tela dei quadri dipingeva sempre 16 caselle anche per 2-4 quadri; scatole e bordi tondi ricalcolati uno per uno.

## Correzione (src/16, rosso `__CPM_NO_G3904`)
Quota e direzione sono valori passati al programma; gli arredi usano un'immagine bianca di un punto e la tinta dei vertici, cosi' stanno negli stessi programmi; la tela dipinge solo le
caselle usate; scatole e bordi partono da una forma in comune; l'arredo si costruisce a pezzi quando la scena si prepara dietro la Home. Nessun arredo tolto.

## Misure sul banco (media, secondi dal tocco alla scena pronta, bracci alternati)
| stanza | ora (x2) | prima (x2) | spoglia (x2) | ora (x4) | prima (x4) | spoglia (x4) |
|---|---|---|---|---|---|---|
| mental coach 2 | 2,84 | 4,01 | 2,84 | 3,54 | 4,79 | 3,04 |
| preparatore 1 | 5,48 | 5,56 | 5,00 | 6,04 | 6,45 | 5,39 |
| nutrizionista 2 | 2,65 | 2,76 | 2,62 | 3,27 | 4,16 | 3,29 |
| salotto 1 | 1,12 | 2,16 | 0,90 | 1,65 | 2,76 | 1,13 |
| riunione 3 | 7,94 | 9,07 | 8,24 | 8,84 | 12,41 | 9,86 |

x2 = processore rallentato due volte, 4 giri; x4 = quattro volte, 2 giri soltanto. Il rumore fra due aperture uguali arriva a 1-2 s nel preparatore e nella riunione: la' la differenza x2 non
e' provata. **Resta piu' lento della stanza spoglia:** il preparatore di circa mezzo secondo, dentro il rumore; il salotto di 0,2 s (x2) e 0,5 s (x4).
La scheda grafica del banco e' simulata: su un telefono vero i secondi saranno diversi, non misurati.

Programmi grafici sulle dieci stanze provate: 205 -> 180. Memoria: memoria-2576 verde (12 aperture di fila, nessuna scena appesa).

## Immagine
Confronto punto per punto a camera ferma: stanze uguali (0,001-0,006% dei punti dove non c'e' niente che si muove). Dove qualcosa si muove (nastro, tubo, tracciato, persona nel salotto) la
differenza e' la stessa fra due aperture della versione vecchia. Durante il lavoro il confronto ha trovato un difetto della prima stesura (cornici e scatole piu' scure: le direzioni della
scatola in comune venivano modificate da chi la usava); corretto prima della consegna.

## Controlli
Sei guardiani delle stanze verdi, prove del rilascio su GitHub (corsa 52808578690). Dopo l'unione con la 826: stanze-3904 e dettagli-3927 verdi.

## Regola
Quota, direzione, colore di una persona o di un arredo sono **valori** (uniform) mai testo del programma ne' parte della sua chiave: ogni valore diverso e' una compilazione in piu'.

## Guardiano
`npm run stanze-3904` (verde + rosso): immagine, programmi, un programma solo per chi siede, caselle usate. Nella riga della mappa di src/16 (con dettagli-3927, che stava solo in quella di src/12 e 13).

## Visto e non toccato
Le ombre di contatto delle persone a volte non ci sono alla seconda apertura del mental coach 2 sul banco a tempo fermo. Succede uguale nella versione vecchia; non verificato nel gioco vero.
