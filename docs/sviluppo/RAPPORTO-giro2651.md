# Giri 2651-2652 · PO-2878/2879 · Home guidata, seconda parte

Richiesta di Antonio 25/12 11:53 («facilità di manovra, fruibilità, usabilità… molto semplice e guidata»); seguito dei giri 2544-2548.

## Prova da giocatore (384x758, tocchi veri, solo il tasto principale)
Undici situazioni, nessun blocco e zero errori di pagina: professionista, infortunato fino al rientro, svincolato vero (dalla chiusura della
stagione alla settimana 4), Nazionale, estate, apertura di stagione, fine stagione, ritiro, altri due campionati. Sonda di lavoro, non nel repo.

## Cosa cambia
- **2651** — rosso `__CPM_NO_G2651`. Nell'offerta di sponsor aperta in Home (anche quella dello scarpino) il titolo era scritto due volte: ora una.
  Da svincolato, vissuta la settimana, «Simula» stava accanto ad «Avanza settimana» e faceva la stessa cosa: resta un tasto solo.
  Il racconto «L'intesa con X» non ripete più il suo titolo.
  Se la partita è già giocata dal Calendario e la settimana è da vivere, il passo fatto sta davanti e non in mezzo.
- **2652** — rosso `__CPM_NO_G2652`. Stagione, Club e Carriera non dicevano come si va avanti. In cima una riga «Il prossimo passo» con le stesse
  parole del tasto della Home (`getContinuaState`, nessuna regola nuova) porta al tasto; da svincolato dice «Cerca una squadra» e porta
  all'Agente. Non c'è dove il comando c'è già: Calendario col suo «Gioca», Coppe e Nazionale col torneo in corso, durante il salto.

## Guardiano
`npm run passo-2652` (verde e rosso): tre salvataggi, 384x758 e 360x640 col testo 30, quattro schermate.

Verdi anche: home-2544, ridondanze-2549/2554, stagione-1290, club-1381, profilo-1293, scarpino-1016, svincolato-198/913/2100, schede-1369,
griglia-mobile, design-system, tema-unico, grafica-v2, salta-163, momento-194, home-199/2254, scelte-1253, barra-1939, test:logic, save-compat, mappa-unica.

## Invito del presidente (giro 2588, altro thread)
Provato in una unione temporanea col riquadro spostato subito dopo `{_corsa2544}`: a 384x758 il tasto della settimana sta a 289-361 e l'invito a
485-643; il brindisi si apre, si sceglie la frase e si torna in Home. La spostano loro nel loro ramo.

## Base
Ramo delle informazioni doppie (giri 2549-2558, punta 7cc8ed10) con main 7.999.713.

## Non girati
Gate completo e partita-vera (nessuna modifica alla partita): li gioca il treno.
