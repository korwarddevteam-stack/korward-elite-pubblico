# Giro 2760 · PO-2987 · «Vai al prossimo momento» è una freccia sempre in vista

**Richiesta** (Antonio, 25/12 22:27): «Il vai al prossimo momento deve essere in testa sempre agli eventi, oppure con una freccettina a destra […] per far capire che vai avanti nel tempo, in sovrapposizione.»

## Prima
Il tasto stava dentro la pagina, sotto «Da decidere» e la carta «Prossima»: a 384×758 non si vedeva senza scorrere, e nelle altre schede non c'era.

## Adesso
- Una freccia fissa a destra nella barra in basso, in tutte le schede. Sta accanto a «Gioca», non sopra la pagina: non copre nessun tasto.
- Accesa (oro, doppia freccia) dice dove arriva: «Sett. 18». Il tocco apre «Avanti nel tempo», che riporta le scelte rimaste in «Da decidere», quante partite simula e dove si ferma.
- In pausa (scura, due barrette) dice che cosa viene prima: «Prima gioca», «Prima rinnova», «Prima firma», «Prima avvia», «Prima scegli». Il tocco spiega il motivo e porta lì.
- Durante la corsa sparisce (ci sono i comandi della corsa).
- I consigli del gioco indicano la freccia.
- Forma e colori presi dal prototipo «Il filo», per rendere naturale il passaggio.

La logica delle fermate non cambia: stessi motivi, stessa conferma, stessi numeri.

## Codice
`src/18`: `_g2760`, `pausa2760`, `css2760`, `Freccia2760`, stato `_avanti2760`. Testi in `src/11` e `src/17`.
Sotto `?cpmtest=1` è spenta salvo `__CPM_G2760` (decine di sonde usano il tasto nella pagina). Rosso `__CPM_NO_G2760`.

## Prove
Guardiano `npm run freccia-2760`: sei casi (coppa, partita chiave, chiamata in prima squadra, svincolato, inizio stagione, settimana senza partita) su 384×758 e 360×640 col testo grande; verde e braccio rosso. Un bot ha giocato settimane vere con la freccia accesa, senza banco.
Non girati: gate completo e partita-vera (il motore non è toccato).

## Trovato strada facendo
- **«Il prossimo passo»** (Stagione, Club, Carriera): con «Da decidere» in cima portava in Home col tasto sotto la piega. Ora porta al tasto. `passo-2652` era rosso già sulla 7.999.722.
- **`guida-2655` a 384×758**: le lezioni «voto» e «avanti» nel gioco compaiono (foto della fine del provino). Il controllo aveva due debolezze: cercando un tasto che comincia per «Salta» poteva premere «Salta la guida», e il tetto di 700 s poteva finire a partita in corso su una macchina lenta. Corrette tutte e due; quale delle due abbia prodotto i due rossi segnalati non è confermato.
- **`indietro-1570`**: gira sul sito vero, quindi vede la freccia; cercava il tasto dal testo, ora anche dall'etichetta.
- `strisce-1433` e `ferma-salto` sono rossi uguali sulla 7.999.722: non toccati.
- **Fine partita col testo al 200% a 360 px**: il nome di chi segna usciva di pochi punti dal riquadro (`testo-grande-400`, rosso uguale sulla 7.999.722). Ora va a capo: rosso prima, verde dopo.
