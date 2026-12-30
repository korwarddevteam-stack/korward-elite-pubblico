# Giro 3768 / PO-3995 — Il cross non attraversa più un difensore

**Richiesta (Antonio, dal coordinatore, 27/12):** highlight più naturali. Segnalato dal lavoro sui tiri: sui cross il pallone passa dentro un avversario.

**Difetto (misurato su 42 cross riusciti forzati, 36 con un avversario vicino al volo):** in 7 il pallone passa a meno di 0,45 u dalle ossa di un avversario, il minimo è 0,10.

**Cause:**
1. La regola del giro 2191 (chi sta sulla linea si scosta) vale per tiro, testa e punizione, non per il cross.
2. Punizione col cross basso (gi14, gi15): la barriera è centrata proprio sulla linea del cross e il pallone, alto un metro, la attraversa.

**Correzione (src/12):**
- la regola 2191 vale anche per il cross. Il lato si sceglie da dove il corpo sarà quando il pallone gli arriva, non da dove sta adesso; e un difensore oltre il punto d'arrivo non viene più scambiato per uno sulla linea di porta;
- sul cross basso da punizione la barriera scala di lato insieme durante la rincorsa, verso la porta che copre.

Esito e punto d'arrivo del cross non cambiano. Rosso `__CPM_NO_G3768`.

**Misura:** da 7 casi a 2: gi165 a 0,41 u (prima 0,10) e gi173 a 0,20, che non è il cross ma il passaggio di preparazione prima.

**Guardiano:** `npm run cross-libero-3768` (~60 s): verde 0,70-0,87 u, rosso 0,12-0,20 u.

**Verdi:** cross-libero-3768, cross-corsa-3203, cross-incontro-3581, volee-incontro-3583, compagno-cross-3582, fasce-364, barriera-salta-1760, barriera-tempo-2367, barriera-viva-2365, barriera-area-1769, barriera-respinge-2955, punizione-larga-2494, punizione-camera-1766, punizione-ferma-3211, mappa-unica, test:logic.

**Rosso già prima:** testa-libera-2866, solo sul braccio rosso.

**Resta:** i passaggi di preparazione (triangolo, uno-due) non sono coperti dalla regola. Il giro 3762 del ramo dei tiri tocca la stessa riga per tiro e testa: sul cross vale il calcolo di questo giro (`G.p68`).

**Non girati:** gate completo, partita-vera, career-critical.
