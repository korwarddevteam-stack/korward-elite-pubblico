# Giro 1085 · PO-1315 (numero provvisorio) · Il pullman arriva a uno stadio diverso, senza omini neri

Richiesta di Antonio (18/12) sulla scena del pullman in trasferta: lo stadio è «sempre uguale» e ci sono «omini neri disegnati nel pullman».
Modello: Opus (scena 3D).

## Causa (misurata sul codice e in foto)
- La facciata era una sola (pilastri e gallerie, alta 20, raggio 62) per ogni avversario: cambiavano solo il colore della fascia e l'insegna.
- Nei finestrini c'erano 27-28 sagome nere disegnate sulla tela (teste e spalle, alcune con le cuffie) più l'autista nel parabrezza.

## Cosa cambia (src/16, `facciata1315`, `_g1315`)
- **La facciata viene dalla scheda dello stadio vero dell'avversario** (`stadiumConfigFor`, src/10: tipologia, modernità, capienza, torri). Sei stili: classico (quello di prima) · mattoni (archi, cornice, frontone, quattro torri) · catino (cemento a costoloni, torri alte) · arena (cuscini luminosi nel colore di casa, anello acceso, niente torri) · vetro (vetrata, fascia LED) · borgo (intonaco basso, tralicci). Altezza 13-26 m e raggio dalla capienza.
- **Finestrini senza persone**: poggiatesta col coprisedile nel colore del club, tendine, luci di cortesia; al posto dell'autista il sedile vuoto.
- Insegna, pullman, tifosi, tempi e «Salta» invariati.

## Misure
- Censimento sui 252 club professionistici: catino 87 · vetro 54 · arena 48 · classico 37 · mattoni 26 (nessuno sopra il 35%), 70 altezze diverse. Prima: 1 stile.
- Banco (412x915): tre avversari di stile diverso mostrano lo stile della loro scheda; sagome nei finestrini 0 (prima 27-28 per scena).
- Foto: `pullman-prima-dopo.jpg` (prima Torino, poi Torino/Monaco/Croydon/Borgo dopo), `finestrini-prima-dopo.jpg`.

## Controlli
- Guardiano nuovo `npm run pullman-1315` (verde + rosso `__CPM_NO_G1315`): PASS. Token nella riga di src/16 della MAPPA.
- `pullman-1020` PASS (verde e rosso), `test:logic` verde, `mappa-unica` verde, build-src + check-src ok.

## Non fatto (proposta per Antonio, di giorno)
I viaggi in aereo per le trasferte lontane (Coppa Europa): è una scena nuova, la propongo come scheda e non la faccio senza il tuo sì.
Voce nuova: «trasferta in aereo per le coppe europee» (da numerare).
