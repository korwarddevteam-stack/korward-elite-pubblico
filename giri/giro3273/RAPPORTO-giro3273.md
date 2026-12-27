# Giro 3273 · PO-3500 — Gli invitati del matrimonio hanno il volto pronto

Antonio, 27/12: «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano».
Seguito del censimento 3272: fra le scene lente, il matrimonio è l'unica (oltre al murale, che ha fatto il thread
dei volti nel giro 3257) che ha una schermata prima. La scelta «Il matrimonio d'estate» sta in Home per tutta la
settimana 1, e nessuno preparava i volti di chi poi compare nella scena.

## Causa misurata

La scena (`montaNozze2571`) mette in piazza l'eroe, i primi tre di `player.teammates` e il padre. La Home cuoce gli
undici in campo (giro 3013), ma i primi tre compagni della lista non sono sempre fra loro: sulla carriera di prova
(fixtures/carriera-2483.json) Nico Fischer non c'è. All'apertura della scena due volti in quadro (20 e 19 punti)
erano provvisori e il velo li aspettava.

## Correzione

- `src/16`: `invitatiNozze3273(p)` dà le chiavi che usa la scena (figurina su nome e tipo, come `figurina240`),
  `scaldaNozze3273(p)` le mette in fila dopo i volti della scena aperta, come `scaldaMurale3257`.
- `src/18`: quando la Home ha la scelta del matrimonio (`lifeView` → `matrimonio`, scheda Home) parte la
  preparazione. Testimone `window.__CPM_N3273` (scelta in Home, anche col rosso), `window.__CPM_G3273` (chiavi).
- Rosso `window.__CPM_NO_G3273`. Non toccati: `_tiene3227`, `_mancano3035`, l'ordine della fila della Home.

## Misura

Sonda delle scene sul percorso vero (salvataggio, Continua, Home, scena), sito `dist-web`, 384x758, CPU x2, una
pagina alla volta, bracci alternati A B B A (A = preparazione chiamata in Home):

| braccio | si vede dopo | volti mancanti all'apertura |
|---|---|---|
| A | 11,6 s | 0 |
| B | 13,7 s | 2 (20, 19 px) |
| B | 13,7 s | 2 (20, 19 px) |
| A | 9,8 s | 0 |

Con la scelta vera in Home e 10 s di lettura (guardiano): verde 10,6 s e 0 volti mancanti, rosso 13,6 s e 2.
Restando in Home un minuto e mezzo anche il rosso arriva a 0: i compagni li cuoce comunque la fila della Home. Il
guadagno è per chi apre la scena entro mezzo minuto. Non confermato sul telefono.

Il resto dell'attesa del matrimonio sono i quattro abiti (2,1-2,8 s) e il primo disegno: non toccati.

## Guardiano

`npm run nozze-3273` (in `carico-3033.mjs --nozze`): la carriera di prova portata alla settimana 1 della stagione
dopo, in coppia e senza partite giocate (calendario, registro delle giornate, storico della stagione e classifica
azzerati, altrimenti la Home ripara le giornate «già giocate»). Verde: la scelta è in Home, i volti sono preparati,
la scena si apre con 0 volti mancanti. Rosso (`CPM_ROSSO3273=1`): stessa scelta, nessuna preparazione, almeno un
volto mancante; se la scelta non c'è il rosso esce «non giudicato». Riga della MAPPA: src/16 e src/18.

## Le altre scene con una schermata prima

- Contestazione: si apre da sola al cambio di settimana, ma la Home prepara già i suoi tifosi da quando la serie
  nera è a metà strada (giro 3016: 3 gare senza vittoria e 2 perse, mentre la scena vuole 5 senza vittoria e 3 perse, o 4 sconfitte di fila). Il
  15,1 s del censimento è della sonda, che apre la scena senza la serie nera nel salvataggio.
- Lite nello spogliatoio: i due compagni sono della rosa, che la Home cuoce.
- Murale: thread dei volti (giro 3257).
- Nascita, pallone, vacanza, casa al mare: 3,4-7,3 s nel censimento, senza volti in attesa.
