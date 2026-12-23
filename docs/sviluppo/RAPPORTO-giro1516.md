# Giro 1516 — salvataggi delle versioni vecchie riaperti col gioco di oggi

Richiesta del coordinatore (23/12 16:13 Roma): chi aggiorna l'app non deve perdere niente.

## Come
- Versioni ricostruite dalla storia: 7.999.278 (08/12, primo commit dell'archivio privato korward-elite; prima di lui la storia
  stava nel repo sospeso), 7.999.287 (12/12), 7.999.441 (18/12), 7.999.478 (21/12). SAVE_VERSION e' 9 in tutte.
- `tests/visual/fabbrica-vecchi-1516.mjs` (sonda): apre la versione vecchia (`CPM_RADICE`), gioca coi suoi gestori sei momenti
  (inizio Primavera, stagione avanzata, Nazionale con le soste delle qualificazioni, svincolato, ritiro con il doRetire vero,
  figlio dal tasto della schermata d'addio dove esiste: non nella 278) e scrive cio' che QUELLA versione ha salvato:
  23 salvataggi in `tests/visual/fixtures/vecchi-1516/` (896 KB).
- `tests/visual/salvataggi-1516.mjs` (guardiano, `npm run salvataggi-1516`): li riapre col gioco di oggi (`CPM_RADICE` per
  provare un'altra cartella, es. l'ultima main), controlla numeri dell'eroe nei limiti, sei passi della settimana, niente
  «undefined»/«NaN» a schermo, ritiro e albo; poi sei salvataggi rovinati (troncato, giocatore nullo, numeri come testo,
  club mancante, slot attivo vuoto, non JSON): l'app deve aprirsi sulla Home.

## Esito con l'ultima main (7.999.653)
- 18 carriere su 18 continuano: valori nei limiti, la settimana avanza, nessun errore, nessun testo rotto.
- 6 salvataggi rovinati su 6: l'app si apre sulla Home.
- **Difetto (5 salvataggi):** chi aveva concluso la carriera prima della 7.999.478 non la trova in «Le tue leggende» (l'albo
  e' nato il 21/12 e si riempie solo aprendo la schermata dell'addio). Il salvataggio ritirato resta, ma l'albo e' vuoto e la
  carriera del figlio parte senza il padre nell'albo.

## Correzione
`storage.listSlots` (src/08): alla lettura dei salvataggi, una carriera conclusa che non e' nell'albo ci viene iscritta, una
volta sola, con lo stesso id e la stessa scheda della schermata dell'addio (`leggendaDa382`/`leggendaRegistra382`,
`calcLegacyScore`). Rosso `__CPM_NO_G1516B`.

## Guardiano
Verde 29/29. Rosso (`__CPM_NO_G1516` spegne la migrazione dei salvataggi, `__CPM_NO_G1516B` l'iscrizione): 5/23 con difetti,
tutti dall'albo. Con la sola migrazione spenta questi salvataggi non danno difetti: vengono da versioni di due settimane fa
con gli stessi campi di oggi (le forme piu' vecchie restano coperte dai salvataggi sintetici di `save-compat`).

## Altri controlli
save-compat 15/15, leggende-382 verde.
