# Giro 1393 · PO-1620 — la verifica trimestrale del mister sente forma, voti, presenze e ruolo

**Richiesta (coordinatore 22/12):** «testi contro fatti» sui dialoghi col mister. Regola approvata dal coordinatore
il 22/12 alle 23:57 UTC (da dire ad Antonio come scelta nostra, modificabile).

## Difetto misurato (carriera vera, sonda `misura-carriera-1353.mjs` con `VOCI=1`)
Il mazzo della verifica (settimane 8/16/24/32) si sceglieva solo dalla forma (≥72 «eccellente»). In due stagioni
a Bologna, 3 verifiche su 8 «eccellenti» con media voto delle ultime 4 gare fra 6,1 e 6,6 e l'eroe riserva o in
rotazione: il mister poteva dire «I numeri parlano chiaro: sei tra i migliori», «è il nostro faro», «Gli osservatori
delle grandi in tribuna ci sono per te».

## Correzione
- `perfVerifica1393(p)` (src/17): «eccellente» vuole forma ≥72 **e** media delle ultime 4 gare della stagione ≥6,8
  **e** voto in almeno 3 di quelle 4 (chi ha giocato poco o niente non è eccellente); altrimenti mazzo medio.
  Usata dalla verifica vera e dal gancio di banco `apriVerifica421` (src/18).
- `RUOLO1393`: cinque battute sul ruolo («il nostro faro», «leader», «il peso della squadra», «così determinante»,
  «la stampa ti incorona») escono solo se l'eroe è titolare o leader.
Effetto di gioco: con voti bassi le risposte offerte sono quelle del mazzo medio (effetti un po' diversi su fiducia/morale).

## Guardiano
`npm run voci-1393` (A media 6,5 → medio · B media 7,3 → eccellente · C due gare su quattro → medio · D riserva 0
battute di ruolo su 40, titolare 12 · E battute presenti nel mazzo · rosso `__CPM_NO_G1393`: A eccellente, riserva 12).
Verdi anche `verifica-mister-421`, `giudizi-372`, `coach-review-variety-test`, `test:logic` (81), `save-compat`.
Non girati gate completo e partita-vera (motore non toccato).

## Altro guardato
Lungo la sonda il morale resta fra 92 e 100 tutta la stagione (in entrambe le carriere): non è un testo, lo segnalo
come voce nuova da guardare (taratura del morale).
