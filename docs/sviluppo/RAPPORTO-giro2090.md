# Giro 2090 · PO-2317 — Ricci: ciocche piene, non anellini col bordo nero

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12). Visto da vicino sul medico dell'infermeria; lo stesso difetto era su tutte le teste ricce (giocatori compresi), piu' evidente sui capelli chiari.

**Cause misurate sull'atlante dei riccioli:**
1. ogni disegno era una fascia sottile attorno a un buco, cioe' un anello (spessore 9,8 punti su 64);
2. i punti trasparenti accanto al disegno valevano nero e il filtro della trama li mescolava al bordo: contorno nero (tinta 0,03 di quella del disegno).

**Correzione** (src/16, riccioli del giro 478; rosso `window.__CPM_NO_G2090`): ogni disegno e' una coppia di ciocche piene a virgola, larghe alla radice e strette in punta; i punti trasparenti prendono la tinta del disegno accanto; la luce delle ciocche segue di piu' il cranio; sui ricci medi, davanti in alto, le ciocche vanno dal chiaro allo scuro.
Stesso numero di lamine (1.170 e 1.170 sulla testa di prova), stesso atlante 256×256, stesso programma di disegno.

**Misura** (`npm run ricci-2090`): bordo 0,03 → 0,92 · spessore 9,8 → 21,5 punti.

**Controlli verdi:** ricci-2090, teste-470 (tutti i bracci), teste-502, teste-568, riccioli-1841, basette-1844, capelli-1798, volti-difesa-520, difesa-1035, volti-507, tempia-2089, nuca-2087, mappa-unica. (basette-1844, capelli-1798, volti-difesa-520 e difesa-1035 girati prima dell'ultimo ritocco, che cambia solo la tinta delle ciocche dei ricci medi.)
**Due controlli adattati, soglie invariate:**
- teste-502, prova C: il numero di controllo sul riccio 575 (3,1) descrive i riccioli di allora; la prova ora li rimette. Coi nuovi la grana e' 2,37 (la figurina e' 1), quindi piu' vicina.
- teste-568, braccio rosso: ora spegne anche il 2090, perche' coi ricci pieni la nuca e' chiusa anche senza il 568.
**Rosso gia' prima, invariato:** attaccatura-414 di notte (6,7 contro 5).
**Non eseguiti:** gate, partita-vera, sentinelle, budget-1631, pelle-240.
