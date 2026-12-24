# Giro 2175 (PO-2402) · Un programma grafico solo per tutte le carnagioni

**Causa.** Dal giro 433 chi ha la pelle scura compila un programma a parte per testa, pelle e gambe (sigla «S» nella chiave `pelle225…`). Con carnagioni diverse in campo i programmi raddoppiano. Sulla 7.999.693 `budget-1631` era rosso: giorno 73-75 e 76 (limiti 70,1 e 72,4), pioggia 81 e 82 (limiti 78,2 e 81,6).

**Correzione (src/16).** Il fattore delle carnagioni scure c'e' per tutti; chi non e' scuro porta (1,1,1). Limiti non toccati.

**Misura.** Giorno 67-69 e 69, pioggia 75 e 75: sotto i limiti. Stesso fotogramma fermo disegnato coi due programmi: 0 pixel diversi, con 1.524 pixel di pelle nel quadro e 294 materiali cambiati.

**Tempi (base 7.999.693, coi giri degli stadi).** Due corse per braccio, alternate; jsMed medio di scena 14, sua conclusione, scena 50, sua conclusione:
- giorno, coi giri 83 · 84 · 53 · 60 ms; senza i giri degli stadi e senza il 2175 77 · 78 · 46 · 51;
- pioggia, coi giri 74 · 81 · 54 · 59; senza 76 · 88 · 47 · 59.

La stessa versione oscilla da 64 a 91 ms fra due corse. Nessuna delle otto corse e' tutta verde: sforano i tempi in tutte tranne una, senza i giri, che sfora solo i programmi.

**Guardiano** `npm run pelle-2175`, rosso `__CPM_NO_G2175` (6 violazioni). Non girato: `pelle-240`, fermo per tempo sul banco.
