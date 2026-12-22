# Giro 1392 · PO-1619 — lo spogliatoio commenta solo cio' che l'eroe ha fatto

**Richiesta (coordinatore 22/12):** «testi contro fatti» su messaggi e chat dei compagni.

## Difetti trovati (voce «Nello spogliatoio» della Home, `mateEcho` in src/18)
1. **Gara non giocata commentata come giocata.** L'ultima voce di `matchHistory` puo' essere una gara della squadra senza
   l'eroe (`squalificato`, `nonConvocato`, `svincolato`, voto nullo): nelle carriere di prova 18 squalifiche e 246 settimane
   da svincolato. Il mentore diceva «Non hai segnato, ma hai fatto girare la squadra», il rivale «Serviva di più. Anche da te».
   Ora con l'ultima gara non giocata nessun compagno parla (nessun testo nuovo). Verificato sui dati delle carriere vere:
   0 gare su 1105 hanno voto nullo senza uno di quei segni, quindi una gara giocata ha sempre la sua voce.
2. **Fascia tolta.** Il mister toglie la fascia (fiducia < 40 o lista trasferimenti, src/18) ma l'«Ex Capitano» resta tale
   fino al prossimo caricamento e diceva «La fascia l'ho lasciata alla persona giusta. Continua a meritartela.». La riga ora
   esce solo se l'eroe ha la fascia.

## Guardiano
`npm run voci-1392` (carriera vera, voce calcolata sullo stato vero con l'ultima gara ritoccata; gancio solo-banco
`__CPM_CAREER.mateEcho1392`). Verde: A nessuna voce da squalificato · B niente fascia senza fascia · C fascia col capitano ·
D gara vinta senza gol ancora commentata. Rosso `__CPM_NO_G1392`: A e B tornano.
Verdi anche `test:logic` (81), `save-compat`, `voci-1391`. Non girati gate completo e partita-vera (motore non toccato).

## Guardati senza contraddizioni riproducibili
`fraseConvocazione190` (src/08: usa voto e gol veri, un infortunio o una squalifica hanno voto nullo), assegnazione
dell'ex capitano (src/08: solo se l'eroe ha la fascia), mentore sempre fra i piu' anziani della rosa.
