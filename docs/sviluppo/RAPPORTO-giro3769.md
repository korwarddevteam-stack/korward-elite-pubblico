# Giro 3769 · PO-3996 — Il raddoppio si fa in due

**Richiesta.** Gesti più naturali e preparazione dei gesti (Antonio, 27/12).

**Difetto.** «Raddoppio coordinato col compagno»: nella scena non c'era nessun compagno, l'eroe difendeva da solo. In più, a pallone perso, chi scappava a volte correva in cerchio e l'eroe restava fermo a guardarlo.

**Causa.** Il compagno più vicino stava a 17 u (seme 602 hl 2) e a 24 u (616 hl 2) dal pallone; nel 618 hl 2 era a 4 u e se ne andava. La corsa in cerchio (618 hl 2, due volte su tre): la regola 1806 spingeva di lato chi passava davanti alla camera, la camera girava con lui e lo spingeva ancora.

**Correzione.** `src/15` dice al 3D quando fra le scelte difensive c'è il raddoppio; `src/12` apre la scena col compagno più vicino a 5 u circa dal portatore, dal lato della linea laterale. Se la scelta è il raddoppio, stringe sul portatore insieme all'intervento dell'eroe e, se il pallone passa, lo insegue di fianco. Chi scappa si scosta dalla camera una volta sola (1,8 u in tutto). Esito, durata e probabilità non cambiano. Rosso `__CPM_NO_G3769`.

**Misura.** Distanza fra pallone e compagno più vicino durante l'intervento: 616 hl 2 da 25,8 a 3,3 u, 618 hl 2 2,9 u. Strada di chi scappa nel 618 hl 2: 15 u in 2 s in tutte le prove col corretto. Guardato prima/dopo con la camera vera nei tre semi.

**Guardiano.** `npm run raddoppio-compagno-3769` (~1 min).

**Verdi.** compagno-largo-3766, compagno-duello-3723, rincorsa-corpo-3539, battuto-parte-3347, perso-subito-3422, vinto-libero-3724, anticipo-incrocio-3765, compagno-prende-3645, difesa-343, rincorsa-lunga-3580, contrasto-davanti-3722, scivolata-slancio-3725, duello-quadro-3119, contrasto-camera-1280, mappa-unica, test:logic.

**Rossi già prima, uguali senza la correzione.** padrone-visibile-3487 e festa-libera-1806: in tutti e due solo il braccio rosso, che non separa più.

**Resta.** Il compagno, a pallone perso, insegue da 5-6 u: parte da fermo.

**Non girati.** Gate completo, partita-vera, career-critical.
