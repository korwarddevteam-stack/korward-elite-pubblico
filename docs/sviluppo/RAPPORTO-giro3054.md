# Giro 3054 · PO-3281 — la stessa partita sceglie le stesse schede a ogni velocità del telefono

**Sintomo.** `audio-161`, controllo 9: due partite allo stesso seme differiscono in una sola voce su 254, `candidate` al 19'.
**Causa misurata.** Tre pagine insieme (processore pieno, metà, un quinto), tre giri: la lista delle sedici schede cambia. Momento, possesso, punto dell'eroe
identici; cambia solo il punto del pallone passato a `selectContextualSituations`: 54,56 oppure 78,97. In quell'istante l'apertura della scena può avere già
dato il pallone al compagno più vicino (giro 84), la cui posizione dipende dal tempo reale.
**Correzione** (`src/15`): si passa il pallone del motore (`_bx3054`). Rosso `__CPM_NO_G3054`. Per il giocatore non cambia quasi nulla: nella partita di prova
la scena la costruisce il motore, la scheda pescata è la riserva.
**Guardiano** `npm run candidate-3054`: pallone in scena spostato di 25 (`__CPM_OST3054`); verde 2 liste uguali su 2, rosso 0 su 2.
**Sonda riparata.** `audio-161`: con `Gb162` la partita finisce 1-0 (controllo 8 non giudicato). Scansione di sei nomi: Gc162 3-0, Gd162 2-1, Ge162 1-0,
Ga163 2-0, Gb163 3-1, Gc163 2-1. Ora `Gd162`; soglie invariate.
**Girati verdi:** candidate-3054, ripetizioni-2821, mappa-unica, test:logic. `event-ledger` stampa verde ma il processo non si è chiuso entro 9 minuti.
`audio-161` tutto verde (nove controlli) e rosso come deve.
**Secondo controllo riparato: `cross-camera-1261`** (segnalato rosso dal giro 3031). Misurava al banco un volo del cross che nel gioco non si rigioca più (giro 1282).
In partita vera (seme 271, volée su angolo) eroe e pallone stanno insieme nel quadro in 7 fotogrammi su 7: nessun difetto di camera. Il guardiano ora misura quella
scena. Il rosso spegne anche il 2719 (0,43): da solo il 1261 non cambia più il volo.
**Non girati:** gate completo, partita-vera, career-critical.
