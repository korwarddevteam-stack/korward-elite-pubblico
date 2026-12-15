# Vestito dell'eroe nelle scene «fuori dal campo» (spot e impegni)

Voce nuova: «Il vestito dell'eroe è terribile» nelle scene degli impegni accettati (spot, fondazione, ospedale), e la scena che finisce
dietro altre finestre con «Vai al prossimo momento». Parole di Antonio, 13/12 00:44: «Quanto iluso vai al prossimo momento le
pubblicità dell'eroe vanno in secondo piano e non si capisce nulla. Il vestito dell'eroe è terribile, evitiamoli o migliora decisamente».

## Cosa ho misurato (main 3dc18ff, corpi accesi, 390x844, DSF 2 — sonda `tests/visual/misura-vestito-eroe.mjs`)
- **Spot (palleggio)**: l'eroe e' in divisa del club. Col ginocchio alto la coscia bucava il davanti dei calzoncini (pelle sopra il nero,
  puntini di pelle sui bordi). Causa: i calzoncini del pacchetto hanno il bordo pesato solo in parte sulla coscia; in partita la coscia
  non sale tanto, nel palleggio si'.
- **Palco della fondazione**: l'eroe indossava la GIACCA (`_vesti573(...,'giacca')`), la stessa del mister che hai fatto sostituire con la
  tuta il 09/12. A blocchi, con le «ali» sui fianchi.
- **Ospedale**: tuta del club, ma con le stesse «ali» sui fianchi. Causa misurata spegnendo un pezzo alla volta: e' il pantalone largo
  del giro 581 (pensato per l'abito) che allarga la cima della coscia a 0,10; con `__CPM_NO_G581` le ali spariscono.
- **In secondo piano**: la scena sta a z-index 9998; il «momento» (9998, dopo nel DOM), il risultato (9999) e il consiglio del primo
  avanzamento veloce (10000) le stavano sopra.

## Cosa cambia (solo src/16, solo il corpo dell'eroe nelle scene 863)
- `calzoncini863`: i calzoncini dell'eroe prendono i pesi delle ossa dal vertice di gamba piu' vicino (rampa da 0,88 in giu', la vita resta
  del bacino) e si gonfiano di 6 mm sotto la vita: nello spot seguono la coscia. Con la tuta la fascia della vita si stringe sulla gamba e
  la gamba torna quella del pacchetto (pantalone da allenamento, non da abito): niente piu' ali.
- Palco della fondazione: niente abito, tuta di rappresentanza del club come in ospedale (stessa scelta tua per il mister).
- La scena sta a z-index 10001: resta sopra finche' dura o finche' tocchi «Salta».
- Rosso unico `window.__CPM_NO_GV863` (torna tutto com'era: giacca, calzoncini e z-index).

## Cosa NON cambia
- Calciatori in partita, mister (la sua tuta e il giro 581 restano come sono), bambini e comparse, testo ed effetti delle scelte.

## Controlli
- `npm run impegni-863`: braccio verde 5 prove, 0 guasti (pelle 5,2 / 6,3 / 6,5 / 3,4 entro 12; palleggio, marchio, durata, «Salta» ok);
  braccio rosso: scene cadute 5/5, scarti identici fra i bracci.
- Build: `tools/build-src.mjs` + `tools/check-src.mjs` ok. Non girati: gate, catena completa (modifica solo grafica di una scena fuori dalla partita).

## Aperto
- Nello spot resta qualche puntino chiaro vicino al numero dei calzoncini (piccolo, visibile solo da vicino).
- Le stesse «ali» del pantalone largo si vedono anche sulla tuta del mister (bordo campo, ritiro): stessa causa, correzione possibile in un giro a parte.
- Foto: `giri/vestito-eroe-spot/vestito-eroe-prima-dopo.jpg` nei file del progetto.
