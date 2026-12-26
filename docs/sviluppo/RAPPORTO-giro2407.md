# Giro 2407 (PO-2634): la presa a terra sul tiro debole

Richiesta: «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; «spingi più che puoi!».

Prima: «Tiro debole, para comodo» finiva nella stessa presa al petto del tiro centrale, col pallone a quota 1,3-1,6.
Ora (rosso `__CPM_NO_G2407`): il pallone parte piano (circa 7 u/s) e rasoterra, il portiere fa un passo verso di lui (1,3 u), si china, lo raccoglie con due mani a quota 0,4 e in 0,6 s lo porta al petto (1,2). Solo con quella frase, su tiro (non cross, pallonetti, piazzati) e con almeno 4,2 u fra pallone e portiere: da piu' vicino resta la presa di prima.
Animazione gia' presente nel gioco (la raccolta del giro 1687), nessun file nuovo.

## Controlli
- Nuovo `npm run terra-2407` (MAPPA, riga di src/12), gi67 e gi72 verdi, rosso preso a quota 1,48.
- Gancio di solo collaudo `__CPM_SEME_TX` (src/15, attivo solo sotto `?cpmtest=1`): sceglie la frase dell'esito.
- Non provato in una partita vera: li' la frase esce una volta su sei.
