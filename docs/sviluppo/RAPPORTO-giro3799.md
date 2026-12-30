# Giro 3799 (PO-4026) — Cross dalla fascia: il terzino corre di fianco all'eroe, non dentro

**Richiesta** (Antonio, 27/12): «gli highlights secondo me sono ancora migliorabili»; «la preparazione dei gesti in generale».

**Difetto.** «Cross sul primo palo» (partite vere, semi 622 hl 3 e 604 hl 5): mentre l'eroe conduce lungo la fascia il difensore gli finisce addosso, due corpi a 1,2-1,3 u per 0,3-0,5 s prima del cross.

**Causa.** Nel cross dalla fascia senza finta il tratto prima del cross e' un «uno contro uno»: la regola del duello (giro 226) vuole il difensore 2,3 u davanti all'eroe e quasi sulla sua linea. Senza una finta che lo sposti, l'eroe gli corre addosso.

**Correzione** (`src/12`, `_s99` + regola nell'esecutore del copione). In quei cross niente duello: il difensore vicino resta 2,2 u dalla parte della porta e corre nella stessa direzione dell'eroe. Esclusi il cross murato e le scene con la finta (giro 3798). Rosso `__CPM_NO_G3799`.

**Misura.** Distanza minima dall'avversario piu' vicino fra 0,5 e 2 s: 622 da 1,20 a 2,43 u; 604 da 1,30 a 3,22 u. Fotogrammi guardati con la camera della partita, prima e dopo.

**Resta.** Il difensore, partendo da fermo, resta 3-4 u indietro nel finale della corsa.

**Guardiano.** `npm run cross-accompagna-3799` (~2 min, due pagine alla volta).

**Guardiano adeguato.** `un-nero-3642`: le sue scene erano proprio questi cross, che non hanno piu' il duello; ora spegne il 3799 nei due bracci per continuare a provare la sua regola. Soglie invariate.

**Verdi.** cross-accompagna-3799, saltato-indietro-3798, cross-libero-3768, cross-corsa-3203, cross-vicino-1808, porta-cross-2744, cross-finale-1802, cross-camera-1261, cross-murato-1287, finta-passi-3485, un-nero-3642, dribbling-perso-3251, doppio-gesto-148, doppio-piede-3349, sterzata-pallone-3633, scatti-2212, sfondo-1945, mappa-unica, test:logic. Verdi al secondo giro, da soli (nel primo il braccio rosso non separava): compagno-cross-3582, saltato-1288.

**Non girati.** Gate completo, partita-vera, career-critical, fasce-364, dribbling-226, cross-area-1281.
