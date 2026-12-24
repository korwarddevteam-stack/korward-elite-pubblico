# Giro 2050 · PO-2277: mani e vestiti nelle scene fuori dal campo

Ripasso a occhio, ingrandito e in più istanti, coi modelli dei corpi aggiornati (repo asset 22398c2). Rosso: `__CPM_NO_G2050`.

## Difetti trovati e corretti
| Dove | Prima | Causa | Ora |
|---|---|---|---|
| Autografi, foto da firmare | i polpastrelli della sinistra bucavano la cartolina (4 mm sopra il foglio) | foglio a quota fissa sopra il polso | il foglio si alza lungo la sua normale finché le quattro dita restano sotto (12 mm) |
| Autografi, penna | cilindro da 1,8 cm staccato dalla mano | asta puntata sul mezzo fra le punte delle dita | penna da 1,1 cm con la punta, nell'incavo fra pollice e indice (`_penna1819`, 29 mm dalla nocca, prima 42) |
| Maglioni e felpe | punta rossa di 8 cm sotto la riga del petto; tasca e cerniera storte lungo la cucitura | la media del giro 581 mescolava il petto con la spalla, che nella trama sta a 2 pixel | vicino alle cuciture vale la mappa senza media |
| Giacca del presidente, giubbotti, felpe, maglioni | nastro chiaro dal gomito al polso | la riga della tuta sulle maniche del giro 2014 data a tutti | solo alla tuta |
| Pantaloni di tifosi, mister, medico | taglio irregolare all'inguine | calzoncini e gambe si incrociano con pieghe diverse | stessa luce liscia sulle due maglie |

## Guardati, nessun ritocco
Microfono (zona mista, 6 lati per 4 istanti), penna e sciarpa della firma, coppa e piatto in mano all'eroe nella parata (4 lati, due istanti), telefoni dei tifosi.

## Controlli
- Nuovo: `npm run prese-2050` (dita, penna, riga del petto, maniche), verde e rosso.
- Verdi: orlo-2049, zona-mista-2048, tuta-2091, maniche-2014, autografi-1613/1719/1877, firma-1754, firma-2037, mappa-unica.
- persone-1902: tutte e dieci le scene verdi, girate una alla volta (tutte insieme passano i 400 s). Il guardiano è riparato: in sala stampa due vicini potevano fare la stessa mossa per caso in un solo intervallo (2 volte su 4), ora se ne guardano due; a scuola e in ospedale il braccio rosso non cadeva più, già su main 7.999.692, perché il sorteggio degli incarnati è cambiato: il caso peggiore ora si provoca.
- L'inguine non ha una misura sua: giudicato a occhio. Non girati: gate completo, partita-vera, career-critical.

## Resta
Triangolino di maglia che spunta alla vita dei calzoncini dell'eroe, visibile solo da vicinissimo (corpo dei calciatori).

Foto: `giro2050/autografi-prima-dopo.jpg`, `giro2050/vestiti-prima-dopo.jpg`.
