# Giro 3121 / PO-3348 — cross oltre il secondo palo: chi riceve si vede mentre il pallone arriva

**Richiesta (Antonio, 27/12):** «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d». Segnalato dal controllo `fasce-364`.

**Difetto.** Sul «Cross sul secondo palo» da 33-35 u la camera dietro il punto di caduta (giro 2780) guardava il pallone: chi gli andava
incontro stava sul bordo o fuori (posizione nel quadro 0,87-1,31, dove 1 e' il bordo; cambia da una corsa all'altra).

**Correzione (`src/12`, blocco 1281).** Finche' il pallone vola lo sguardo sta a meta' fra pallone e ricevente; l'ottica si apre solo se i due
non ci stanno. Primo fotogramma sotto il nero dello stacco di sempre: nessun secondo in piu'.
**Dopo.** Ricevente entro 0,58-0,76, sguardo a meta' (scarto 0,07-0,08, prima 0,36-0,38).

**Il controllo.** `__CPM_F364` leggeva il quadro con lo sguardo della regia, non con la camera disegnata sull'area: contava «fuori» anche fotogrammi in
cui il ricevente si vedeva (il 55-57% del rosso di `fasce-364` era in parte questo). Ora si rilegge sulla camera disegnata (solo collaudo).

**Guardiani.** Nuovo `npm run ricevente-cross-3121` (verde + rosso `__CPM_NO_G3121`). `fasce-364`: verde 14 cross su 14, rosso rosso.
`camera-241`: il braccio rosso non mostrava piu' il difetto (2 testimoni su 8) perche' su tiri, passaggi e dribbling altre regole piu' recenti tengono
l'eroe nel quadro; nuovi testimoni, solo cross: rosso 7 su 7, verde sugli stessi. Soglie invariate. Il suo verde e' stato rifatto su 10 cross,
non sulle 22 azioni intere.
**Prove vicine verdi:** secondo-palo-2780, tiro-compagno-2721, testa-fuori-2274, cross-vicino-1808, respinta-lunga-2275, cross-area-1281.
**Non girati:** gate completo, catena della notte.
