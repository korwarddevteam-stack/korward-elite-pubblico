# Giro 3722 · PO-3949 — contrasto vinto: l'eroe riparte davanti al battuto

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», gesti piu' naturali negli highlights.

**Difetto** (partita vera, seme 598 hl 3, «Contrasto pulito senza fallo», riuscito): il pallone esce dalla parte opposta alla camera. L'eroe lo segue girando dietro l'avversario battuto, che e' in piedi e lo copre, poi torna indietro e scappa dall'altra parte.

**Causa.** Il lato di uscita del pallone (regola 3202) e quello della corsa sono scelti prima che la camera del contrasto esista: possono essere opposti fra loro e finire dietro al battuto.

**Correzione** (`src/12-three-match-view.jsx`, blocco 3202, rosso `__CPM_NO_G3722`). Appena la camera e' posata, una volta sola, il pallone passa sul lato della camera (solo se quel punto ha 2,5 u libere da altri avversari ed e' dentro il campo) e la corsa dell'eroe segue lo stesso lato. Esito e probabilita' non cambiano.

**Misura.** Fotogrammi della camera del contrasto con l'eroe coperto: 31 % -> 0 %. Giro di lato dalla parte nascosta: 2,25 -> 0,55 u. Guardato con la camera vera: eroe e pallone si vedono per tutta l'azione.

**Resta**: un altro avversario che arriva di fronte passa a 0,65 u dall'eroe (~2 s) e lo copre per uno o due fotogrammi della ripresa di controllo.

**Guardiano**: `contrasto-davanti-3722` (verde + rosso, ~1 min).

**Verdi**: contrasto-davanti-3722, contrasto-terra-3202, vinto-corre-3348, lato-libero-2746, limite-porta-3541, piede-pallone-3289, recupero-pallone-3640, scivolata-riparte-3265, finale-gira-2972, spazzato-riparte-3400, viso-finale-2636, vicino-riparte-3632, anticipo-riparte-3293, recupero-lontano-2541, compagno-prende-3645, vinto-quadro-3421, duello-quadro-3119, battuto-largo-3540, difesa-343, mappa-unica, test:logic. contrasto-camera-1280: rosso una volta in parallelo (gi138 67 %), poi verde tre volte su tre da solo.

**Rossi**: contrasto-1978 gi155 (eroe coperto 0,27: stesso valore sulla versione precedente, rifatto oggi). perde-palla-1594, conduzione-1498, recupero-viso-2783 (braccio rosso che non separa, verde a posto dove giudicato) e recupero-1494 (non giudicato): gia' annotati rossi nei giri precedenti, non rifatti oggi sulla versione precedente.

**Non girati**: intercetto-291, gate completo, partita-vera, career-critical (li gira il treno).
