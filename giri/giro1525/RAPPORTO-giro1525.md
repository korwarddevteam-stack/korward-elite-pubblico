# Giro 1525 · PO-1752 — Il disegno negli highlights: conto per stadio e corpi fuori quadro

Voce (coordinatore 23/12 11:12): contare nel disegno degli highlights chiamate, triangoli, passate d'ombra, texture e oggetti
disegnati fuori quadro, per ogni tipo di stadio; togliere solo gli sprechi a immagine identica.

## Il conto (banco, scena gi14 in scelta, notte, corpi accesi, mediana di 12 fotogrammi)

| stadio | chiamate | di cui stadio | triangoli | ombra | corpi fuori quadro |
|---|---|---|---|---|---|
| provincia | 256 | 49 | 101 mila | 11 | 21 (13 mila tri) |
| comunale | 262 | 62 | 98 mila | 11 | 21 |
| storico_it | 273 | 72 | 107 mila | 11 | 21 |
| moderno_it | 289 | 76 | 113 mila | 11 | 21 |
| inglese | 270 | 66 | 112 mila | 11 | 21 |
| tedesco | 273 | 68 | 130 mila | 11 | 21 |
| spagnolo | 274 | 69 | 121 mila | 11 | 21 |
| francese | 267 | 69 | 100 mila | 11 | 21 |
| olandese | 272 | 70 | 119 mila | 11 | 21 |
| sudamericano | 266 | 56 | 118 mila | 11 | 21 |
| borgo | 251 | 56 | 94 mila | 11 | 21 |
| catino | 251 | 49 | 120 mila | 11 | 21 |
| mattoni | 285 | 72 | 112 mila | 11 | 21 |
| arena | 271 | 70 | 121 mila | 11 | 21 |
| quattro | 259 | 58 | 109 mila | 11 | 21 |
| ferro | 263 | 61 | 110 mila | 11 | 21 |
| collina | 256 | 56 | 108 mila | 11 | 21 |
| vela | 290 | 67 | 128 mila | 11 | 21 |

Texture in memoria 329-333, programmi 45-48, luci 13 in tutti. Nessun materiale invisibile disegnato. Gli oggetti dello stadio
fuori quadro sono gia' tagliati da three (hanno la loro sfera). L'unico spreco trovato e' uguale in tutti gli stadi: **le maglie
dei corpi** (giocatori, arbitro, panchina) avevano `frustumCulled=false` e si disegnavano anche fuori dal quadro: 21 chiamate su
gi14, 30 su gi50 e gi120 (13-17 mila triangoli, 12-15% dei triangoli del fotogramma). Il motivo del `false`: la sfera di three e'
quella della posa di riposo e non segue le ossa.

## La correzione (src/12, `_disegna1525`)

Solo nel disegno principale della partita la prova del quadro di una maglia scheletrata usa la sfera delle sue **ossa in quel
fotogramma** (le stesse matrici che usa la pelle): centro nel riquadro delle ossa, raggio 1,6 volte meta' diagonale. Fuori dal
disegno principale (prova 720b, foto, altre scene) tutto come prima. Le ossa di una maglia saltata si aggiornano lo stesso
(le misure della suola leggono `boneTransform`). La passata d'ombra usa la stessa sfera contro il quadro della luce.
Disegno e movimenti dei corpi non cambiano. Rosso `__CPM_NO_G1525`.

## Misure

- Immagine: guardiano `corpi-1525` disegna lo STESSO fotogramma due volte con l'orologio della pagina fermo (prima tutto, poi col
  taglio) e confronta i pixel. 18 stadi x 2 scene x 3 momenti = **108 momenti, 0 pixel diversi**; chiamate 24.463 -> 21.723
  (**-11,2%**), maglie saltate 2.632.
- Margine: col raggio ridotto a 0,5 e a 0,1 volte (banco `__CPM_K1525`) le immagini restano identiche: il raggio usato ha piu'
  di 10 volte il margine necessario in queste scene.
- Tempo, banco CPU x4, a coppie sulla stessa scena: JS di `renderer.render` mediana 25,1 contro 26,7 ms (9 coppie su 12 a
  favore); fotogramma intero 145,6 contro 145,8 ms (il banco e' legato alla scheda grafica simulata). Sul telefono contano anche
  i 13-17 mila triangoli scheletrati non piu' calcolati: lo dira' la riga del 📊.

## Guardiano

`npm run corpi-1525`: verde (storico_it e vela, gi14/50/120) + rosso A `CPM_PROVA_ROSSO=1` (taglio spento: nessuna chiamata
risparmiata) + rosso B `CPM_PROVA_ROSSO=B` (salta ogni corpo: 31.177 pixel diversi, prova che il confronto vede). Riga MAPPA su
src/12-13 e sul file stesso.

Girati verdi: corpi-1525 (3 bracci), test:logic 81/81, mappa-unica, volano-366, fluidita-1331, postura-1334, quick-gate.
Non girati: validate-situations completo, partita-vera (il treno).
