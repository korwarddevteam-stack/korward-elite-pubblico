# Giro 3800 (PO-4027) — Pallone vinto che va a un compagno dietro: la camera ci va subito

**Richiesta** (Antonio, 26/12 e 27/12): «cura le scene 3d»; «gli highlights secondo me sono ancora migliorabili».

**Difetto.** «Chiusura immediata» riuscita (partita vera, seme 627 hl 2): il pallone vola a un compagno 11-14 u alle spalle dell'eroe e per 1,5 s sullo schermo si vede solo l'eroe che corre da solo.

**Causa.** Dopo un pallone vinto il giro di camera del finale aspettava la fine del volo del pallone.

**Correzione** (`src/12`, blocco O9, `_v38`). Se l'intervento difensivo e' riuscito e il pallone, ancora in volo, e' piu' di 2 u dietro l'eroe, il giro parte subito e la camera arretra e ruota piu' svelta. Rosso `__CPM_NO_G3800`. Il testimone `__CPM_NDC3421` porta anche «pallone nello schermo» (ottavo valore).

**Misura.** Fra 0,4 e 3,4 s dalla scelta, pallone fuori dallo schermo da 1,49-1,58 a 0,89-1,25 s; eroe sempre nello schermo. Fotogrammi guardati con la camera della partita, prima e dopo. Al banco (gi155, gi31, gi138, gi133, gi189) l'effetto e' piccolo: da -0,13 a +0,07 s.

**Trovato dai controlli e corretto prima di consegnare.** Nella prima stesura, in «Anticipi la giocata avversaria» (gi155), la camera partiva quando il pallone era fra 3 e 4 u e poi cercava il viso dell'eroe invece del pallone.

**Resta.** Per circa 1 s, mentre la camera gira, il pallone non e' ancora sullo schermo.

**Guardiano.** `npm run recupero-pallone-3800` (~1 min). Soglia verde 1,3 s, fissata dopo sei film.

**Guardiani adeguati, soglie invariate.** `recupero-pallone-3640`: il terzo braccio (3735) spegne anche il 3800, che da solo riportava il pallone nel quadro. `contrasto-1978`: giudica il primo piano del contrasto, che ora finisce prima; spegne il 3800 nei due bracci.

**Verdi.** recupero-pallone-3800, anticipo-riparte-3293, giro-eroe-3401, recupero-dietro-3158, finale-gira-2972, contrasto-davanti-3722, recupero-pallone-3640, vinto-corre-3348, anticipo-incrocio-3765, vinto-libero-3724, un-nero-3642, intervento-1800, spazzato-riparte-3400, ladro-continua-3673, vinto-quadro-3421, contrasto-camera-1280 (verde), mappa-unica, test:logic.

**Rosso gia' prima.** contrasto-1978 (gi133, il braccio rosso non separa: identico sulla versione precedente).

**Non girati.** Gate completo, partita-vera, career-critical.
