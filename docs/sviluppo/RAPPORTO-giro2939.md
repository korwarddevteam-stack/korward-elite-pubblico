# Giro 2939 · PO-3166 — Spogliatoio: compagni ed eroe col viso della loro figurina

**Difetto.** Nello spogliatoio i compagni seduti avevano la faccia slavata accanto a braccia e mani giuste.

**Causa misurata.** La regola del viso (`SPOG861`, src/16) era tarata sul primo piano della bocca, in ombra sotto le plafoniere. Il giro 2619 l'aveva corretta solo per il mister. Dalla camera vera, su 15 compagni dal chiaro al molto scuro: distanza mediana dal ritratto 12 (fino a 19); eroe 8.

**Correzione.** `SPOG861.r.compagno` [0,97 · 0,78 · 0,70] e `.eroe` [1 · 0,90 · 0,85]: lo stesso peso basta per ogni carnagione. Solo colori passati alla scheda grafica: nessun programma, geometria o trama in piu'.

| distanza dal ritratto | prima | dopo |
|---|---|---|
| compagni, spogliatoio | 12 | 4-6 |
| eroe, spogliatoio | 8 | 4,5 |
| compagni, festa | 17 | 6 |
| eroe, festa | 16 | 12 |

**Guardiano.** `npm run visi-spogliatoio-2939` (~50 s): pallore (blu/rosso del viso rispetto alla figurina) compagni 1,01 contro 1,17 (limite 1,08), eroe 1,18-1,22 contro 1,27-1,32 (limite 1,24). Quattro giri verdi. Rosso `__CPM_NO_G2939`.
Sonde: `braccia-passi-1610.mjs` e `viso-braccia-1879.mjs` hanno l'opzione `prepara` (teste cotte prima della scena); senza, nulla cambia.

**Prove verdi.** viso-spogliatoio-2619, viso-intero-2622, viso-ufficio-2507, biondi-2937, raccolti-chiari-2936, capelli-luce-2929, barba-2231, capelli-2230 (infermeria, spogliatoio), persone-1902 (spogliatoio), spogliatoio-854, spogliatoio-2415, volti-1029, pelle-1043, mappa-unica. Tre (viso-spogliatoio-2619, pelle-1043, spogliatoio-2415) erano rosse o non giudicate con altri browser accanto, verdi rifatte da sole.
**Non girate:** gate, partita-vera, sentinelle, viso-braccia-1879 (guardiano gia' rosso prima).

**Resta.** Eroe nella festa ancora un po' chiaro (viso e mani pero' dello stesso colore).

![prima e dopo](giro2939-prima-dopo.jpg)
