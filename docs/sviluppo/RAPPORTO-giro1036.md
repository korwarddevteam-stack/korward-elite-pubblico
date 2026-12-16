# Giro 1036 (PO-1232) · «Il mentore giovane e panchinaro??»

**Richiesta di Antonio (16/12):** in Club > Lo spogliatoio il Mentore era Octávio Assunção, U21 e in panchina. Un mentore deve essere un veterano, possibilmente titolare.

## Causa (letta nel codice, `src/08` `generateTeammates`)
I tre ruoli dello spogliatoio venivano agganciati ai nomi del pool della rosa mescolato (`seededShuffle`): lo slot i-esimo del sorteggio prendeva il ruolo, senza guardare se il giocatore fosse titolare, anziano o U21. Lo stesso valeva per `syncTeammateNames`, che a ogni stagione riallineava i nomi per posizione.

## Correzione
`assegnaRuoli1036` (src/08): i ruoli si scelgono dalla rosa.
- **Mentore**: titolare (slot 1-10, no portiere) con più anni nel club (`anniClub871`).
- **Capitano / Ex capitano**: un altro titolare anziano.
- **Rivale interno**: panchina (slot 11-20), mai U21 né portiere.
- **Amico**: chi resta (U21 compresi).
`generateTeammates` e `syncTeammateNames` usano la stessa regola; legame e traguardi restano. Le carriere già salvate si correggono da sole al primo riallineamento dei nomi (stesso punto che già girava a ogni stagione): nessun bump di SAVE.

**Limite dichiarato (non posso confermarlo di più):** la rosa non porta l'età del singolo giocatore; «più anziano dell'eroe» è approssimato dagli anni nello slot del club, non da un'età vera.

## Misura (guardiano `npm run mentore-1036`, verde + rosso `__CPM_NO_G1036`)
60 club × 8 stagioni = 1440 compagni, funzioni vere nel gioco:
| | prima (rosso) | dopo (verde) |
|---|---|---|
| Mentore non titolare | 176 | 0 |
| Mentore non il più anziano dei titolari | 323 | 0 |
| Capitano non titolare | 112 | 0 |
| Rivale non in panchina / U21 / portiere | 264 | 0 |
| Doppioni | 0 | 0 |
Salvataggio vecchio con Mentore = slot U21: dopo il riallineamento il Mentore è un titolare (slot 7), legame 60 invariato.

## Foto prima/dopo
Non allegata: la schermata Club mostra le figurine con nomi e volti dei giocatori; il confronto sta nei numeri sopra. Da verificare a occhio sul gioco online dopo il rilascio.

## Cosa non ho girato
Catena completa e mappa: le gira il treno. Girati: guardiano nuovo (verde+rosso), ricomposizione + check-src.
