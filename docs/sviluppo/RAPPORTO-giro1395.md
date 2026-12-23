# Giro 1395 · PO-1622 — gli eventi casuali della settimana escono solo col loro fatto vero

**Richiesta (coordinatore 22/12):** «testi contro fatti» sulle notizie della settimana.

## Difetto (dal codice, verificato sul mazzo vero in pagina)
Dei ~55 eventi casuali (`WEEKLY_RANDOM_EVENTS`, src/03, estratti dall'avanzamento della settimana col filtro
`!e.cond || e.cond(p)`) cinque affermavano un fatto senza condizione:
- «📱 Un tuo gol va virale sui social» anche a stagione senza gol (il gemello in `WEEKLY_EVENTS` la condizione l'aveva dal 7.161);
- «💬 Il capitano elogia il tuo impegno» all'eroe capitano;
- «📊 Il club pubblica le statistiche stagionali: sei in testa per diverse categorie» con qualunque rendimento;
- «🤝 Il tuo agente chiama: interesse concreto» senza procuratore;
- «🤫 Il ds ti confida: il club ti considera intoccabile» con l'eroe in lista trasferimenti.

## Correzione
Ognuno ha la condizione del suo fatto: gol in stagione · non capitano · media voto di stagione ≥7 con almeno 6 presenze ·
procuratore ingaggiato · non in lista trasferimenti. Nessun testo nuovo. Rosso `__CPM_NO_G1395`.

## Guardiano
`npm run voci-1395` (carriera vera; per ciascun evento: col fatto falso fuori dal mazzo, col fatto vero dentro; rosso: col
fatto falso tornano tutti e cinque). Verdi anche eta-352, piccoli-85, test:logic (81), save-compat.
Non girati gate e partita-vera (motore non toccato).

## Guardato senza correzione
Gli altri eventi casuali e quelli di `WEEKLY_EVENTS` senza condizione raccontano allenamenti, salute, ambiente e media:
nessun fatto di carriera che il gioco smentisca. «📈 Record storico del club in vista» resta vago (non nomina un record).
