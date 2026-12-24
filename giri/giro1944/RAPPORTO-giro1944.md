# Giro 1944 · PO-2171 — partita in pausa: disegno 3D e 2D fermi

## Misura (banco, CPU x1, sonda /tmp/sonde/riposo.mjs, salvataggio della stagione 12, corpi accesi, 10 s di quiete)
| Stato | CPU prima | disegni 3D/s prima | CPU dopo | disegni 3D/s dopo |
|---|---|---|---|---|
| highlight (scelta), nessun tocco | 1000 ms/s | 6,4-7,0 | uguale | uguale (non toccato) |
| highlight **in pausa** | 1000-1015 ms/s | 5,8-6,3 | 33 ms/s | 0 |
| gioco fluido in pausa | 880-995 ms/s | 0 | 994 ms/s | 0 |

Causa: sotto il velo PAUSA (scuro al 78% con `backdrop-filter: blur(4px)`) la scena 3D dell'highlight continuava a disegnarsi a ogni
fotogramma (sul banco tutti quelli che riesce, sul telefono 60 al secondo, più la sfocatura del velo rifatta a ogni fotogramma nuovo)
e il campo 2D a 30 al secondo. La scena 3D non sapeva della pausa (nessuna proprietà).

In gioco fluido in pausa il lavoro che resta (~600 ms/s sul banco) è la cottura delle teste in coda (`_msg534` → `_cuoci470g`,
5,2 s su 8,5 s di profilo): è lavoro che serve agli highlight dopo, finisce da solo (nell'highlight successivo lo script scende a
83-107 ms/s) e la pausa è un buon momento per farlo. Non toccato.

## Correzione
- src/15 `LiveMatch`: dichiara la pausa in `window.__CPM_PAUSA1944` (stesse fasi del velo e di `_pausa417`), azzerata allo smontaggio.
- src/12 ciclo di `ThreeMatchView`: con la pausa, dopo due fotogrammi col velo il giro esce prima della logica e del disegno (come la
  sospensione 917), `last` segue l'orologio: il tempo di scena non corre e alla ripresa riparte da dove era.
- src/15 `Campo2D`: stesso fermo dopo due disegni, `M.t` segue l'orologio (il dt non accumula la pausa).
Il fotogramma a schermo resta l'ultimo disegnato. Testimone `__CPM_W1944` {s3,s2} = giri saltati. Rosso `__CPM_NO_G1944`.

## Guardiano
`npm run pausa-1944` (scena delle scelte forzata, pausa col tasto P, corpi accesi): verde 0 disegni in 8 s di pausa, 27 ms/s, ripresa
con 44 disegni in 3 s e scelta ancora aperta; rosso 109 disegni in 8 s, 1016 ms/s. Righe MAPPA src/12-13, src/15 e la sua.

## Catena
`giro pausa-1944`: 16/18 verdi, i due rossi sono quelli della base 684 (tema-unico S su src/12:4881 dal giro 1590, schermate-97 D17),
già visti al giro 1942. pausa-417 verde (verde + rosso), test:logic 81/0, mappa-unica verde.

Non confermato sul telefono.

Voce nuova: nessuna.
