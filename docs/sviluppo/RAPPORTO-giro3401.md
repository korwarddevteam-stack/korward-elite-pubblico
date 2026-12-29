# Giro 3401 (PO-3628): mentre la camera gira dietro, l'eroe resta nello schermo

**Richiesta** (Antonio, 27/12): «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto misurato** (partita vera, seme 483 hl 2, «Chiusura immediata» riuscita col pallone a un compagno alle spalle). Da 1,2 a 1,8 s, mentre la camera girava dietro, si vedeva prato vuoto: eroe in media a 0,78 di mezzo schermo dal centro (1 = bordo), pallone fuori.

**Causa.** Lo sguardo stava a metà fra eroe e pallone (giro 3293) anche quando i due erano troppo lontani per stare insieme in uno schermo verticale.

**Correzione** (src/12, blocco della camera del finale, solo azioni difensive vinte). Durante il giro lo sguardo si sposta verso il pallone solo di quanto lascia l'eroe nel quadro; da 1,6 a 1,95 s torna a metà strada, così si vede il compagno col pallone. Rosso `__CPM_NO_G3401`.

**Misura dopo.** Eroe in media a 0,36 (rosso 0,78). Guardata anche in partita vera seme 484 hl 1.

**Guardiano** `npm run giro-eroe-3401` (verde e rosso, circa 45 s).

**Verdi:** giro-eroe-3401 (due volte), anticipo-riparte-3293, recupero-dietro-3158, area-finale-3156, camera-252, test:logic, mappa-unica.

**Rossi già noti:** contrasto-1978 su gi155 (eroe coperto dal battuto: 0,30 prima di questo giro, 0,33 ora) e recupero-viso-2783 (braccio verde a posto, il braccio rosso non separa).

**Non girati:** gate completo, partita-vera.
