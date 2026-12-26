# Giro 2863 · PO-3090 — Sul cross si arriva di corsa

Richiesta di Antonio (25/12): «rendere più naturali le conclusioni».

**Visto e misurato** (partita vera, seme 826, quinto highlight). Mentre il cross volava (1,2 s) l'eroe restava immobile sul punto del colpo e saltava da fermo.

**Correzione** (src/12, dove nasce il bersaglio dell'eroe, e nell'esecutore della costruzione). Quando il pallone arriva da un compagno (cross, angolo, punizione in mezzo) l'eroe aspetta
2,6 u più indietro rispetto alla porta e parte negli ultimi 0,8 s del volo: arriva sul punto del colpo, lo stesso di prima, insieme al pallone. Vale per testa, tiro al volo e controllo.
Bersagli logici, esito, probabilità e durata non cambiano. Rosso `__CPM_NO_G2863`.

**Misura.** Strada durante il volo del cross: 0 u prima, 2,6 u dopo; velocità massima 4,5 u/s; pallone a 0,33-0,46 u dall'eroe all'arrivo.

**Guardiano.** `npm run rincorsa-testa-2863` (testimone `__CPM_G2863`, testa 826:5 e volée 831:5).

**Nota di versione.** Sui cross e sui calci d'angolo arrivi di corsa sul pallone: stacchi e tiri al volo non partono più da fermo.
