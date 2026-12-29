# Giro 3724 · PO-3951 — Pallone vinto dall'eroe: nessuno gli passa dentro

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», «cura le scene 3d».

**Difetto.** Partite vere, camera vera. Seme 606 hl 1 («Anticipa sul primo controllo» vinto): l'eroe riparte col pallone e un compagno gli attraversa il corpo, poi un avversario gli passa davanti all'obiettivo. Seme 598 hl 3 («Contrasto pulito senza fallo» vinto): un avversario che rientra lo copre.

**Causa.** La regola 3539/3540 (tutti girano al largo di chi porta via il pallone) saltava il caso in cui il pallone l'ha vinto l'eroe; la 3255, che protegge l'eroe, non vale nelle azioni difensive.

**Correzione.** `src/12`, blocco 3539: vale anche quando chi ha vinto e' l'eroe (`_h24`). Se il corpo arriva quasi sulla sua linea passa dalla parte opposta alla camera, e tiene il lato scelto. Rosso `__CPM_NO_G3724`.

**Misura** (corpi disegnati, seme 606 hl 1, distanza minima del compagno fra 0,9 e 2,2 s, tre ripetizioni): prima 0,15-0,65 u, dopo 2,84-3,45 u.

**Resta.** In 598 hl 3 due avversari passano ancora a circa 1,5 u dall'eroe, senza coprirlo.

**Guardiano.** `vinto-libero-3724` (circa 60 s): verde almeno 1,8 u, rosso al piu' 0,9 u.
Adeguato `contrasto-davanti-3722`: il braccio rosso spegne anche il 3724, che da solo toglie i corpi davanti all'eroe; soglie invariate.

**Verdi.** contrasto-davanti-3722, compagno-duello-3723, contrasto-terra-3202, vinto-corre-3348, rincorsa-corpo-3539, battuto-largo-3540, anticipo-riparte-3293, scivolata-riparte-3265, lato-libero-2746, limite-porta-3541, compagno-prende-3645, vicino-riparte-3632, spazzato-riparte-3400, recupero-lontano-2541, piede-pallone-3289, mappa-unica, test:logic. viso-finale-2636 rosso una volta in parallelo (gi139), verde da solo. vinto-quadro-3421 e compagno-finta-3672 verdi da soli.

**Instabile.** contrasto-camera-1280, lanciato da solo: 4 verdi su 6 (gi168 80, 85, 80, 65, 80 %; una corsa rossa senza dettaglio salvato). Sulla versione di prima 3 verdi su 3, ma al limite: gi168 81, 80, 75 % con soglia 75. gi138 sale da 85-90 a 95-100 %. La prova spegne le camere 1800 e 3119, quelle che in partita comandano: l'inquadratura vera la giudica vinto-quadro-3421. Un peggioramento di gi168 in questa prova non si puo' escludere; soglia non toccata.

**Non girati.** Gate completo, partita-vera, career-critical.
