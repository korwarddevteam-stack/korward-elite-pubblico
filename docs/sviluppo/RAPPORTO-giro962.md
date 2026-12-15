# Rapporto giro 962 (PO-927) — le letture di `matchPlayersRef` in src/15

Antonio, ecco com'è andata.

## Da dove partivo
La voce PO-927 (dal giro 699) diceva: 43 letture di `matchPlayersRef` in src/15 hanno lo stesso difetto d'istante del 699
(lo specchio a volte è avanti di un aggiornamento), per esempio la decadenza del portatore a 12 u e la base della scena 23.
Dopo quella voce sono usciti due giri che ne hanno già coperto la gran parte:
- **giro 813 (PO-1001)**: i 25 lettori di logica del tick leggono le posizioni del motore (`_mp813`);
- **giro 830 (PO-1060)**: 21 di quei 25 col motore acceso non girano mai (misurato) e sono tornati sullo specchio; restano 4 sul motore.
  La decadenza del portatore a 12 u (`qd642`) è fra i 21: col motore acceso non gira.

Restavano fuori, perché «vivono nella scena»: **la base della scena 23** (B3, posizioni da cui la scena fa i suoi 8 passi) e
**il portatore delle scene difensive** (pressing 84, l'avversario più vicino all'eroe da cui parte il pallone). Gli altri lettori
leggono solo nomi/`gk` (rigorista 257, punizione, cognome del marcatore 814, scambio di maglia 868), sono strumenti di misura,
sono la nascita del motore o percorsi col motore spento.

## Misura (difetto non riprodotto)
Testimone nuovo `_tes927` (solo con `window.__CPM_MP927ON`, sola lettura) sui due lettori: a ogni lettura confronta lo specchio con
l'ultimo disegno confermato (`_mpC699`, la sorgente sana del 699) e col motore. Sonda `misura-927.mjs`, 4 partite intere col motore acceso:

| partita | base23 letture · diverse dal confermato | pal84 letture · diverse dal confermato |
|---|---|---|
| Marco Bellandi 1× | 6 · 0 | 6 · 0 |
| Livio Corradini 2× | 6 · 0 | 6 · 0 |
| Ettore Malvasi 1,5× (prompt default) | 6 · 0 | 3 · 0 |
| Tobia Ferrante 1× | 5 · 0 | 4 · 0 |

**0 letture sbagliate su 42.** Il motivo è nel codice: la base 23 si fotografa all'apertura della scena, prima dell'aggiornamento
della scena in quel tick; l'aggiornamento del pressing 84 non scrive lo specchio dentro la sua funzione. Quindi i due lettori trovano
sempre l'ultimo disegno confermato.
Contro il motore invece lo specchio è diverso (base23 fino a 31 u, pal84 fino a 35 u): in scena il motore è fermo e la scena muove i
corpi, quindi qui il motore è la sorgente **sbagliata**. Per questo non ho spostato questi lettori su `_mp813`: avrebbe cambiato le scene.

## Cosa cambia
- `src/15-live-match.jsx`: solo il testimone `_tes927` (spento senza bandiera; nessuna posizione, sorteggio o disegno cambia).
- Guardiano `npm run lettori-962` (~4 min):
  - STATICO: le letture di `matchPlayersRef.current` in src/15 sono 45 censite (chi ne aggiunge una la deve classificare), 4 lettori sul motore, testimone sui due lettori. Rosso statico `CPM_NO_G962=1` (un lettore in più): **cade**.
  - PARTITE: due pagine verdi (1× e 2×, partita intera) + una rossa (`window.__CPM_NO_G962`, il testimone confronta col motore).
    VERDE: almeno 3 letture per sito, nessuna diversa dal confermato. ROSSO: deve vedere letture diverse (prova che il testimone vede).
- Sonda `misura-927.mjs` (non guardiano). MAPPA: `lettori-962` nella riga `src/15-` e riga sua. `mappa-unica` verde.

## Cosa NON cambia
`matchPlayersRef`, `_mpC699`, `_mp813` e chi scrive lo specchio. Nessun lettore spostato. Niente GAME_VERSION né docs/governo.

## Esiti
- `lettori-962`: **verde** (base23 12 letture, pal84 12, 0 diverse dal confermato); rosso: 6 letture viste diverse → il braccio rosso cade come deve. Statico rosso: cade.
- `mappa-unica`: verde. `build-src` + `check-src`: ok.
- Giro `node ci-runner.mjs giro lettori-962` (guardiano + 17 sentinelle) su 7.999.327: **18/18 verdi** (fra cui save-compat, replay, career-critical, battito-264, partita-vera, gk-dive-sync, griglia-mobile, design-system, web-237).
- **Non girati**: catena completa e gli altri guardiani della riga `src/15-` (npd-699, npd-756, lettori-813, riproduci-175…): li fa il trenino. Il comportamento del gioco senza bandiera è invariato.

## Aperto
- La misura copre 4 partite di campionato (scene offensive e difensive); non ho misurato rigori, piazzati della nazionale o KO: non posso confermarlo per quei percorsi.
- Le 21 letture «morte» del 830 restano sullo specchio: col motore spento (`__CPM_NO870`) leggono com'era prima.
