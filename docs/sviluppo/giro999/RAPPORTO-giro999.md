# Giro 999 (PO-1195) — registro delle giornate giocate uguale in memoria e dopo il caricamento

Base: main 4e3fc74 (7.999.349). Nessun bump di GAME_VERSION (lo fa il treno), nessun bump di SAVE.

## Difetto (dal giro 995)
career-matrix, 6 seed su 6: a stagione 4 settimana 1 lo snapshot cambia dopo salva+ricarica. Campo `playedMd`:
in memoria `{s:3, md:[…]}`, dopo il caricamento `{s:4, md:[]}`.

## Causa
L'effetto vivo che specchia il registro (src/18-career-app.jsx, giro 155 D17) esce subito quando nella stagione
corrente non c'è ancora nessuna giornata giocata (`if(!mine.length)return;`). Al cambio di stagione è proprio
così, quindi il registro della stagione vecchia restava in memoria. Il caricamento (src/17, seed 7.312) invece
lo riscrive per la stagione corrente.

## Valore giusto
Quello del caricamento, `{s:<stagione corrente>, md:[]}`: tutti i lettori confrontano già `s` con la stagione
corrente, quindi un registro di un'altra stagione vale «vuoto». Nessun comportamento di gioco cambia, cambia
solo che memoria e salvataggio coincidono.

## Correzione
Nello stesso effetto: se non ci sono giornate da registrare e il registro manca o è di un'altra stagione, si
scrive `{s:<stagione>, md:[]}`. Rosso `window.__CPM_NO_G999`. I salvataggi esistenti non cambiano: la
migration del caricamento è intatta e già produceva questo valore.

## Misure
- Guardiano nuovo `npm run playedmd-stagione-999` (salvataggio sintetico a fine stagione 3 → startNewSeason →
  ricarica), entrato in `career-critical` accanto a `playedmd-registry`:
  - verde: memoria `{s:4,md:[]}` = ricaricato `{s:4,md:[]}` → PASS
  - rosso (`CPM_ROSSO=1`): memoria `{s:3,md:[1,2,3]}` ≠ ricaricato `{s:4,md:[]}` → il rosso vede il difetto
- `save-compat`: 15 pass · 0 fail
- `career-critical`: verde (EXIT 0), compreso il guardiano nuovo
- career-matrix seed 30-35, 3 stagioni: 6 controlli salva/ricarica a S4 W1 tutti uguali (prima 6 `save-restore`
  su 6), 0 fallimenti, 264 s. Restano le 24 `offer-unreadable` (PO a parte, non toccate). File:
  `career-matrix-6seed.json`.

## Non girati
Gate 14/14 e partita-vera: la modifica non tocca motore né partita (solo l'effetto di carriera).
