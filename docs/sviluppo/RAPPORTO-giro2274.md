# Giro 2274 — colpo del compagno fuori: la camera torna su di lui

**Voce nuova (PO-2501).** Quando il compagno servito dall'eroe tira o colpisce di testa fuori, la camera seguiva il pallone morto oltre il fondo e restava sul prato o sui cartelloni.

## Cosa cambia (src/12, solo camera)
- Blocco 1807 (passaggi e punizioni): col pallone uscito la camera torna sul compagno, con la porta nel quadro (`A.f73`).
- Blocco 1281 (cross): lo stesso, con lo sguardo entro 0,13 rad dal compagno verso la porta (`A.f74`). Vale solo per tiro fuori o sul palo.
- Tiro parato: nessun cambiamento. La prima stesura agiva anche li' e toglieva il pallone dal quadro (`cross-area-1281` 66,1%): tolta, ora 95,3% (98,4% col giro spento, soglia 90%).
- Esiti, durata delle scene e gesti invariati. Nessun disegno in piu'.

## Misure
Guardiano `npm run testa-fuori-2274`, ultimi 24 fotogrammi di tre cross al banco (gi16, gi17, gi46) e di una punizione in partita vera (seme 91): compagno e porta nel quadro nel 100% col giro, 0% col rosso `__CPM_NO_G2274`.

## Guardiano riparato
`cross-vicino-1808`: gi46 parte da posizioni diverse a ogni corsa e il braccio rosso misurava 0,130 o 0,139 a codice uguale (soglia 0,135). Il 2274 non agisce su un cross riuscito. Su gi46 il rosso ora si giudica contro il verde della stessa scena (almeno un quarto piu' piccolo). Le soglie del verde non cambiano.

## Controlli
Verdi sulla versione finale: testa-fuori-2274, cross-area-1281, cross-vicino-1808, cross-finale-1802, assist-subito-2203, compagno-1807, palo-compagno-2273, ritmo-1979, test:logic, mappa-unica, quick-gate.
Verdi solo sulla prima stesura (che agiva anche sui tiri parati): pallone-vista-2084, assist-fuori-2179, cross-lungo-2116, vista-compagno-2083, finale-1801, scatto-cross-2133.
Non girati: gate completo e mappa intera (li fa il treno).
