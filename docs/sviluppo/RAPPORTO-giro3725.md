# Giro 3725 · PO-3952 — Scivolata vinta: il battuto va oltre con lo slancio

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», «cura le scene 3d».

**Difetto.** Partita vera, camera vera, seme 609 hl 1 («Scivolata netta» riuscita): tolto il pallone, l'avversario restava in piedi e fermo per piu' di un secondo accanto al pallone libero, mentre l'eroe si rialzava e andava a prenderlo. Uguale nel seme 550 hl 1.

**Causa.** La regola 1594 manda il battuto verso il pallone, fermandolo prima (1,5 u, o 3,2-3,6 u se il pallone ce l'ha un altro). Dopo la scivolata il pallone rotola a circa 3 u: il punto d'arrivo e' quasi quello di partenza.

**Correzione.** `src/12`, blocco 1594: su una scivolata (non sugli interventi in piedi), appena il pallone si muove il battuto passa di fianco all'eroe a terra, dal lato opposto al pallone o, se quello e' il lato della camera, dall'altro; lo supera di 3 u e poi torna alla regola 1594. Il limite di 6 u della rincorsa si conta da dove ha perso il pallone. Rosso `__CPM_NO_G3725`. Le probabilita' non cambiano.

**Misura** (corpi disegnati, seme 550 hl 1, fra 0,5 e 1,6 s): strada del battuto da 0,03-0,19 a 6,42 u, distanza minima dall'eroe 1,01 u. Camera vera su 550 hl 1, 563 hl 2, 609 hl 1: passa dietro l'eroe.

**Trovati strada facendo.** La prima stesura rinunciava se il lato libero era quello della camera: il pallone schizza da un lato o dall'altro secondo la fluidita' della macchina, quindi sotto carico lo slancio non partiva. E la rincorsa ripartiva dal punto in cui si girava: si fermava a meta' campo (visto da perde-palla-1594, braccio verde, corsa 1,0-1,9 u invece di 5,6-6,7).

**Resta.** In 550 hl 1 il battuto parte circa 0,2 s dopo il tocco.

**Guardiano.** `scivolata-slancio-3725` (circa 60 s): verde almeno 4 u di strada e mai sotto 0,8 u dall'eroe; rosso al piu' 2 u.

**Verdi.** scivolata-riparte-3265, vicino-riparte-3632, compagno-prende-3645, vinto-libero-3724, battuto-largo-3540, contrasto-davanti-3722, recupero-lontano-2541, anticipo-riparte-3293, lato-libero-2746, spazzato-riparte-3400, vinto-quadro-3421, duello-quadro-3119, difesa-343, mappa-unica, test:logic. vinto-quadro-3421 non giudica in parallelo: girato da solo.

**Rosso gia' prima.** perde-palla-1594: braccio verde e rosso 1594 a posto; il braccio rosso 3431 non separa, uguale sulla versione precedente.

**Non girati.** Gate completo, partita-vera, career-critical.
