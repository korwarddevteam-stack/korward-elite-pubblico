# RAPPORTO giro 1556 — conferenza stampa e interviste contro i fatti

Seguito del 1555 (blocco 1555-1559). Stessa sonda `misura-fine-1555.mjs`: lette tutte le conferenze stampa del dopo-partita e
le interviste della settimana comparse in 31 partite di 6 carriere (prima e dopo il 1555), domanda, rilancio e articolo
«Domani in edicola», accanto a risultato, voto, gol, classifica e ultime 5.

## Frase fuori luogo trovata e corretta
**Il rilancio dell'intervista della settimana parlava della «partita di oggi».** Intervista settimanale sui social (Cittadino,
settimana 4, nessuna gara quel giorno), il giornalista incalza «Una risposta più personale: cosa ti è piaciuto di te oggi?» e le
risposte dicono «ho fatto le cose semplici per novanta minuti». Causa: il rilancio (`rilancio24`, src/07) si sceglie per tono;
i filtri del 222/1024 guardano solo l'esito di una gara o il campionato non iniziato. Ora la conferenza della settimana
(`matchCtx==="weekly"`, src/18) passa un quarto argomento e il rilancio scarta le domande con «oggi», «stasera», «novanta minuti»,
«questa partita». Sui 90 rilanci possibili della settimana (3 toni × 30 semi): prima 12 fuori luogo, ora 0; dopo una partita
restano possibili.

## Controllato e giusto
Domande del dopo-partita coerenti col fatto: derby perso (Felsineo-Firenze, derby vero), porta inviolata dopo 1-0, sconfitta in
trasferta, ritiro punitivo e mister a rischio dopo 4 sconfitte in 5, rivale (etichetta di posta vera). Articoli «Domani in
edicola» col risultato giusto e il titolo del tono scelto.

## Guardiano
`npm run fine-1555`, braccio D nuovo (rilancio della settimana senza «oggi»). Verde 4/4; rosso `CPM_ROSSO=1` (`__CPM_NO_G1555`)
A, B, D rossi. `interviste-211`: la sua prova statica del punto 5 accetta il quarto argomento; verde 46/46 e i due rossi restano
rossi. `nessun-passato-1024` e `interviste-183` verdi, test:logic 81/81.

## Fuori ambito
«Il passaggio del girone ti basta per stasera» (rilancio europeo dopo una sconfitta che qualifica) resta: le gare europee sono di
sera. GAME_VERSION non toccato.
