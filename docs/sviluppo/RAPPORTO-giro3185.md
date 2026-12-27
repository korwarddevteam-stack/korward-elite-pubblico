# Giro 3185 / PO-3412 — corsa palla al piede

«gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali» · «la preparazione dei gesti in generale» (Antonio, 27/12, riportate dal coordinatore).

**Difetto** (24 azioni di cinque partite vere guardate da due lati, primo della lista): mentre l'eroe corre o fa la finta il pallone sta a quota 0,42 (staccato da terra), incollato al corpo o sotto/dietro di lui, senza un tocco.

**Correzione** (src/12, esecutore della costruzione): pallone a terra (0,22), davanti al corpo, con un tocco ogni passo: parte quando un piede è avanti, si allontana fino a circa 0,55 u e viene ripreso. Vale per conduzione e finta dell'eroe; dopo il dribbling riuscito la rincorsa del pallone segue la velocità dell'eroe. Non cambia durata, esito, camera. Rosso `__CPM_NO_G3185`.

**Misura** (gi16 · gi20 · gi30, eroe in corsa): quota 0,42 → 0,22; pallone davanti al corpo 45% · 2% · 0% dei fotogrammi → 100%; escursione dei tocchi 0,54 · 0,55 · 0,36 u. Partita vera seme 423 (hl 1 e 3): pallone a terra, 0,72-1,27 u davanti.

**Guardiano** `npm run tocchi-corsa-3185` (~60 s, verde e rosso insieme).

**Prove verdi**: buildup-sync, carry-run-ball, colla-103, conduzione-2748, tunnel-585, sombrero-586, mappa-unica; fasce-364 solo braccio verde (oltre 9 minuti in due bracci).

**Rossi non di questo giro**: dribbling-226 su gi18 k1 riuscito (un salto di camera: uguale con `__CPM_NO_G3185`), il resto delle azioni viste nel tempo a disposizione è verde ma il giro completo non è finito. recupero-1494 e conduzione-1498 «non giudicato» in entrambi i bracci: a quel seme la scena non esce più.

**Non girati**: gate completo, partita-vera.
