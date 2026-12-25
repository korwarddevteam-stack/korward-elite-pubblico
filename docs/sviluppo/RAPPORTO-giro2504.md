# Giro 2504 · PO-2731 · Fronte pulita, senza lo sfondo grigio della figurina

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** In alto e di lato la fronte aveva un arco grigio chiaro (evidente sulle pelli scure e sui rasati) e trattini grigi isolati.

**Causa.** Al bordo del cranio il ritratto portava lo sfondo grigio di studio; nei rasati restavano isole di capelli staccate dal resto.

**Correzione** (`src/16`, solo cottura delle teste): il passaggio di tono del 2503 sale fino all'attaccatura; sopra le sopracciglia il ritratto lascia alla
pelle disegnata fra 24 e 38 gradi e ovunque sia grigio verso il bordo (`_cede2504`); `_isole2504` toglie le isole di capelli dei rasati; la grana a vermicelli
sotto il ritratto e' attenuata su tutta la fronte. Centro della fronte e capelli fermi. Interruttore `__CPM_NO_G2504` (si spegne anche col rosso 2309).

**Guardiano** `npm run fronte-pulita-2504`: pelle grigia ai lati della fronte 8,4 % -> 0,4 % (la testa peggiore di 16), isole 754 punti -> 0. Su un campione di 249
figurine (una ogni quattro) 13 stavano oltre il 3 %; dopo ne resta una oltre l'1 % (989, 2,2 %).

**Prove verdi**: fronte-pulita-2504, stacco-guancia-2503, tempia-pelle-2361, aloni-guancia-2362, fronte-rasati-2312, tempia-rasati-2311, ombra-2310, rasati-2309,
orecchio-2360, basetta-2359, tempia-curva-2358, tempia-2158, guance-2159, rasati-2112, fili-2111, tempia-2089, nuca-2087, ricci-2090, tondo-2186, mandibola-2160,
barba-bordo-2161, visi-493, barba-589, basetta-620, pizzetto-667, teste-568, teste-470, teste-502, capelli-2230, barba-2231, mappa-unica.
**Rosso gia' noto, uguale a prima**: attaccatura-414 di notte (6,8 contro 5, mister).
**Non girati**: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

**Tempo** (`teste-rapide-misura`, 20 cotture, due corse; prima del 2503 erano 6353 ms):
TOTALE lettura 1874 ms · cottura 6720 ms · errori pagina 0
TOTALE lettura 1910 ms · cottura 6538 ms · errori pagina 0
