# Giro 2764 · PO-2991 — capelli lisci a ciocche, non una cuffia

Richiesta di Antonio: «migliora tutti i dettagli 3D» · «Cura tutte le scene 3d».

**Difetto.** Da vicino i capelli lisci erano una calotta liscia col bordo netto.

**Correzione.** `src/16`, `_ciocche2764`: 370-490 ciocche per testa (1.500-2.000 triangoli, una chiamata di disegno), posate lungo il verso dei capelli, colore preso dalla chioma dipinta. Nessun programma grafico nuovo. In partita solo sui corpi al livello di dettaglio più alto. Fuori: rasati e ricci (i raccolti le hanno, corretti nel giro 2765). Rosso `__CPM_NO_G2764`.

**Guardiano.** `npm run ciocche-2764` (~40 s, quattro teste, con e senza ciocche nello stesso istante): sagoma mossa 1.490-2.125 punti (soglia 500, rosso 0), colore medio entro 1,9 punti (soglia 5), altezza massima 7,8 mm (soglia 9).

**Controlli adeguati, soglie invariate.**
- teste-470: la prova delle chiazze giudica i capelli dipinti, quindi nasconde le ciocche mentre misura (il bordo sfumato dello sfondo fra due punte passava per pelle). La sua prova rossa esce rossa come prima (2,26 · 2,33 · 2,77).
- fili-2111: giudica i fili dipinti, ciocche spente in tutti e due i bracci.
- Le ciocche non si montano sulla testa di prima del giro 488.

**Controlli dopo l'ultimo ritocco, verdi.** ciocche-2764, teste-470 (verde e braccio senza 488), visi-493, teste-568, nuca-2087, tondo-2186, chioma-piena-2738, tempia-2089, fronte-pulita-2504, tempia-curva-2358, viso-intero-2622, capelli-2230 (infermeria, spogliatoio), mappa-unica.

**Verdi prima dell'ultimo ritocco** (che accorcia o toglie le ciocche staccate più di 4,5 mm). teste-470 bracci rossi, teste-502, budget-1631 di giorno, capelli-2230 (firma, presentazione, autografi), fili-2111, cucitura-2741, ricci-luce-2740, riccioli-1841, ciuffo-nodo-2739, fronte-liscia-2737, ricci-2090, rasati-2112/2309/2310/2311/2312, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, neutro-2196, stacco-guancia-2503, basetta-2359, orecchio-2360, tempia-pelle-2361, aloni-guancia-2362, barba-589, basetta-620, pizzetto-667, barba-2231, capelli-parata-1029, viso-impegni-2663, pelle-1043.

**Non girati.** attaccatura-414 (di notte già rosso da prima), budget-1631 di sera con la versione finale (di notte verde, rifatto dopo), gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

![prima e dopo](giro2764-prima-dopo.jpg)
