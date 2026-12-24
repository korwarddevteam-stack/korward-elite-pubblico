# Giri 1852-1854 (PO-2079-2081) — il ritiro di una carriera vera

La sonda delle carriere intere si ferma prima del ritiro, e `misura-ritiro-1514` usa un veterano costruito a mano. Nuova sonda
`misura-ritiro-vero-1852.mjs` (di collaudo, non guardiano): prende il salvataggio scritto da `misura-racconti-1480` all'ultima settimana
della stagione d'addio (`STOP=3:38`) e apre lo stesso ritiro del tasto (`apriFine302('carriera')`), poi scrive tutte le pagine della
cerimonia, sezioni aperte comprese, accanto ai fatti del salvataggio. Due ritiri veri: Italia/FC Felsineo (32→34 anni, 55 gol, 2 trofei)
e Francia/FC Cremona (32→34 anni, 25 gol, promossa in Lega A).

## Corretti
- **1852 · PO-2079 (src/17, biografia).** Testata «3 stagioni · 1 club · ritirato a 34 anni», biografia «ha disputato 2 stagioni da professionista, realizzando 55 gol» (i gol erano di tutte e tre). Al ritiro l'ultima stagione è già nello storico ma `season` non è andata avanti, e `proCareerOf` la saltava. Ora contano anche le stagioni da professionista dello storico. Rosso `__CPM_NO_G1852`.
- **1853 · PO-2080 (src/17, cerimonia).** Nella stagione d'addio il diario promette il premio alla carriera e la festa del paese «alla cerimonia di fine stagione», ma nessuna delle pagine del ritiro li nominava. Nuova sezione «🎖️ L'ultimo saluto» nel riepilogo: premio consegnato, festa fatta, attestato del rivale. Rosso `__CPM_NO_G1853`.
- **1854 · PO-2081 (src/17, cerimonia).** (a) A fine carriera il gradino più basso del punteggio diceva «🌱 Inizio Promettente» (Cremona, 34 anni, 133/1000): a carriera chiusa ora è «🛠️ Carriera di Mestiere» (anche nella biografia e nell'albo delle leggende; nel riepilogo a metà carriera resta «Inizio Promettente»). (b) La Hall of Fame si intitolava «Hall of Fame — Lega» (il record non porta il nome della lega): ora «Lega A». (c) Con 25 gol, sotto i cinque marcatori storici, il giocatore risultava «#6 nella storia»: ora «Fuori dai primi 5 della storia della lega, con 25 gol in carriera». Rosso `__CPM_NO_G1854`.

## Guardiano
`npm run testi-1852` (fixture nuova `fixtures/ritiro-1852.json`, il salvataggio vero della carriera di Cremona, solo nomi generati dal gioco). Verde: testata 3 e biografia 3, ultimo saluto presente, «Carriera di Mestiere», «Hall of Fame — Lega A», «fuori dai primi 5». Rosso: biografia 2, nessun saluto, «Inizio Promettente», «Hall of Fame — Lega», «#6 nella storia».

## Controlli girati (tutti verdi)
testi-1852, testi-1845, ritiro-1514, testi-1514, momenti-v2, rivale-378, testi-1665, design-system, save-compat, test:logic, career-invariants.

## Guardati, non difetti
- «Tutto è cominciato con un provino al FC Felsineo» nella lettera: la sonda crea il veterano direttamente nel club, nel gioco vero la carriera comincia dal provino.
- Il verdetto della stampa è generoso con una carriera modesta («i picchi però erano da grande»): sono le firme dei giornalisti del salvataggio, non un fatto.

## Nota per chi decide
«Carriera di Mestiere» è una scelta mia per il gradino più basso a carriera chiusa: si cambia in una riga (`getLegacyGrade`, src/17).
