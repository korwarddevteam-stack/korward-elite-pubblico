# Giro 1086 · PO-1317 (numero provvisorio) · Rosso stadi-071: l'arena oltre il tetto dei pezzi 3D

Dal collaudo 1057 e dal BLOCCO-RILASCI di main (18/12): `stadi-071` rosso, «arena: 328 mesh oltre il tetto 300». Modello: Opus (scena 3D).

## Causa (misurata)
- Arena forzata (60.000 posti): 328 mesh. Con il tunnel di prima (`__CPM_NO_G1048`) 296: il tubo di vetro del giro 1048 conta 36 mesh (prima 4), di cui 16 montanti e traversi e 6 centine d'acciaio, ognuno una mesh.
- Nello stadio anche le 27 righe scure sopra i cartelloni erano 27 mesh con 27 materiali uguali.
- Nessuna mesh nascosta: il conto è tutto di oggetti disegnati.

## Cosa cambia (src/11, `_unisci1086`, `_g1086`)
- Pezzi fermi con lo stesso materiale fusi in una geometria sola (posizioni già nel mondo): montanti e traversi **per lato** (restano etichettati `tunnel-parete`, la scatola misurata da tunnel-245/285 resta quella della parete), centine in una mesh, righe dei cartelloni una mesh per lato (il lato del tunnel in due metà, così la scatola non copre il varco: tunnel-285 la contava).
- Aspetto identico: foto `arena-tunnel-prima-dopo.jpg` (sinistra prima, destra dopo, stessa camera sulla bocca del tunnel).
- Testimone del tunnel: nuovo campo `pezzi` (parti disegnate, una mesh fusa ne conta più d'una); `tunnel-1048` ora conta i pezzi invece delle mesh (stessa soglia 30: il controllo voleva un tunnel dettagliato, non tante mesh). È una correzione dello strumento, non una soglia allentata.

## Misure
- Arena: 328 → **289 mesh** (tunnel 36 → 17 mesh, 36 pezzi). Rosso `__CPM_NO_G1086`: di nuovo 328.

## Controlli
- `stadi-071` VERDE (e rosso visto) · `tunnel-1048` verde + rosso · `tunnel-285` verde (5 stadi, 0 guasti) + rosso · `tunnel-245` verde (20 stadi, 0 guasti) + i due rossi · `test:logic` 51/51 · `mappa-unica` verde.
