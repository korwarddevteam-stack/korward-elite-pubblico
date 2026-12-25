# Giro 2327 (PO-2554): le braccia del tuffo si aprono lungo tutto il volo

Richiesta: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

Misura in tre partite vere (film-1700 semi 41, 42, 44, 33 ms a fotogramma, ossa lette nel disegno): le braccia del portiere giravano di 60, 51 e 52 gradi in un solo fotogramma a meta' volo.
Causa: nella clip `gk-dive` le braccia salgono quasi tutte fra 0,55 e 0,85 s, e nei voli brevi la clip suona a 2,3-4,5 volte la sua velocita'.
Rimedio (rosso `__CPM_NO_G2327`), src/12:
- `_ritmo2327`: al caricamento cambia il ritmo delle chiavi fra 0 e 1,12 s, stesse pose, stesso inizio e fine;
- `_racc2323`: durante il tuffo al piu' 780 gradi al secondo per articolazione.
Dopo: 44, 34 e 39 gradi. Fotogrammi del seme 41 guardati nei due bracci: corpo e distesa uguali.

Guardiano `npm run ritmo-2327` (MAPPA, riga di src/12).
`parata-1755` rifatto: verde (4,85 contro 5,08 fotogrammi al secondo); la misura di velocita' dipende dal carico del banco.
