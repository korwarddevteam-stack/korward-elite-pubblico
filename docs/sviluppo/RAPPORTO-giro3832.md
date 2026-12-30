# Giro 3832 (PO-4059) — Chi mura il tiro del compagno resta dov'e' caduto

**Richiesta** (Antonio): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».

**Difetto.** Partita vera, seme 636 hl 1 «Lancio smarcante per Spencer»: il difensore mura il tiro in scivolata, poi il suo corpo disteso scorre all'indietro per 5 u e passa dentro chi ha tirato.

**Causa.** Fatto il muro, la scivolata si considerava ancora in cerca del pallone e inseguiva il rimbalzo, che torna verso il tiratore. Il giro 1596 l'aveva gia' corretto per i tiri dell'eroe, non per quelli del compagno.

**Correzione** (`src/12`, blocco 598). Quando parte il rimbalzo il contatto e' fatto e il corpo si ferma li'. Rosso `__CPM_NO_G3832`. Esito e durata uguali.

**Misura.** Strada del difensore nei 0,65 s dopo il rimbalzo: da 4,95 a 0,1 u. Distanza minima dal tiratore: da 0,52 a circa 3 u. Fotogrammi guardati uno per uno.

**Guardiano.** `npm run muro-compagno-3832` (~60 s).

**Verdi.** muro-compagno-3832, muro-tocca-1863, continua-corsa-3831, murato-esce-3767, murato-pallone-3630, mappa-unica, test:logic.

**Rosso gia' prima.** muro-compagno-2143 (non giudicato su gi22; uguale con la versione di prima).

**Senza esito.** tiri-726, muro-735, assist-298: non finiti nel tempo dato. Da vedere sul treno.

**Non girati.** Gate completo, partita-vera, career-critical.
