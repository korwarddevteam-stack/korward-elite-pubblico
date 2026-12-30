# Giro 3947 · PO-4174 · Il fallo tattico riuscito si vede come gli altri falli

**Richiesta** (Antonio, 27/12, citato dal coordinatore): «gli highlights secondo me sono ancora migliorabili». Difetto trovato da una prova gia' rossa (arbitro-2112, situazione 131).

**Difetto.** «Fallo intelligente in zona» riuscito: duello piccolo e lontano, l'eroe copriva chi era a terra, l'arbitro restava fuori dal quadro.

**Causa.** Il fallo riuscito era escluso sia dalla camera del contrasto sia dal finale; quello da intervento fallito no.

**Correzione** (`src/12-three-match-view.jsx`, `_tt47`, `_arb75`; spenta da `__CPM_NO_G3947`): stessa camera e stesso arbitro del fallo da intervento fallito. Nessuna ripresa nuova, la scena non dura di piu'.

**Misura** (banco, situazione 131). Camera-eroe 11,7 u prima, 7,6 dopo; chi e' a terra coperto dall'eroe 2,48 s prima, 0 dopo; arbitro nel quadro 0 s prima, 1,02 dopo.

**Guardiano.** `tattico-vicino-3947` (verde + rosso).

**Verdi.** arbitro-2112 (prima rosso), arbitro-lato-3917, cartellino, fallo-tattico-2112, fallo-1022, difesa-persa-1975, intervento-1800, contrasto-1978, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical.
