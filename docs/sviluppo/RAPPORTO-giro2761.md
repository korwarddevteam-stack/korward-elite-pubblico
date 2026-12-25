# Giro 2761: contrasto perso, si vede l'avversario che se ne va

Voce nuova (PO-2988): anche nei momenti che contano, dopo un contrasto o una finta persi il quadro tiene eroe, avversario e pallone.

- **Sintomo** (partite vere, semi 61 e 66, segnalato da un altro thread): l'eroe restava da solo nel quadro per circa 2,5 s.
- **Causa**: il giro 2640 valeva solo per gli highlights normali; in quelli che contano la camera stava addosso all'eroe.
- **Correzione** (src/12, finale O9): il 2640 vale sempre; la camera del contrasto si chiude appena il pallone passa l'eroe e va oltre 2,5 u; se i due si allargano la camera arretra.
- **Misura**: eroe e pallone insieme nel quadro dopo il contrasto, 0% -> 92% dei fotogrammi.
- **Limite**: oltre 16 u di distanza si torna sull'eroe da solo.
- **Guardiano**: `npm run contrasto-perso-2761`; rosso `__CPM_NO_G2761`.
- difesa-persa-1975 e duello-davanti-2495 girano col 2761 spento nei due bracci: provano il finale sul solo eroe, che resta quando l'avversario e' lontano.
- Rifatti e verdi: difesa-persa-1975, duello-davanti-2495, coperto-2743, finta-persa-2720, contrasto-1978, viso-finale-2636 (prima dell'ultimo ritocco), mappa-unica. Non girato: gate completo.
