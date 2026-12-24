# Giro 1885 / PO-2112 — le conclusioni dei compagni

Richiesta di Antonio (24/12 08:14): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».

## Misura
Sonda `tests/visual/misura-1885.mjs` (copia di film-1700 a passo fisso 33 ms, corpi accesi): per ogni fotogramma dell'esito registra i gesti dei corpi diversi dall'eroe (clip, peso, tempo). Banco gi16, gi25, gi26, gi47, esito riuscito.

Difetto trovato in 4 scene su 4: il compagno che conclude fa la clip del calcio con un piede (`kick~m`, destro) e subito dopo, a pallone già partito, la rimonta con l'altro piede (`kick`, sinistro) per 3 fotogrammi. Causa: la richiesta del gesto (`_mateFx`, 0,55 s) vive più della clip; il rilascio di fine clip lasciava un fotogramma vuoto e quello dopo la richiesta ancora viva la rimontava.

## Correzione
`src/12-three-match-view.jsx`, scelta dei gesti dei corpi: finita la clip chiesta, la richiesta del compagno è spesa (`_mfx.s1885`). Rosso `__CPM_NO_G1885`.

## Esito
- Guardiano `npm run doppio-calcio-1885`: verde 1 calcio in ognuna delle 4 scene; rosso 2 calci in 4 scene su 4.
- Verdi: finalizzatore-415, testa-380 (braccio verde), frozen-mate, gate (vedi commit).
- Non girato: braccio rosso di testa-380 (riguarda __CPM_NO_G380, non toccato).

## Visto e non fatto
- Il tiro del compagno avviene spesso lontano dalla camera, che resta sull'eroe: il compagno è piccolo e la conclusione poco leggibile (regia: area del thread degli highlights WOW).
- gi26: il compagno tira quasi dalla linea di fondo, angolo strettissimo.

# Giro 1886 / PO-2113 — nessuno salta di testa col pallone lontano

## Misura
Con la stessa sonda (che ora registra anche il pallone), banco gi16, gi17, gi46 (cross riusciti e sbagliati): nel fotogramma in cui l'eroe calcia il cross, il difensore più vicino al punto d'atterraggio montava il colpo di testa (reazione di reparto 7.519, coda del giro 343) col pallone a 16-21 u da lui. Restava in posa di stacco per tutto il volo, proprio accanto al compagno che poi conclude: 3 scene su 3, con l'esito riuscito e con quello sbagliato.

## Correzione
`src/12-three-match-view.jsx`: sul cross la reazione va in attesa (`_x1886`) e si esegue solo col pallone entro 3,2 u, la stessa soglia del finalizzatore. Se il cross ha un compagno che lo attacca (`crossRcvMesh`), il pallone è suo e il difensore non salta, perché il canale `_mateFx` è uno solo. Rosso `__CPM_NO_G1886`, testimone `__CPM_X1886`.

## Esito
- Guardiano `npm run testa-vuoto-1886`: verde, nessun colpo di testa partito oltre 5 u (resta solo quello vero del compagno a 0,6 u su gi46). Rosso: 18,5 · 16,2 · 21,4 u.
- Verdi: squad-react (la reazione sul cross c'è ancora dove non c'è il compagno: 0,8 u), reazione-252, difesa-343, gate PASS 00001505.
- Foto: giri/giro1845/testa-vuoto-prima-dopo.jpg (Okoro: prima è fermo in posa di stacco, dopo corre).
