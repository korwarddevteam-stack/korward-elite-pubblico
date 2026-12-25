# Giro 2461 · PO-2688 — Convocazioni in Nazionale scenografiche

Voce nuova (da scrivere nel BACKLOG dal treno, con le parole di Antonio, 25/12 10:14 Roma):
«Le convocazioni in nazionale in particolare per le fasi finali di un torneo devono essere molto coinvolgenti e scenografiche!»

## Cosa c'era (misurato su main 7.999.708)
- Fase finale di Europeo/Mondiale (prima gara del girone) e prima chiamata: la scheda di 3,4 s della festa di fine
  partita (coriandoli, bandiera, «1ª presenza», «0 gol in Nazionale») — giro 848.
- Tutte le altre convocazioni: un avviso in alto (decisione PO-916, non toccata).

## Cosa cambia
Una scena a tempi, come una diretta TV, sempre saltabile (tasto «Salta» in alto, un tocco passa al momento dopo):
- **Fase finale** (una volta per edizione, chiave del giro 848): 1) ULTIM'ORA dalla sala stampa della Federazione coi
  flash dei fotografi, «MONDIALE · Fase finale · Germania», «CT … sta per annunciare i 23 convocati» · 2) la lista per
  reparto (portieri, difensori, centrocampisti, attaccanti), un nome ogni 95 ms; sul TUO nome la lista si ferma 1,5 s,
  lampo bianco, riga dorata, «C'è il tuo nome» · 3) la tua maglia vista di spalle con cognome e numero, che gira e
  prende luce · 4) il tuo girone nel paese ospitante, con «Primo match», e il tasto «Verso il primo match». ~15 s.
- **Prima chiamata**: telefono del CT che squilla («Ti voglio con noi») · la lista del tuo reparto, coi club · la tua
  prima maglia. ~9,5 s.
- La lista è quella vera della Nazionale (generateTeamRoster sulla nazionale = i giocatori dei club con quella bandiera,
  giro 947), il CT quello della nazione (ctDiNazione). Musica delle cerimonie durante la scena.
- Nessun campo nuovo nel salvataggio. Interruttore rosso `__CPM_NO_G2461` = festa breve di prima.

File: `src/17-menu-creazione-pannelli.jsx` (scena2461, Convocati2461, dati in convocazione848),
`src/18-career-app.jsx` (una riga: musica della cerimonia).

## Cosa NON cambia
Convocazioni normali (amichevoli, qualificazioni, Coppa delle Nazioni, gare successive del torneo): avviso in alto come
deciso in PO-916. Nessuna scena 3D nuova: la scena è 2D (DOM), leggera sul telefono.

## Controlli
- `convocati-2461` (nuovo, 384×758): verde A Mondiale (annuncio→lista→maglia→girone, nome evidenziato, sosta, 366/384 px,
  15,5 s, in campo) · B prima chiamata (telefono→lista→maglia, 9,6 s) · C «Salta» chiude in 160 ms; rosso cade su A e B.
- `festa-848` aggiornato (durata fino a 22 s se c'è la scena, «Salta» al posto del tocco sulla scheda): verde 6/6, rosso cade.
- design-system OK · test:logic 81/81 · save-compat 15/15 · griglia-mobile uscita 0 (14 schermate × 5 larghezze) ·
  mappa-unica verde (riga `src/1[17]-`).
- career-critical: verde (uscita 0).
- Non girati: gate completo, partita-vera (la partita non è toccata).

Foto: `docs/sviluppo/convocati-2461-momenti.jpg` (sei momenti a 384×758).

## Cosa resta aperto
- Nella scena la folla non si sente (solo la musica): un ruggito sul tuo nome si può aggiungere se lo vuoi.
- Pezzo successivo possibile: la notte prima della semifinale/finale del torneo (conto alla rovescia e messaggi).
