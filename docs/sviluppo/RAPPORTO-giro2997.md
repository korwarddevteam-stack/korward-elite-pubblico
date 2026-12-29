# Giro 2997 (PO-3224): nell'intro solo la musica di sottofondo

Richiesta di Antonio, 29/12 18:18: «nell'intro lascerei solo la musica di sottofondo».

## Causa misurata
Durante il filmato d'apertura il gioco faceva partire nove suoni (tabella `SUONI2995` in src/19): calci, rete, boati, fischio, applausi.
La musica era già accesa sotto (`AudioMgr.intro`, giro 430), al volume del menu.

## Cosa cambia
- `src/19-app-root.jsx`: gli effetti non partono più, né al primo avvio né da «Rivedi intro» (stesso componente). La musica non è toccata.
- Ritirata: `window.__CPM_NO_G2997 = true` riporta i suoni di prima.

## Guardiano
`npm run musica-avvio-430`, aggiunto anche alla riga `src/19-` della MAPPA:
- punto 4, «Rivedi intro»: la stessa musica continua a 0,165 e fino al secondo 12 del filmato partono 0 suoni nuovi;
- punto 8, primo avvio vero (Home, creazione, filmato): 0 altri suoni; col rosso `__CPM_NO_G2997` ne partono 9.

## Controlli
Verdi: musica-avvio-430, apertura-2995, intro-2202, audio-avvio-427, primo-avvio-401, mappa-unica, design-system, tema-unico, test:logic, save-compat.
Non girati: gate completo e partita-vera (partita non toccata).

## Fuori ambito
L'apertura 3D di prima (solo con `__CPM_NO_G2995`) conserva i suoi suoni. La guida iniziale è del thread «Migliorare suoni e musiche del gioco».
