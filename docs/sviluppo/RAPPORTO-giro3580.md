# Giro 3580 · PO-3807 — la rincorsa dura quanto il finale

**Richiesta.** Antonio: gesti e scene degli highlights più naturali (27/12).

**Difetto.** Contrasto perso (partita vera, seme 531, azione 2): l'eroe rincorreva chi lo aveva saltato, poi si piantava a braccia ferme; anche l'avversario col pallone si fermava e faceva mezzo passo indietro. L'eroe stava fermo 1,02 s sugli ultimi due secondi di scena.

**Causa.** Due tetti uguali di 12 u (rincorsa dell'eroe, giri 1495/3347/3539; conduzione di chi vince il duello, giro 2112) finivano a 2,45 e 2,9 s, mentre la scena arriva a 3,6 s.

**Correzione** (src/12, rosso `__CPM_NO_G3580`). Tetto a 20 u per tutti e due. Al limite dell'area chi conduce si ferma come prima; dopo una corsa lunga comincia a frenare 2 u prima, così il pallone resta fuori.

**Misura dopo.** Fra 1,5 e 3,5 s: eroe fermo 0,07 s (prima 1,02), strada dell'eroe 15,7 u (7,3), dell'avversario 17,1 u (11,3).

**Guardiano.** `npm run rincorsa-lunga-3580`, verde e rosso, ~45 s.

**Verdi.** rincorsa-lunga-3580, rincorsa-corpo-3539, battuto-parte-3347, rincorsa-2638, inseguimento-1495, perso-subito-3422, camera-difesa-3557, porta-palla-3556, contrasto-perso-2761, vincitore-2112 (soglia della corsa dell'avversario 24 u invece di 16), mappa-unica, test:logic.

**Rosso già prima.** saltato-spalle-3555: il braccio rosso non separa su gi138 (0,63), identico con questo giro spento; il braccio verde è al 100%.

**Non girati.** Gate completo, partita-vera, career-critical.
