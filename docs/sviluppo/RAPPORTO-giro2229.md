# Giro 2229 · PO-2456 — la divisa vera nella serata di presentazione

**Richiesta** (Antonio): «migliora tutti i dettagli 3D». Segnalato da un altro thread: scarpe tutte bianche nella presentazione.

**Causa.** La fila della serata aveva solo le tinte di `corpoCG23`. Le gambe hanno una trama sola per pelle, calze e scarpe, che quelle tinte non toccano: calzettoni e scarpini
bianchi per tutti, qualunque club. Mancava anche il disegno della maglia (le strisce, la fascia) e il numero. In ritiro la divisa c'era, ma senza numero gli scarpini del giro 1791 sono bianchi.

**Correzione.** `src/16`: la serata usa `_applyHyperKit` con `buildKit`, disegno, stemma e sponsor del club, come le altre scene; il numero e' quello della partita (`numeriRosa2229`, `src/09`).
In ritiro la maglia resta senza numero, ma gli scarpini sono quelli della partita. Chi non e' piu' in rosa li ha decisi dal nome (`scarpe2229`). `src/18` passa la stagione alla serata.

**Rosso** `__CPM_NO_G2229`. **Guardiano** `npm run scarpe-2229`: serata 6 paia diverse e uguali al numero, disegno e sponsor presenti (rosso: nessuno); ritiro 7 paia diverse su 10 compagni (rosso: 1).

**Verdi:** scarpe-2229, ritiro-489, volti-ritiro-2228, presentazione-1313, presentazione-1758, serata-314, serata-261, stemma-1838, sponsor-1588 (solo braccio verde delle scene), mappa-unica.
**Peso della serata** (una misura per braccio, dopo / prima): trame 8,58 / 9,32 Mpx, chiamate 114 / 118, fotogrammi del banco 19,3 / 18,3.

**Non girati:** gate, partita-vera, sentinelle, career-critical, presentazione-225, spalle-146, pelle-240, budget-1631.

![prima e dopo](giro2229-prima-dopo.jpg)
