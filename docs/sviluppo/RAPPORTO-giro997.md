# Rapporto giro 997 · PO-1119 «la foto di squadra del ritiro mostra un compagno infortunato»

Ramo `claude/project-thread-cvu4zq`, da main 7.999.348. Nessun tocco a GAME_VERSION, docs/governo, tag.

## Causa
`_nomi489` (src/18, foto di squadra del ritiro) prendeva i primi 12 nomi di `generateTeamRoster`, senza passare dalla lista dei disponibili del giro 918.

## Cosa cambia
- **src/07** `disponibili919(rosa,p)` = `disponibili918` (stesso stato `statoRosa911`, un'unica regola); esposto come `__CPM_DISP918.foto`. Rosso `__CPM_NO_G919`.
- **src/18** `_nomi489` filtra la rosa con `disponibili919` prima di prendere i compagni.

## Misure (412x915, GLB acceso)
| misura | valore |
|---|---|
| 60 club con 3 infortunati a mano: infortunati nella lista della foto | 0 (rosso: 60/60 club) |
| ritiro vero, Simone Rossi e Toni Romano infortunati | non in posa (rosso: in posa); corpi in foto sempre 12 |
| scene-918 (rigori e serata) | verde + rosso atteso |

Foto prima/dopo: `giri/giro997/foto-squadra-prima-dopo.jpg` (a sinistra col rosso, a destra la correzione: cambiano i volti dei due compagni sostituiti).

## Guardiano
`npm run scene-919` (verde + rosso `CPM_PROVA_ROSSO=1`, ~2 min), riga aggiunta in `ci-runner.mjs` per `src/18-`.

## Non girato
gate 14/14, partita-vera, ritiro-489 completo, save-compat: al trenino.
