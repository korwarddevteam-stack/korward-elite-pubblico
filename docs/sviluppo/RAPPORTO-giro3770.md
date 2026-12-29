# Giro 3770 · PO-3997 — I provini sono un mini torneo

Antonio 29/12: «i provini falli diventare un mini torneo, sempre stesse partite 3».

## Prima
Tre partite slegate, sempre con la Selezione Granata, contro tre avversarie sorteggiate fra sette. Contavano solo gol, assist e voto dell'eroe.

## Adesso
- Le quattro squadre (la Granata e le tre avversarie già sorteggiate) fanno un girone. L'eroe gioca le stesse tre partite, le altre tre sono simulate con un seme fisso (stesso risultato riaprendo il gioco).
- Vigilia: nome del torneo, giornata, quattro squadre con i punti. Dopo la 1ª e la 2ª partita: classifica e risultato dell'altra gara.
- Dopo la 3ª: chi ha vinto e classifica finale, poi il riepilogo e le offerte di sempre. Se il girone è vinto si alza la coppa con la premiazione già esistente.
- Spareggi: punti, differenza reti, gol fatti, scontro diretto, sorteggio. Uno stadio solo per le tre partite.
- **Le offerte non cambiano**: contano gol e voto come prima, il piazzamento no.
- Provini cominciati prima (risultati senza punteggio della squadra): finiscono come erano cominciati, senza torneo.

## La coppetta (Antonio 29/12: «una coppa molto semplice, non figa come le altre», scelta «Semplice, da torneo giovanile»)
Argento liscio su base di legno, piu' piccola, senza cesello né nastri; stessi manici, quindi stessa presa. In campo: `giovane3770` nella cerimonia (src/12, src/15). Sulla schermata finale: disegno `coppetta` in src/17. Gli altri trofei non cambiano. Guardiano `coppa-in-mano-1711`, caso `giovane`: dita sulla coppa per capitano ed eroe, viso libero, passaggio 22 campioni su 23.

## Codice
`torneo3770`, `Girone3770`, `Classifica3770`, `Finale3770` in src/17; `EsitoProvino3001`, `Vigilia3001`, `TrialFlow` in src/17; prop `torneo3770` in src/13 e src/15; `titleStakes.vince3770` in src/15. I risultati salvati hanno in più `gf` e `gs`. Interruttore: `__CPM_NO_G3770`.

## Prove
- Guardiano `torneo-provini-3770` (384x758, 360x640, 1280x720, testo grande): verde; rosso confermato. Su 400 tornei simulati: 0 errori nei conti, 2,63 gol per gara simulata.
- Verdi: mappa-unica, test:logic, design-system, provini-201, primi-passi-3000, provini-915, save-compat, career-critical.
- Verdi su GitHub (corsa 52582255715, commit f39228a4, prima della coppetta): partita-vera, festa-537, save-compat, torneo-provini-3770.
- ⚠️ `__CPM_FINE868` chiamato mentre la scena si carica lascia la premiazione nera: è la sonda, a partita avviata la scena c'è.

## Unione col giro 3758
Tocca anche lui `Vigilia3001` (righe «Cosa fare»/«Cosa ottieni»). A 360x640 non c'è posto per tutto: con il torneo la riga delle quattro squadre resta, si tolgono quelle due righe dalla 2ª giornata in poi o si riducono gli stemmi. Dopo l'unione rigirare `torneo-provini-3770` e `volti-crea-3758`.
