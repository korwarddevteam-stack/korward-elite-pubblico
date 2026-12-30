# Giro 3876 · PO-4103 — Raddoppio riuscito: si vede il compagno che porta via il pallone

- **Richiesta** (Antonio, 26/12): «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».
- **Difetto**: partita vera, seme 650 azione 2 («Raddoppio coordinato»), riuscita. Il compagno prende il pallone, ma la camera va davanti all'eroe che corre senza pallone: pallone fuori dallo schermo 1,3-1,9 s su 3.
- **Causa**: a fine contrasto la camera segue il pallone solo se è a più di 4 u dall'eroe. Qui il compagno lo ha a 2-4 u.
- **Correzione**: `src/12`, blocco O9: se il pallone l'ha preso un compagno (`_post31.win` diverso dall'eroe) la camera va verso di lui anche sotto le 4 u. Solo camera: esito, motore e durata non cambiano. Rosso `__CPM_NO_G3876`.
- **Misura** (secondi col pallone fuori dallo schermo, fra 0,4 e 3,4 dalla scelta, 7 coppie di film a partenza fissa): 0,46 contro 1,25-1,29 (a partenza libera 0,49-0,53 contro 1,25-1,91). L'eroe resta sempre nello schermo.
- **Guardiano**: `raddoppio-quadro-3876` (verde ≤ 0,8, rosso ≥ 1,1). La sonda fissa la partenza del compagno: a partenza libera, secondo il carico della macchina, il pallone resta all'eroe e la scena è un'altra.
- **Verdi**: raddoppio-compagno-3769, recupero-pallone-3800, recupero-pallone-3640, contrasto-davanti-3722, giro-eroe-3401, finale-gira-2972, guardia-contrasto-3297, anticipo-riparte-3293, spazzato-riparte-3400, vincitore-2112, padrone-visibile-3487, vinto-quadro-3421, mappa-unica, test:logic.
- **Rossi già prima**: viso-finale-2636 (braccio rosso che non separa; stessi numeri con la versione precedente).
- **Non girati**: gate completo, partita-vera, career-critical, contrasto-1978, contrasto-camera-1280.
