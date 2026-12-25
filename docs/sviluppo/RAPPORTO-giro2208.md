# Giro 2208 · PO-2435 — gambe e piedi naturali negli highlights

Richiesta di Antonio (24/12 23:50 Roma): «I piedi e le gambe non devono muoversi all'impazzata senza senso negli highlights».

## Misura (prima)
Sonda: film-1700 (partita vera a passo fisso 30 fps, corpi accesi) + lettura per fotogramma delle ossa dei piedi e della clip di
locomozione di ogni corpo disegnato. Cadenza = 2 passi per giro di clip × timeScale (pesata fra jog e scatto).
Semi 1, 5, 6, primo highlight. Giocatori di movimento (non eroe, non portieri):

| velocita' (u/s) | passi/s mediana prima | dopo |
|---|---|---|
| 4-6 | 4,5-5,1 (punte 9,2) | 2,6-3,9 (max 5,6) |
| 6-8 | 6,6-7,4 | 3,8-4,0 |
| 8-10 | 6,9-7,5 | 4,4-4,9 |
| oltre 10 | 7,5 | 5,6 (tetto) |

Un velocista vero ne fa 4,5-5. Causa: lo scatto del giro 252 lo aveva solo l'eroe; tutti gli altri correvano con la jog (0,667 s per
giro) spinta fino al tetto 2,5. Anche il portiere che si sposta di lato arrivava a 7,6-8 passi/s.

## Correzione (src/12)
- Ogni giocatore di movimento (non portiere, non arbitro) passa allo scatto del proprio pacchetto con le regole dell'eroe
  (isteresi 5/4 u/s, fase guidata dal piede d'appoggio del giro 76); la divisione dei pesi jog/scatto vale anche fuori dal ramo dei gesti.
- Tetto di cadenza `_PASSI2208` = 5,6 passi/s su ogni canale di locomozione (sotto il tetto nulla cambia).
- Costo: a scatto pieno la jog ha peso 0 e il mixer non la valuta; due clip insieme solo nella dissolvenza (~0,1 s).
- Rosso: `window.__CPM_NO_G2208`.

## Guardiani
- Nuovo `npm run gambe-2208` (seme 1): verde mediana 4,39 · max 5,60; rosso 7,50 · max 9,23. VERDE (~3 min).
- `piedi-252` verde (0,172 / 0,296) · `piedi-portiere-2029` verde (0,3 / 0,62).
- `passi-portiere-1689`: alla prima corsa rosso perche' il braccio rosso di gi7 si e' fermato a 0,35 (soglia 0,4; il verde era 0); rifatto: verde.
- Piede d'appoggio contro corpo in corsa (sonda): rapporto fra 0,11 e 0,31, come prima (fra 0,15 e 0,22): nessun pattinamento nuovo misurabile.
- Gate completo: lo gira il treno.

## Video
`giri/giro2208/gambe-prima-dopo.mp4` (cartella del progetto): stesso highlight, gambe ingrandite ×2, velocita' normale poi rallentato.

## Resta
- Gesto «pressing» mentre il corpo corre (le gambe della clip non seguono la velocita'): da misurare.
- Corpi lontani dalla camera aggiornati un fotogramma si' e uno no (LOD delle animazioni): scelta di costo, non toccata.
