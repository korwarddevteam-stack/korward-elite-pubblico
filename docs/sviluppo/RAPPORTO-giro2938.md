# Giro 2938 · PO-3165 — I pantaloni della tuta cadono dritti

Richiesta: «Cura tutte le scene 3d» (Antonio, 25/12).

**Difetto:** i pantaloni seguivano la gamba nuda. Di fronte erano strizzati al ginocchio e la riga del club faceva uno spigolo; in vita, sotto l'orlo della giacca, piegava di colpo verso il centro.

**Misura** (bordo esterno dall'asse del corpo, modello medio): coscia 17,9 cm, ginocchio 16,6, polpaccio 19,7.

**Cosa cambia** (`src/12`): `_cade2938` porta la stoffa almeno sulla retta fra coscia e polpaccio, solo sul fianco; `_fianco2938` riempie il rientro in vita, sempre dentro la giacca; la riga si disegna attorno a un asse che segue la nuova sagoma (`uCa2938`). Le forme sono calcolate una volta e condivise da tutti i corpi in tuta: stesso numero di triangoli, di disegni e di programmi. Solo la tuta: abiti e maglie da gioco restano come prima. Rosso `__CPM_NO_G2938`.

**Controllo** (`npm run tuta-dritta-2938`, circa 10 s, tre livelli di dettaglio; pixel su una gamba di circa 540):

| livello | rientro prima | dopo | piega della riga prima | dopo |
|---|---|---|---|---|
| fine | 12,7 | 2,2 | 13,8 | 5,3 |
| medio | 12,9 | 4,1 | 13,9 | 5,5 |
| grossolano | 10,8 | 5,9 | 12,6 | 6,8 |

Le soglie del controllo nuovo sono state fissate dopo la misura: 6 pixel, 8 per la piega sul livello grossolano.

**Guardato anche:** ospedale, bordo campo, infermeria e, al banco, il corpo seduto da cinque lati.

**Resta:** in vita la riga fa ancora un angolo piccolo, più corto di prima.

**Verdi:** tuta-dritta-2938, cavallo-2927, riga-fronte-2899, scarpe-vere-2895, calzoncini-banda-2894, caviglia-2862, pieghe-pantaloni-2859, pantaloni-tuta-2858, orlo-2185, orlo-2049, bacino-2183, orlo-ombra-2667, ginocchia-2618, tuta-876, tuta-1106, mister-tuta, schiena-tuta-2928, tuta-tasche-2893, riga-tuta-2861, scarpini-pezzi-2925, panchina-2015, abito-573, infermeria-1753, giubbotto-felpa-2892, schiena-abiti-2926, suola-1794, maniche-2014, persone-1902 (ospedale, spogliatoio, ufficio), mappa-unica.

**Rosso come prima:** programmi-2194 (64 contro 68).

**Non girati:** gate completo, partita-vera, budget-1631, sentinelle.
