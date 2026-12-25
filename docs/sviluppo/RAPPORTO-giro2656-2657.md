# Giri 2656-2657 (PO-2883/2884): Home col testo al 200%

Trovati guardando la Home nuova (ramo della Home guidata, c6b8c22f) e presenti uguali su main 7.999.712.
Misura: viewport mobile + `html{-webkit-text-size-adjust:200%}` a 360 px.

- 2656 · «La tua stagione» (Partite/Gol/Assist/Voto medio): «7,4 · Voto medio» usciva di 39 px. Ora `dueRighe2656` (src/11) passa a due righe da due quando una colonna non ci sta (mai tre più una). src/18, rosso `__CPM_NO_G2656`.
- 2657 · Fiducia del mister / Popolarità: «64/100» tagliato di 36 px e «POPOLARITÀ» oltre il bordo della casella. Ora il numero va a capo sotto il gradino e, se una parola non ci sta, le due caselle vanno una sotto l'altra (`colonnaSola2657`, Home e Club). Rosso `__CPM_NO_G2657`.

Guardiano `npm run testo-2656` (riga MAPPA src/01|1[178]): verde 0 tagli a 360/200, 412/200, 360/100; rosso 2 tagli per zona (63 e 53 px).
Foto `testo-2656-home.jpg` (sinistra prima, destra dopo).
Prove: test:logic 81/0 · save-compat · design-system · career-critical · griglia-mobile verdi · mappa-unica 0.
