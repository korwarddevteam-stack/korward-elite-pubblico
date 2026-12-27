# Giro 3148 · PO-3375: la testa non scatta nelle scene 3D

Lo stesso esame del giro 3147 su testa, busto, gambe e piedi (18 scene, passi di 1/30 s, stacchi di camera esclusi).

| scena | prima | causa | rimedio |
|---|---|---|---|
| zona mista, eroe | 2-3 giri secchi di 3-4 gradi | lo sguardo (`_sguardo891`) leggeva la rotazione di ossa con assi non perpendicolari | lettura stabile `_qW908` |
| bordocampo, mister | 0,6 cm dopo 2 s | la clip va quasi ferma, il mixer riscrive un osso solo se cambia, e la base di collo e testa era la posa dello scheletro | la base e' l'ultima posa della clip |
| festa, mister | 1,9 cm | la risata finiva di colpo | si spegne in 0,4 s |

Dopo: zero scatti della testa in tutte. Rosso `__CPM_NO_G3148` (= com'era).

**Visti e lasciati.** Firma: la testa dei due seduti cambia di 1 cm, ma sullo stacco di camera. Spogliatoio: il piede dell'eroe scende di 1,3 cm quando comincia ad alzarsi.
Festa: la mano dell'eroe col brivido (voluto). Ritiro e parata: i piedi di chi cammina, colpi della clip.

**Guardiano.** `npm run testa-scatti-3148` (~1 minuto): sei scene verdi, tre col rosso; riga src/16 della mappa.

**Controlli.** Verdi: testa-scatti-3148 (due volte), sguardo-891, gesti-sguardi-992, sguardo-564, bordocampo-876, festa-882, festa-1185, zona-mista-2041, protesta-2124,
mano-scatti-3147, mani-firma-1882, ufficio-862, mappa-unica, check-src. Rossi con gli stessi esiti su main 760: bordocampo-1173 (prato 9,22 contro 2 x 5,64) e stemma-1992 (non giudicato, 3 corpi).
Non girati, al treno: festa-57 (fermato prima dell'esito), gate, partita-vera, sentinelle, memoria.
