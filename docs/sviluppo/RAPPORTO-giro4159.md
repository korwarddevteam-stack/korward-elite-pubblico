# Giri 4159 e 4160 (PO-4386, PO-4387) — Nazionale: punteggi e conferenza

Antonio, 02/01 ore 2:00, con due foto: «Cavolate in conferenza e risultati sballati, con il Portogallo abbiamo perso».

## Causa
- **Punteggi 0-0 (4159).** La scheda Nazionale leggeva `m.hs`/`m.as`; le gare della coppa si salvano con `homeScore`/`awayScore` (`natCupNext700`). Il dato era giusto, la lettura no. Vale per le gare giocate e simulate (stessa strada, `onMatchEnd`). Girone di Europeo e Mondiale, storico e tabellone leggono i campi giusti.
- **«13 vittorie di fila» (4160).** `storia4078` contava le gare del club (`matchHistory`) e ci metteva in coda quella della Nazionale.

## Cosa cambia
- Coppa delle Nazioni: punteggi veri, anche sui salvataggi vecchi; se manca si cerca in `natHistory`, se no non si mostra.
- Stessa scheda: «Trofeo con 7+ punti» (regola che non esiste piu') diventa «In finale con 4+ punti»; in finale «Finale» e non «Partita 4/3». Nella scheda Coppe il conto delle gare del girone diceva sempre 0.
- Dopo una gara della Nazionale le serie si contano sulla sua storia (stagione in corso). Tacciono le domande su stagione, mercato e posto nel club, e «Adesso torni al club» nei tornei (esce solo dopo una gara della sosta).

## Cosa non cambia
Motore, risultati, classifica, domande dopo le gare del club, salvataggio.

## Limite
Le gare della Nazionale a cui non sei convocato non stanno in `natHistory`: una serie puo' non vederle.

## Prove
Guardiano `nazionale-risultati-4159` (verde e rosso `__CPM_NO_G4159`/`__CPM_NO_G4160`).

Verdi sul banco: `nazionale-risultati-4159`, `mappa-unica`, `check-src`, `test:logic`, `typing-shortcuts`, `interviste-183`, `interviste-211`, `interviste-4078`, `domande-2850`, `ripetizioni-2821`, `nazionale-1291`, `design-system`, `save-compat` (15 su 15) e i 13 passi di `career-critical` (lanciati uno per uno).
Non girati: gate completo (`validate-situations`), `partita-vera`, `replay`, `test:vision`: il motore non e' toccato, li giudica il treno.
`intervista-231`: verde (quattro partite intere, circa 18 minuti: club e Nazionale, e i due rossi si vedono).
