# Giro 3544 (PO-3771): dopo la firma, visite mediche e arrivo al club si aprono subito

**Richiesta (Antonio, 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

**Causa misurata.** Nel trasferimento le tre scene arrivano una dopo l'altra e ognuna si montava solo quando toccava a lei.

**Correzione.**
- Le visite si preparano dietro mentre si vede la firma; l'arrivo al club (chiave `arrivoclub`) mentre si vedono le visite.
- Se la scena in corso finisce da sola e la prossima si sta ancora montando, resta viva sull'ultima inquadratura **al massimo 6 s**, poi si va avanti comunque. Un tocco qualunque, «Salta» compreso, passa subito avanti (`tieni3544`).

**Misure** (banco, processore a metà velocità, scheda grafica simulata; due corse col verde (0,45 e 0,32 · 0,28 e 0,25 s), una col rosso; telefono vero mai misurato).

| Attesa fra una scena e l'altra | Prima | Dopo |
|---|---|---|
| firma → visite | 8,78 s | 0,45 s |
| visite → arrivo | 7,26 s | 0,28 s |

**Il conto intero.** Una parte dell'attesa non sparisce: diventa scena viva. Sul banco la firma resta a schermo 17,6 s invece di 10,3 e le visite 12,3 invece di 6,7. Dalla comparsa della firma a quella dell'arrivo sono circa 30,6 s contro 33. Il guadagno è che non c'è più il caricamento in mezzo, non che la sequenza sia molto più corta. A processore pieno, senza la tenuta, le visite si aprivano già in 0,44 s. Chi tocca «Salta» prima che la prossima sia pronta aspetta il resto del montaggio.

**Controlli.** `pronta-3544` (verde e `:rosso`, spegnimento `__CPM_NO_G3544`): attese, puntini d'attesa, copie nascoste rimaste, errori. `arrivo-2560` parte D conta solo le tele a schermo: la copia nascosta non è una seconda scena visibile.

**Non girati:** gate completo, partita-vera, memoria-2483 parte A, mappa intera.
