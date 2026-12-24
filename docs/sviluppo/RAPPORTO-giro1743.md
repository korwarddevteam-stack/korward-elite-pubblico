# Giro 1743 / PO-1970 — il pallone da vicino

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Trovato.** 1) Col pallone fermo i 14 pallini della scia si sommavano sopra il pallone, piu' in alto di lui: una nuvoletta bianca. 2) Sul telefono la mappa delle ombre
ha punti da 0,28 u: il pallone ne copriva uno e lasciava un quadrato nero sul prato (il «quadratino scuro» gia' visto il 23/12 e non spiegato e' con ogni probabilita' questo). 3) Superficie piatta.
**Ora.** La scia comincia dove il pallone non c'e' piu'; sul telefono il pallone non scrive nella mappa delle ombre (resta il suo disco d'ombra, sul PC niente cambia);
stesso disegno di prima ma calcolato nello shader (`_pelle1743`, src/12): cuciture incise col filo, pannelli gonfi, grana, parte bassa in ombra, riflesso del cielo sul bordo.
**In piu'.** Il pallone da neve, nebbia e tempesta usciva dorato: ora e' arancione.
**Costo.** gi30, minimo di 14 prove, due corse per braccio: 69,8 e 73,0 ms contro 71,1 e 71,1 = nessuna differenza misurabile; 156 chiamate di disegno contro 170.
**Guardiano** `npm run pallone-1743`: nuvola 0, quadrato 0, dettaglio 2,9 contro 38.299 punti, 30.612 punti e 1,17 col rosso `__CPM_NO_G1743`.
**Provati verdi:** pallone-1743 verde e rosso, pallone-278 braccio verde (prima del ritocco dell'arancione), palleggio-sf8, test:logic 81/81, mappa-unica. Guardato in foto: fermo da vicino di giorno e con la neve; di notte prima degli ultimi ritocchi.
**Non girati:** rosso di pallone-278, scia in volo guardata in foto, PC, gate completo, partita-vera, sentinelle (al treno). Mai provato su un telefono vero.
**Foto:** pallone-1743-prima-dopo-412.jpg
