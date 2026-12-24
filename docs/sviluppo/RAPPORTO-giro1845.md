# Giro 1845 / PO-2072 — le conclusioni dei compagni

Richiesta di Antonio (24/12 08:14): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».

## Misura
Sonda `tests/visual/misura-1845.mjs` (copia di film-1700 a passo fisso 33 ms, corpi accesi): per ogni fotogramma dell'esito registra i gesti dei corpi diversi dall'eroe (clip, peso, tempo). Banco gi16, gi25, gi26, gi47, esito riuscito.

Difetto trovato in 4 scene su 4: il compagno che conclude fa la clip del calcio con un piede (`kick~m`, destro) e subito dopo, a pallone già partito, la rimonta con l'altro piede (`kick`, sinistro) per 3 fotogrammi. Causa: la richiesta del gesto (`_mateFx`, 0,55 s) vive più della clip; il rilascio di fine clip lasciava un fotogramma vuoto e quello dopo la richiesta ancora viva la rimontava.

## Correzione
`src/12-three-match-view.jsx`, scelta dei gesti dei corpi: finita la clip chiesta, la richiesta del compagno è spesa (`_mfx.s1845`). Rosso `__CPM_NO_G1845`.

## Esito
- Guardiano `npm run doppio-calcio-1845`: verde 1 calcio in ognuna delle 4 scene; rosso 2 calci in 4 scene su 4.
- Verdi: finalizzatore-415, testa-380 (braccio verde), frozen-mate, gate (vedi commit).
- Non girato: braccio rosso di testa-380 (riguarda __CPM_NO_G380, non toccato).

## Visto e non fatto
- Il tiro del compagno avviene spesso lontano dalla camera, che resta sull'eroe: il compagno è piccolo e la conclusione poco leggibile (regia: area del thread degli highlights WOW).
- gi26: il compagno tira quasi dalla linea di fondo, angolo strettissimo.
