# Giro 971 · PO-932 — stretching vero nel cerchio del ritiro

## Causa misurata
Il giro 970 aveva verificato che nessuna clip del gioco è stretching. Sonda `tests/visual/misura-971.mjs` sulla scena `stretching`
(main 337f468, corpi accesi): i giocatori stavano in cerchio con `idle`/`look-over-shoulder` e clip calme; il ginocchio più piegato
del cerchio arrivava a 59-70° (nessun esercizio riconoscibile).

## Cosa cambia (solo src/16, scena `stretching` del ritiro)
- `_stretch971(av)`: pose per OSSA sopra la clip calma `rohr-clapping-and-agree` (bacino inchiodato, suola ferma), stesso metodo di `_parla884`
  (ossa puntate in spazio mondo, IK a due ossa per le mani). Tre esercizi a rotazione, 12 s ciascuno (6 s destra, 6 s sinistra), tutto il cerchio
  insieme sui tempi del preparatore, con un ritardo seedato 0-0,7 s per corpo:
  - **quadricipite in piedi**: coscia giù, polpaccio verso il gluteo, la mano dello stesso lato prende la caviglia, l'altro braccio largo;
  - **braccio al petto**: braccio teso attraverso il petto, l'altra mano lo tiene sopra il gomito;
  - **flessione in avanti**: busto piegato sulle tre vertebre, braccia verso le tibie.
- Invariante 261: le ossa toccate tornano al valore della clip prima del mixer (`prima`), si cattura il valore della clip dopo (`cattura`),
  poi la posa; `_spalle146` resta dopo. All'uscita dalla scena (`azzera518`/`posa518`) le ossa tornano alla clip (`via`).
- Il lato del corpo si misura sulle spalle vere, il davanti è il +z del corpo (come `verso()`). Nessun `Math.random`.
- Rosso `window.__CPM_NO_G971` = cerchio del giro 518 com'era.

## Cosa NON cambia
Le altre nove scene del ritiro, il preparatore al centro (ruota come prima), il mister, la camera, il salvataggio, GAME_VERSION.

## Controlli
- `npm run ritiro-971` (nuovo): verde = 11 corpi su 11 nell'esercizio, ginocchi 144-151°; suola del piede d'appoggio con escursione <= 0,001 u
  (0,095-0,111, come la clip di base); Sj/Aj 2,34 su tutti (fascia 146: 2,30-2,65). Rosso cade su Q (ginocchi max 70°). ✅
- Spalle misurate con `__misura146` in tutte e quattro le tenute (quad destra/sinistra, petto, avanti): Sj/Aj 2,3398-2,3404. ✅
- `npm run ritiro-518` verde (0 difetti), `npm run ritiro-701` verde (rosso cade su P/W/S/T). ✅
- `npm run mappa-unica` verde (riga nuova in `src/16-`). ✅
- Non girati qui: gate 14/14, `spalle-146` e `volano-366` (misurano highlight/cerimonie/partita, scene che questo giro non tocca: spalle e
  suola del ritiro sono misurate da `ritiro-971`), catena completa: li gira il treno.

## Foto (412 px, corpi accesi)
`/mnt/project-files/giri/giro971/stretching-prima-dopo.jpg` (camera del gioco) e `tre-esercizi.jpg` (primi piani, un corpo isolato).

## Aperto
- Il braccio al petto si legge bene di fronte, meno di lato; la flessione piega soprattutto la parte alta della schiena (anca ferma per
  tenere la suola). Da giudicare sul telefono.
- Sul banco (`?cpmtest=1`) il tempo di scena è lento: i cambi d'esercizio si vedono solo restando sulla pagina ~12 s.
