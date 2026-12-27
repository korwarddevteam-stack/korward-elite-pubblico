# Giro 3251 · PO-3478 — il dribbling perso

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): gesti piu' naturali, «la preparazione dei gesti in generale».

**Difetto.** Dribbling fallito: eroe quasi fermo per mezzo secondo (rallentatore 0,28), pallone rubato che saliva a mezza gamba in mezzo ai due corpi,
rimbalzo a caso a fine corsa e salto di 1,7-2 u quando il difensore lo prendeva (due guide sullo stesso corpo: raccoglitore 1263 e blocco 93).

**Correzione** (`src/12`, rosso `__CPM_NO_G3251`).
- Rallentatore del dribbling da 0,8 a 1, come cross e passaggio (3203); vale anche quando riesce.
- Il pallone resta al piede dell'eroe finche' il difensore non arriva, poi esce raso di fianco al difensore, senza rimbalzo.
- Chi lo ruba e' l'unico a muoverlo dopo: il blocco 93 si ferma, il corpo parte verso il pallone.

**Misura** (gi30, gi120 az.2, gi174 az.2, falliti; prima -> dopo): 1 u percorsa dall'eroe 0,92 -> 0,49 s · pallone a quota 0,62 -> 0,24 ·
velocita' massima del pallone 12,9-21,3 -> 6,1 u/s. Riguardata la partita vera seme 831, terzo highlight. Probabilita' di riuscita non toccate.

**Guardiano** `npm run dribbling-perso-3251` (~80 s, verde + rosso).

**Verdi.** Uniti alla 774: dribbling-perso-3251, dopo-passaggio-3204, cross-corsa-3203, mappa-unica, check-src. Prima dell'unione: duello-perso-1593, saltato-1288, anticipo-1598, tocchi-corsa-3200,
contrasto-terra-3202, contrasto-perso-2761, passo-continuo-2958.

**Rossi non di questo giro.** chiusura-665: braccio verde 5 su 5, il braccio rosso non separa neanche spegnendo il 3251. dribbling-226: gi18 az.1 successo (camera), gia' noto.

**Non finiti.** dribbling-226 oltre i 560 s. piede-598: braccio verde letto a meta' prova, piede sul pallone a 0,12 e 0,26 u nei due palloni persi, verdetto non arrivato entro il tempo.
inseguimento-1495 non giudicato (al suo seme non c'e' piu' un contrasto, in entrambi i bracci). salti-274 non girato (troppo lungo).
