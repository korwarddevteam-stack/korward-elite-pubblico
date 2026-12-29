# Giro 3649 (PO-3876) · Quando l'eroe rientra dalla fascia il compagno davanti si scosta fino in fondo

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 579 hl 2 («Rientra e tira»): per circa mezzo secondo un compagno correva dentro il corpo dell'eroe (0,2 u fra i corpi disegnati).

**Causa.** Il compagno cominciava a cedere la strada (regola 3402), ma arrivato vicino al pallone, che l'eroe spinge circa un metro avanti, la regola lo prendeva per chi riceve lo scambio e si spegneva. In piu' il lato era scelto quando l'eroe non aveva ancora svoltato.

**Correzione** (`src/12`, blocco 3255, rosso `__CPM_NO_G3649`). Chi ha cominciato a scostarsi finisce di farlo finche' il pallone e' al piede dell'eroe; se l'eroe svolta e il compagno, ancora davanti, si trova gia' dall'altra parte, si scosta da li' (una volta sola).

**Misura.** Distanza minima fra 0,9 e 2,0 s: 2,45 u (prima 0,2). Riguardata anche con la camera del gioco.

**Guardiano.** `compagno-rientro-3649`, verde + rosso.

**Verdi.** compagno-testa-3648, compagno-largo-3379, compagno-tiro-3647, compagno-cede-3402, sterzata-pallone-3633, uno-due-1566, passaggio-piedi-3253, compagno-cross-3582, spazio-passaggio-3261, tocchi-corsa-3200, finta-passi-3485, fascia-dietro-3157, cross-incontro-3581, finta-pallone-3486, dribbling-perso-3251, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical, fasce-364, dribbling-226 (lunghi).
