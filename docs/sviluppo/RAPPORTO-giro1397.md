# Giro 1397 — ripetizioni dei testi nella settimana (misura) + «Mi manca la tua fisico»

Richiesta del coordinatore (23/12 00:15): quanto spesso torna la stessa cosa dentro una stagione (domande, notizie, messaggi dei
compagni, eventi della settimana, cronaca) e correggere le ripetizioni che un giocatore nota davvero.

## Misura
Sonda `tests/visual/misura-ripetizioni-1397.mjs` (base: sonda del morale 1396): carriere vere coi gestori veri, il testo visibile
dopo ogni passo, le notizie nuove, e il **giocatore che risponde**: a ogni finestra aperta clicca il primo pulsante. Senza
questo le card che si chiudono solo col loro pulsante (spogliatoio, esonero) tornano ogni settimana e sembrano ripetizioni: la
prima corsa ne contava 12-23 a stagione, tutte false.

Tre carriere per tre stagioni (buona p74, male p52, panca p86):
- notizie: 22-40 righe nuove a stagione, una sola ripetuta («Sosta di settimana N: il CT non ti convoca», 2-3 volte: fatto vero);
- eventi della settimana, spogliatoio, mister: nessuna ripetizione dentro la stagione una volta risposto;
- domande delle interviste: gia' senza ripetizioni (memoria di stagione del giro 183);
- tornano solo cose vere: avversario di andata e ritorno, partite del girone, etichette di gara (derby, zona retrocessione).
- restano in pagina finche' non si sceglie (non e' ripetizione): «Lo shooting nella settimana sbagliata», gli archi dell'esordiente.

## Corretto
La richiesta del mister al panchinaro diceva «Mi manca la tua fisico / dribbling / posizionamento / tiro / passaggio»: articolo
accordato alla dote (`tuaDote1397`, src/17; `benchView` in src/18 restituisce `weakTxt`). Rosso `__CPM_NO_G1397`.
Guardiano `npm run voci-1397`: verde 8 doti su 8 giuste; rosso torna «la tua fisico».

La cronaca e' nel giro 1398.
