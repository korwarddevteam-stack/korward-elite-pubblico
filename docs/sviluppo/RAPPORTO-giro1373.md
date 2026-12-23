# Giro 1373 · PO-1600 — Nel tabellone e nella striscia della partita si legge tutto

**Dove:** partita, testata e striscia delle statistiche. Misurato a 360×740 e 412×915, con testo normale e grande (+30%).

## Cosa non andava (misurato)
- **Nome della competizione sotto il minuto.** Aveva un tetto fisso di 118 px. Col testo grande, «PREMIER DIVISION»
  diventava «PREMIER DIVI…» sia a 360 sia a 412. Anche «Ligue Nationale 2», «Deutsche Liga 2» e «Liga Anatolica» erano
  tagliati. La colonna del minuto, che contiene pausa, velocità, risultato e audio, è larga più del doppio.
- **xG nella striscia.** Le quattro colonne avevano la stessa larghezza. A 360 col testo grande «0,00 · 0,11» andava a
  capo: la riga cresceva di 16 px e l'xG ospite finiva staccato sotto.

## Cosa cambia (src/15)
- **Nome della competizione.** Prende tutta la colonna del minuto senza allargarla: un contenitore largo 0 con minimo
  100%, e la riga si allunga a tutta la colonna. I puntini restano solo se il nome non ci sta davvero.
- **Striscia.** Ogni colonna prende lo spazio del suo contenuto (`flex 1 1 auto`). Valori ed etichette restano su una
  riga.
- Rosso: `__CPM_NO_G1373`.

## Guardiano
`npm run tabellone-1373` (`tabellone-1373.mjs`). Gioca la partita di carriera vera a 360 e 412, con testo normale e
grande. Scrive nel DOM i nomi di competizione più lunghi del gioco (8 nomi) e i valori più larghi della striscia
(«75% · 25%», «2,35 · 1,80»), poi pretende: nome intero, nessun valore a capo, striscia senza scorrimento, sigle delle
squadre intere.
- Verde: 4/4.
- Rosso: cade, con 4 nomi tagliati a 360 e a 412 col testo grande e l'xG a capo a 360.

## Controlli vicini
- Verdi: `testata-475`, `testata-209`, `nomi-190`, `tabellone-214` (serie di rigori), `test:logic` 81/81, `mappa-unica`.

Foto prima/dopo: `giri/giro1373/tabellone-prima-dopo.jpg`.
