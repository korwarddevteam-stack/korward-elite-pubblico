# Giro 3802 (PO-4029) — La scivolata si vede dall'inizio

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale»; «gli highlights secondo me sono ancora migliorabili».

**Difetto.** Scivolata riuscita (partita vera, seme 628 hl 1 «Scivolata netta»; uguale al banco su gi31 e gi168): alla prima immagine l'eroe e' gia' a terra col piede sul pallone. La partenza non si vede mai.

**Causa.** Alla scelta uno stacco nero di circa 0,25 s porta la camera di fianco al contrasto; il gesto partiva subito, sotto il nero.

**Correzione** (`src/12`, `_hold3802`). In scivolata il gesto aspetta che il nero si alzi (al massimo 0,4 s) e passa dall'attesa che c'era gia' per il pallone lontano: intanto l'eroe continua ad accorciare. Rosso `__CPM_NO_G3802`. Gli interventi in piedi non cambiano.

**Misura.** Quota del bacino alla prima immagine visibile, sulla massima della scena: da 0,36-0,38 a 0,66-0,69. Durata della scena uguale (113 fotogrammi filmati in tutti e due i casi). Fotogrammi guardati uno per uno: in piedi, si piega, si butta, tocca il pallone.

**Costo dichiarato.** Tutto cio' che segue il gesto arriva circa 0,2-0,3 s dopo (il compagno prende il pallone a 2,05 s invece di 1,72 nel seme 563 hl 2).

**Guardiano.** `npm run scivolata-parte-3802` (~1 min).

**Guardiano adeguato, soglia invariata.** `compagno-prende-3645` misura il tempo del compagno dalla scelta: spegne il 3802 nei due bracci.

**Verdi.** scivolata-parte-3802, vicino-riparte-3632, scivolata-slancio-3725, compagno-prende-3645, scivolata-riparte-3265, scivolata-2684, scivolata-finita-1595, scivolata-1996, scivolata-1497, contrasto-terra-3202, interventi-650, intervento-1800, contatto-842, contrasto-davanti-3722, gesti-difesa-2321, anticipo-incrocio-3765, lunge-845, finale-gira-2972, recupero-dietro-3158, contrasto-camera-1280, difesa-343, mappa-unica, test:logic.

**Non girati o senza esito.** Gate completo, partita-vera, career-critical; scivolate-381 non ha finito nel tempo che avevo dato.
