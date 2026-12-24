# Giro 2111 · PO-2338 — capelli corti e lisci: fili, non velluto

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D». Interruttore rosso: `window.__CPM_NO_G2111`.

**Sintomo.** Da vicino, dall'alto e da dietro, i capelli corti erano una stoffa sfocata a chiazze, con una «cerniera» rossiccia a denti di sega dalla cima alla nuca.
**Causa misurata.** 1) La trama cotta ha 512 punti per tutta la testa: sulla nuca un punto vale circa 1 mm, un filo non ci sta. 2) La maschera della chioma fuori dalle isole della trama vale 0: lungo le cuciture i capelli prendevano la luce della pelle.
**Correzione** (`src/16`). I fili li disegna lo shader sulla posizione (scendono dalla cima, spariscono quando sono piu' piccoli di un pixel); la cottura delle stesse teste tiene solo una variazione leggera; la maschera ripete il vicino per 4 punti fuori dalle isole. Nessun programma in piu' fra una testa e l'altra (forza 0 per ricci, rasati, afro).

| Misura (`npm run fili-2111`, 14 figurine) | prima | dopo |
|---|---|---|
| grana attraverso i fili / lungo i fili, mediana | 1,14 | 2,59 |
| peggiore | 0,81 | 2,04 |
| punti di cucitura senza capelli | 100 % | 0 % |

**Costo** (banco, grafica software, tempo di un disegno della sola testa): a schermo pieno 46,8 contro 38,8 ms; a distanza 3, 30,5 contro 29,4 ms. Sul telefono non misurato.

**Prove.** Verdi: fili-2111, teste-470, tempia-2089, teste-568, teste-502, ricci-2090, mappa-unica. Rosse anche senza questo giro (rifatte sul commit prima): teste-496 (R grana ricci 1,67 contro 1,6), attaccatura-414 di notte (mister 6,9 contro 5). In attaccatura-414 di notte Oscar Hayes passa da 4,9 a 5,1, appena oltre il limite: a occhio nessuna fascia.
teste-568, teste-502, tempia-2089, ricci-2090 e teste-496 sono state girate prima dell'ultimo ritocco, che ha solo escluso dai cambi di cottura ricci, rasati e afro.
**Non girati:** gate, partita-vera, sentinelle, budget-1631.
**Resta:** arco rosato sulla cima degli stempiati biondi e macchie sulle teste rasate (prossimo giro).
