# Giro 3831 (PO-4058) — Vinto il pallone, l'eroe continua a correre

**Richiesta** (Antonio, 27/12): «gli highlights secondo me sono ancora migliorabili».

**Difetto.** Partita vera, seme 632 hl 1 «Raddoppio coordinato col compagno» riuscito: l'eroe porta via il pallone di corsa a 9 u/s, poi si pianta da solo in mezzo al campo col pallone al piede e resta fermo finche' la scena si chiude. Uguale nel seme 598 hl 3, al limite dell'area.

**Causa.** Una regola del pezzo 12 ferma chi vince il pallone dopo 12 u (15 lungo il limite dell'area).

**Correzione** (`src/12`, `_e3831`). Per l'eroe il limite sale a 24 u: la scena finisce prima. Restano i limiti dell'area e della linea laterale. Se ci arriva, si ferma in 1,4 u invece di 0,3. Rosso `__CPM_NO_G3831`. Gli avversari non cambiano.

**Misura.** Velocita' dell'eroe nell'ultimo mezzo secondo: da 0,6 a 9,2 u/s (seme 632) e da 0,9 a 9,2 (seme 598). Durata della scena uguale. Fotogrammi guardati uno per uno.

**Guardiano.** `npm run continua-corsa-3831` (~90 s).

**Guardiano adeguato, soglie allargate per scelta.** `vincitore-2112`, parte dell'eroe: corsa fino a 28 u (era 16) e pallone fino a x 78 (era 72), perche' l'eroe ora corre di proposito 24 u. Il pallone resta fuori dall'area e il braccio rosso separa ancora.

**Verdi.** continua-corsa-3831, limite-porta-3541, vincitore-2112, vinto-libero-3724, raddoppio-compagno-3769, lato-1692, contrasto-davanti-3722, anticipo-incrocio-3765, anticipo-riparte-3293, spazzato-riparte-3400, battuto-largo-3540, vinto-corre-3348, vinto-quadro-3421, recupero-pallone-3800, finale-gira-2972, mappa-unica, test:logic.

**Rossi gia' prima.** recupero-1494 (non giudicato), conduzione-1498 (braccio rosso).

**Non girati.** Gate completo, partita-vera, career-critical.
