# Giri 2212-2215 (PO-2439/2442): nessun corpo raddoppia la velocita' in un fotogramma

Richiesta: Antonio 25/12 «ora concentriamoci sul realismo, la fluidita' dei movimenti (braccia, gambe, ecc)». Il coordinatore ha aggiunto i corpi oltre 10 u/s che pattinano.

## Misura
Quattro partite vere (film-1700, 30 fps fissi, semi 1, 6, 11 e 16, primo highlight). Sopra 10 u/s i corpi sono pochi, ma la loro
velocita' saltava in un fotogramma (da 4,7 a 12,5 u/s). Le gambe passavano dalla corsetta allo scatto e il piede d'appoggio
scorreva quanto il corpo. Gli scrittori sono stati trovati con una trappola sui setter di `proc.position`:

| giro | dove (src/12) | prima | ora | rosso |
|---|---|---|---|---|
| 2212 PO-2439 | spunto del difensore sul portatore (giro 226) | da 4,7 a 12,5 u/s in 1 fotogramma | sale al massimo di 24 u/s al secondo, fino a 13 | `__CPM_NO_G2212` |
| 2213 PO-2440 | fuori dal cono della camera sul compagno (giro 2083) | da 0,9 a 9,5 u/s di lato | sale di 90 u/s al secondo, fino a 9 (il salto a nero pieno resta) | `__CPM_NO_G2213` |
| 2214 PO-2441 | chi riparte col pallone nel «dai e vai» (giro 92) | da 0 a 5 u/s | ci arriva in 0,2 s | `__CPM_NO_G2214` |
| 2215 PO-2442 | corridoio della camera nel finale (`_via1806`) | da 0,7 a 6,9 u/s in due fotogrammi | sale di 90 u/s al secondo, fino a 11 | `__CPM_NO_G2215` |

## Guardiano
`npm run scatti-2212` (semi 6 e 16, solo `hl_result`, giocatori di movimento): conta gli aumenti di velocita' oltre 3 u/s fra due fotogrammi.
Due corse: verde 0 e 0; rosso (tutti e quattro spenti) 3 e 2, con soglia 2: il margine e' stretto.
Il seme 1 ha uno scatto da 5,5 a 14,8 u/s che non si ripete a ogni corsa: non l'ho attribuito ed e' escluso dal giudizio.

## Controlli rigiocati
dribbling-226 VERDE, vista-compagno-2083 verde due volte (9,9,6 fotogrammi coperti; con la prima stesura a 45 u/s² era rosso, 29 contro 27),
festa-libera-1806, occasione-2082, sfiorato-2117 e mappa-unica verdi.
Per ogni corpo il costo e' qualche operazione in piu' nei soli rami gia' attivi.

## Video
project-files giri/giro2212/scatti-prima-dopo.mp4 (384x758, seme 6, prima a sinistra e dopo a destra, a mezza velocita').

## Avvisi
2213 e 2215 toccano codice della regia (giri 2083 e 1806); 2214 tocca il «dai e vai» del giro 92.
