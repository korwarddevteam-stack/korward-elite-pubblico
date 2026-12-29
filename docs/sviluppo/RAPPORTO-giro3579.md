# Giro 3579 · PO-3806 — Finta persa: chi toglie il pallone lo segue subito

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili…», «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 527 hl 3, «Finta e cambio di passo» persa): il difensore tocca il pallone a 0,5 s, poi resta piantato; il pallone, spinto a due passi, sta fermo da solo sull'erba e viene raccolto a 1,55 s, con l'eroe piu' vicino di lui.

**Causa** (src/12): la corsa sul pallone parte solo quando il gesto del contrasto e' finito (0,85 s, o piu' quando il pallone e' ancora in viaggio).

**Correzione**: solo sul contrasto in piedi, 0,2 s dopo il tocco il gesto si chiude e il difensore segue il pallone. Il pallone al piede di chi scappa fa al massimo 8,5 u/s: corsa, giro del corpo e recupero dello scarto si sommavano fino a 10,4. La scivolata resta com'era: chi e' a terra deve rialzarsi. Rosso `__CPM_NO_G3579`.

**Misura dopo**: pallone lontano oltre 1 u da tutti per 0,17-0,23 s contro 0,36-0,66 (banco gi30, gi120, gi174); in partita vera raccolto a 1,1 s invece di 1,55. Durata dell'azione e probabilita' di riuscita invariate.

**Guardiano**: `npm run ladro-pronto-3579` (tre finte perse al banco, verde e rosso, ~75 s).

**Prove adeguate**: `finta-reagisce-3420` gira col 3579 spento nei due bracci e `ladro-scappa-3483` lo spegne nel braccio rosso: misurano a tempo fisso una corsa che ora comincia circa 0,36 s prima.

**Verdi**: ladro-pronto-3579, dribbling-perso-3251 (due volte), ladro-scappa-3483, finta-reagisce-3420, finta-passi-3485, finta-resta-3298, test:logic, mappa-unica.

**Parziale**: piede-598, solo la scena del dribbling perso (gi30, braccio verde): piede a 0,12 u dal pallone; la prova intera (oltre 9 minuti) non e' conclusa.

**Non girati**: gate completo, partita-vera, career-critical, dribbling-226.
