# Giro 1137 — traguardi di metà e lunga carriera (PO-390, PO-435, PO-447)
Numero provvisorio: lo assegna il treno. Tre commit, uno per idea, ognuno col suo guardiano e la prova del rosso.

## Scelte di Antonio (21/12, questionario, «Sì, falla»)
- PO-390 (09:04): dopo 4-5 stagioni arrivano sfide nuove e più grandi (campionato estero, capitano, coppa europea con club piccolo, 100 presenze in Nazionale).
- PO-435 (09:09): tappe a 150, 200, 300, 400, 500 gol con messaggio, maglia celebrativa, voce nell'albo, festa dei tifosi.
- PO-447 (09:09): «Dieci anni di te» alla 10ª e 15ª stagione.

## Cosa fa
1. **Sfide da grande** (`SFIDE390`, `passoSfide390`, card nel Profilo). Dalla stagione 5 da professionista. Nessun contatore nuovo: si leggono da trofei, `isCaptain`, `nationalCaps`. «Estero» = titolo di lega con un club di bandiera diversa da quella del primo club pro; «club piccolo» = prestigio ≤ 72 (scelte mie, da confermare). Premio: popolarità, morale, voce nel diario. Salvato `sfide390` (facoltativo).
2. **Tappe di gol** (`g150` + nuovi `g200/300/400/500`, `aggiungiTappa435`, `Maglia435`, card «Albo dei gol», modale con maglia e festa). Maglia nei colori del club del momento. Salvato `golTappe435` (facoltativo, idempotente). I salvataggi che hanno già superato una soglia non ricevono la festa a ritroso.
3. **Dieci anni di te** (`riassuntoDecennio447`, `passoDieciAnni447`, modale automatica + card «Rivedi»). Numeri da `history`. ⚠️ Il gioco non registra ogni singolo gol: al posto dei «gol migliori» ci sono le **stagioni migliori per gol**, la serie di gol più lunga e le triplette. Compagni = i 3 col legame più alto. Salvato `dieciAnni447` (facoltativo).

Nessun bump SAVE: campi facoltativi, assenti = niente.

## Misure (qui, headless, 412 px)
- `npm run sfide-390`, `gol-tappe-435`, `dieci-anni-447`: verdi; rosso (`CPM_NO_G390/G435/G447=1`) esce 1.
- `design-system` OK · `test:logic` 51/51 · `save-compat` 15/15 · check-src identico.
- Foto in questa cartella: `sfide-390-412.png`, `gol-albo-435-412.png`, `gol-modale-435-412.png`, `dieci-anni-447-412.png`.

## Non girato qui (da far girare al treno su Actions)
`griglia-mobile`, `career-critical`, gate completo, `partita-vera`. Nel guardiano dieci-anni la rosa di prova viene rigenerata dal gioco (nomi doppi): effetto del salvataggio sintetico, non del codice.
