# Giro 2184 · PO-2411 — la manica della tuta non trapela sulla mano, polsino dritto

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12). Dove: chi porta tuta o giacca visto da vicino (tifosi, medico, mister, compagni in ritiro).

**Sintomi.** 1) Riga tratteggiata scura sul dorso della mano, dalla nocca al polso. 2) Polsino a scaletta, con una scheggia di pelle dentro la manica dal lato del pollice.

**Causa misurata** (`_trama573`, src/12: la manica e' dipinta sulla trama delle braccia)
1. Appena fuori dai pezzi della mano la trama era gia' color manica: lungo la cucitura il filtro ne pescava dei punti (68,7 % dei campioni a un punto e mezzo dal bordo).
2. Il taglio del polsino doveva essere un piano, ma i vertici guidati dal pollice o dal gomito avevano un valore finto: confine fino a 66 mm dal piano, contando la scheggia e le macchie sulla cucitura.

**Correzione** (interruttore `__CPM_NO_G2184`)
- La pelle (e la manica) continuano per 8 punti oltre il bordo dei pezzi: vince il pezzo piu' vicino.
- Distanza vera dal piano per ogni vertice; sfumatura di due punti lungo il piano. Il taglio sta 6 mm prima dell'articolazione: piu' avanti saliva sulla base del pollice.

Nessun triangolo, trama o programma in piu'. Tempo per dipingere le braccia della scena (due giri per braccio): 306 e 364 ms contro 330 e 355 di prima, uguale entro il rumore.

**Misura** (`npm run mano-2184`): campioni color manica 68,7 % → 0,0 %; confine dal piano 66,6 → 0,0 mm.
**Provati verdi:** mano-2184, polsini-1105 (denti 0,009), infermiera-1049, abito-573, abito-581, mister-tuta, dita-2113, tuta-2091, bacino-2183, mappa-unica.
**Non provati:** gate completo, partita-vera, sentinelle, budget-1631 (li fa il treno).

**Resta:** la scarpa della tuta usa la stessa tecnica e non e' stata guardata; le ombre rossastre fra le dita sono nella trama della mano.
