# Rapporto giro 954 (da confermare col treno) — PO-1170 «La fila degli autografi al centro sportivo», rifatta nei frammenti

Il giro 883 (PO-1010) non era mai arrivato su main: la sua patch toccava il vecchio file unico. Qui è riportata **nei frammenti** `src/`, identica nel comportamento (vedi `docs/sviluppo/` del 883 nella patch `giri/giro883-binary.patch`).

## Cosa cambia per il giocatore
Quando la popolarità sale a un gradino nuovo (20/40/60/80: Conosciuto, Apprezzato, Popolare, Idolo) parte una scena 3D di 10 s davanti al centro sportivo del club: sei bambini con la tua maglia in fila per l'autografo, poi la foto ricordo tutti insieme. «Salta» sempre visibile. Nessun effetto su statistiche, morale, conto.
Salvataggio: un campo additivo `player.autografi883` (nessun bump SAVE); i salvataggi vecchi lo ricevono in silenzio col gradino di oggi.

## Dove
- `src/16-scene-3d-cerimonie.jsx` in coda: `autografi883`, `AutografiStage883`, `AutografiScena883`, `RESA240['autografi-883']`.
- `src/18-career-app.jsx`: stato della scena, effetto che la apre, velo (ancore aggiornate alla main di oggi).
- `tests/visual/autografi-883.mjs` + script npm + riga nella MAPPA su `src/16-`.
- Sonda: la foto della fila ora si scatta subito (prima della misura della pelle, che sul banco sforava nel secondo tempo); con `CPM_ROSSO=1 CPM_FOTO=1` scrive anche la foto «prima».

## Misure (questa sessione, corpi accesi, 390×844)
- `autografi-883` verde 3/3 due volte: 7 corpi, pelle mediana 8,3-9,0 CIE76 (soglia 12), chiusura a tempo 10,2-10,5 s, «Salta» a 2,7-3,4 s, campo 3, statistiche identiche.
- Rosso `CPM_ROSSO=1` (`__CPM_NO_G883`): S, I, K cadono → il guardiano vede il difetto.
- save-compat ✅ · test:logic ✅ · design-system ✅ · mappa-unica ✅ · career-critical ✅ · check-src (build ricomposta) ✅.
- **Non girati qui:** gate 14/14, partita-vera, pelle-240, replay, tocco-213 (al trenino). La partita non è toccata.

## Aperto (come nel 883)
- Bambini con viso e proporzioni da adulto rimpiccioliti. Voce nuova già nota: «corpo da bambino per le scene fuori dal campo».
- Nel secondo tempo (foto) la pelle non è misurata.

Foto: `docs/collaudo-po/954-autografi-prima-dopo.jpg` (prima: Home senza scena · dopo: la fila · dopo: la foto ricordo).
