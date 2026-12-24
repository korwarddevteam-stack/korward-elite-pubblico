# Giro 2109 / PO-2336: le righe delle maglie dritte

Richiesta: Antonio 24/12, «migliora tutti i dettagli 3D».

**Difetto.** Da vicino le righe verticali della maglia facevano una piega a ogni triangolo del petto, si aprivano a raggiera sulla schiena e si interrompevano con uno scalino vicino alla spalla.

**Causa, due pezzi.**
1. Il disegno: ogni riga era uno spicchio d'angolo attorno al busto, quindi si spostava dove il petto sporge; la manica cominciava a 21,3 cm dal centro e non alla cucitura.
2. La stoffa: i pesi delle ossa del modello saltano da un punto all'altro e in posa la maglia si storce triangolo per triangolo (si spezzavano anche cerniera e stemma).

**Correzione.** Nello shader le righe sono verticali a distanza fissa dal centro, simmetriche, e sulla manica corrono dalla cucitura all'orlo, larghe come sul petto. Al caricamento i pesi del busto diventano la media dei vicini (`_pesi2109`, src/11, una volta sola: 24 + 5 ms sul banco per i due livelli di dettaglio). Nessun programma, trama o punto in più. Rosso `__CPM_NO_G2109`.

**Misura** (`npm run righe-2109`)

| | prima | dopo |
|---|---|---|
| bordi delle righe fuori dalla verticale (mm) | 11,57 | 1,0 |
| pieghe della stoffa in posa (gradi per metro) | 95 | 24 |
| larghezza dello stemma in posa (stemma-1992, rosso 0,82) | 0,93 | 0,96 |

**Prove verdi:** righe-2109, stemma-1838, stemma-1992, colletto-1993, colletto-1817, colletto-2088, collo-1795, collo-luce-1994, collo-verso-2023, strisce-corpo, cerchi-2026, manica-1843, maniche-1799, stoffa-1741, orlo-1586, orlo-1793, tuta-2091, mappa-unica. stemma-1992, collo-luce-1994 e righe-2109 lanciati insieme ad altri sono usciti rossi (stemma e collo «non giudicato», pochi corpi in scena); da soli verdi.

**Controllo toccato (soglie invariate).** colletto-1993: il braccio rosso spegne anche il 2109, che da solo liscia già il bordo. Gradino mediano: verde 4,7 mm, rosso (tutti e due spenti) 12,8.

**Resta.** Un dentino di pochi millimetri nella riga sulla scapola, che c'era già. strisce-1433 (barra in basso delle schermate, non c'entra con le maglie): il suo braccio rosso esce verde, quindi il controllo non separa; non verificato sullo stato precedente.

**Non girati:** gate, partita-vera, sentinelle, budget-1631, pelle-240, spalle-146 (al treno).
