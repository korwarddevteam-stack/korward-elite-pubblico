# Giro 1398 — la seconda voce della cronaca si ripeteva

## Misura (8 partite vere, sonda misura-cronaca-1354)
La seconda voce (🎧 commento tecnico) dice ~20 frasi a partita, scelte per zona da `COMMENTO_TECNICO` (src/04): 6 frasi per zona,
36 in tutto. Prima: 31 frasi diverse in 8 partite, la stessa fino a 10 volte, 15 volte la stessa frase due volte nella stessa
partita. Su una stagione da 38 gare ogni frase tornerebbe ~21 volte. La memoria della 7.882 vale solo dentro la partita: il
mazzo era troppo corto, quindi testi nuovi (la rotazione da sola non bastava).

## Corretto
61 frasi nuove (10 per zona, 11 per l'area): neutre, senza dare per accaduto un gesto; quelle che lo nominano portano `se` come le
altre (regola 7.885). Rosso `__CPM_NO_G1398` prima del caricamento: restano le 6.

Dopo (stesse 8 partite): 68 frasi diverse, massimo 5 ripetizioni in 8 partite (media 2,4), **0** doppie nella stessa partita.
Stima su una stagione: ~8 volte la stessa frase invece di ~21. Le righe di cronaca con i nomi («X allarga troppo: la palla esce»)
sono modelli di evento e restano.

Leva non toccata, da decidere: la seconda voce parla una riga su tre (~20 volte a partita); a una su quattro la stagione scende a ~6.

Guardiano `npm run commento-1398` (pagina vera): 16+ frasi per zona, 12+ neutre, niente doppioni, gesti noti, stima < 9; rosso 6
per zona. Anche verdi: righe-899, audit-copyright. match-sequence: vedi sotto.

match-sequence: la prima corsa con le modifiche ha detto «CIECO: 1 confronti senza abbastanza righe» (non giudicato, non rosso);
su HEAD senza modifiche verde; la seconda corsa con le modifiche e' stata interrotta da un riavvio della sessione. Da far girare al
treno. Il mazzo piu' lungo non cambia quante righe escono ne' quando: cambia solo quale frase dice la seconda voce.
