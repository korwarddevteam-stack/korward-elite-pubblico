# Giro 3913 · PO-4140 — Il compagno riparte col pallone vinto, l'eroe corre con lui

- **Richiesta** (Antonio, 27/12): «gli highlights secondo me sono ancora migliorabili»; (26/12) «cura le scene 3d».
- **Difetto**: partita vera, seme 657 azione 1 («Chiusura immediata» riuscita). Il pallone va a un compagno che lo porta avanti; l'eroe parte, rallenta e a 3,3 s è fermo a guardare fino alla fine.
- **Causa**: la corsa d'appoggio (giro 3265) è una distanza fissa con frenata graduale, senza sapere se il compagno corre ancora.
- **Correzione** (`src/12`): da quando la corsa scenderebbe sotto 3,5 u/s l'eroe conserva il vantaggio che ha sul compagno col pallone (massimo 4,5 u/s, 22 u di strada). Esito, motore e durata non cambiano. Rosso `__CPM_NO_G3913`.
- **Misura**: tempo fermo a guardare 0 s contro 0,59 s nella finestra misurata.
- **Guardiano**: `accompagna-ripartenza-3913` (verde + rosso).
- **Verdi**: anticipo-riparte-3293, spazzato-riparte-3400, vicino-riparte-3632, compagno-prende-3645, scivolata-riparte-3265, raddoppio-quadro-3876, contrasto-davanti-3722, guardia-contrasto-3297, finale-gira-2972, continua-corsa-3831, giro-eroe-3401, recupero-pallone-3640, mappa-unica, test:logic.
- **Instabile**: recupero-pallone-3800 (rosso due volte su cinque lanciandolo insieme ad altri, verde da solo; con la versione di prima quattro verdi su quattro; un film con questo giro spento ha dato comunque pallone fuori per 1,26 s).
- **Rossi già prima**: padrone-visibile-3487 (braccio rosso).
- **Non girati**: gate completo, partita-vera, career-critical.
