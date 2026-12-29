# Giro 3765 / PO-3992 — Anticipo vinto in piedi: il battuto non copre più l'eroe

**Richiesta (Antonio, dal coordinatore, 27/12):** «la preparazione dei gesti in generale», gesti e scene più naturali.

**Difetto (partita vera, seme 610 hl 2, «Anticipa sul primo controllo» riuscito):** dopo il tocco l'avversario restava impalato circa un secondo, poi incrociava l'eroe dal lato della camera e lo copriva.

**Causa:** eroe e battuto, uno di fronte all'altro, sceglievano il lato senza guardare la camera; il battuto partiva solo col pallone a 2,5 u e restava fermo per l'«inciampo» (`opp_stumble`), che sul corpo 3D non si vede.

**Correzione (src/12):** l'eroe riparte dal lato della camera, il battuto dall'altro; parte quando il pallone si è mosso di 0,5 u e l'inciampo si chiude lì. Non vale sulle scivolate. Rosso `__CPM_NO_G3765`.

**Misura (corpi disegnati):** all'incrocio il battuto passa a z -0,56 / -1,2 dall'eroe (dietro) in tutte le prove, anche con cinque film insieme; prima passava davanti (z fino a +1,0) in almeno 4 film su 6, a seconda del rimbalzo. Distanza minima 0,71-0,82 u (prima 0,66). Guardato con la camera vera: l'eroe resta sempre visibile.

**Resta:** fra 0,5 e 1 s il battuto si muove ancora poco (0,1-0,3 u); poi corre.

**Guardiano:** `npm run anticipo-incrocio-3765` (~60 s). Il rosso si ripete fino a 3 volte perché il lato di prima dipendeva dal rimbalzo; il verde si gioca una volta.
Adeguato `padrone-visibile-3487`: il braccio rosso spegne anche il 3765.

**Verdi:** anticipo-incrocio-3765, anticipo-riparte-3293, contrasto-davanti-3722, scivolata-riparte-3265, scivolata-slancio-3725, vicino-riparte-3632, spazzato-riparte-3400, compagno-prende-3645, vinto-libero-3724, vinto-corre-3348, lato-libero-2746, recupero-lontano-2541, difesa-343, battuto-largo-3540, vinto-quadro-3421, padrone-visibile-3487 (adeguato), mappa-unica, test:logic.

**Rossi già prima:** perde-palla-1594 (solo il braccio rosso 3431).

**Non girati:** gate completo, partita-vera, career-critical.
