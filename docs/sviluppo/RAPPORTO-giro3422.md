# Giro 3422 · PO-3649 — «Chiusura immediata» persa: l'avversario riparte subito

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili… possono diventare ancora più naturali» e «la preparazione dei gesti in generale».

**Difetto.** Partite vere, semi 491 e 492, momento 2: l'eroe allunga la gamba e manca il pallone, poi lui e l'avversario restano in piedi l'uno davanti all'altro per mezzo secondo, col pallone fermo, prima che l'avversario se ne vada.

**Causa misurata.** L'attesa del giro 605 tiene fermo il pallone finché il piede non lo tocca. Qui il piede non ci arriva mai (minimo 0,59-0,67, soglie 0,32 e 0,5), quindi si aspettava la fine della clip: partenza a 1,05 s, mentre il gesto si scioglie a 0,55 s.

**Correzione** (`src/12-three-match-view.jsx`, blocco del giro 605). Se l'intervento è fallito, la gamba è distesa (42 % della clip) e il pallone è ancora oltre 0,5, l'attesa finisce lì. Interventi riusciti e tocchi veri: invariati. Rosso `__CPM_NO_G3422`.

**Misura dopo.** Attesa in più: 0,66 s → 0,30 s in entrambe le partite. Nei fotogrammi l'avversario parte mentre l'eroe è ancora allungato.

**Guardiano.** `npm run perso-subito-3422` (~100 s, due bracci).

**Controlli riparati.** `piede-pallone-3289`: il 3422 libera il pallone anche nel suo braccio rosso, ora è spento in tutti e due. `duello-quadro-3119` (rosso già da prima): giocava cinque scene di fila sulla stessa pagina (gi135 a 0,44 dal centro, da sola 0,18) e misurava i duelli dentro il finale «dietro l'eroe», che dal giro 3156 parte prima; ora una pagina per scena e finestra prima del finale (limite duelli 6,7 nel verde, 7 nel rosso; prima 6 e 6,4 su un'altra finestra). gi148 è giudicata solo nel verde.

**Verdi.** perso-subito-3422, allungo-605 (verde 9/10; rosso del giro precedente), battuto-parte-3347, difesa-persa-1975, saltato-prato-2491, piede-pallone-3289, duello-quadro-3119, test:logic, mappa-unica.

**Rossi anche col 3422 spento.** saltato-fuga-2640 (il braccio rosso non separa), saltato-subito-2722 (non giudicato).

**Non girati.** Gate completo, partita-vera.
