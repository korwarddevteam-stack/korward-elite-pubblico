# Giro 3215 · PO-3442 — il dribbling perso

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): gesti piu' naturali, «la preparazione dei gesti in generale».

**Difetto.** Dribbling fallito: eroe quasi fermo per mezzo secondo (rallentatore 0,28), pallone rubato che saliva a mezza gamba in mezzo ai due corpi,
rimbalzo a caso a fine corsa e salto di 1,7-2 u quando il difensore lo prendeva (due guide sullo stesso corpo: raccoglitore 1263 e blocco 93).

**Correzione** (`src/12`, rosso `__CPM_NO_G3215`).
- Rallentatore del dribbling da 0,8 a 1, come cross e passaggio (3203); vale anche quando riesce.
- Il pallone resta al piede dell'eroe finche' il difensore non arriva, poi esce raso di fianco al difensore, senza rimbalzo.
- Chi lo ruba e' l'unico a muoverlo dopo: il blocco 93 si ferma, il corpo parte verso il pallone.

**Misura** (gi30, gi120 az.2, gi174 az.2, falliti; prima -> dopo): 1 u percorsa dall'eroe 0,92 -> 0,49 s · pallone a quota 0,62 -> 0,24 ·
velocita' massima del pallone 12,9-21,3 -> 6,1 u/s. Riguardata la partita vera seme 831, terzo highlight. Probabilita' di riuscita non toccate.

**Guardiano** `npm run dribbling-perso-3215` (~80 s, verde + rosso).

**Verdi.** @VERDI@

**Rossi non di questo giro.** chiusura-665: braccio verde 5 su 5, il braccio rosso non separa neanche spegnendo il 3215. dribbling-226: gi18 az.1 successo (camera), gia' noto.

**Non finiti.** dribbling-226 oltre i 560 s. salti-274 non girato (troppo lungo).
