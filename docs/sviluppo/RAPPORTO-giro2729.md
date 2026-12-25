# Giri 2729-2731 · PO-2956/2957/2958 · Settimana normale da professionista

Richiesta: dal fischio finale al calcio d'inizio dopo, togliere i passaggi che non danno una scelta né un'emozione, senza eliminare funzioni.

## Misura di partenza (giocatore automatico, 384x758, professionista, stagione 2)
- Quattro giornate di campionato giocate per intero: 9, 10, 9 e 10 tocchi, altrettante schermate.
- Settimane 12-18 di fila: cinque finestre con un tasto solo (cambio di clima ×2, il progetto del club, lo spogliatoio, vita privata).
- Dopo la gara della Nazionale restava solo «Avanza Settimana».

## Cosa cambia
- **2729** «Il progetto del club», «Cambio di clima» e «Il mondo fuori» sono notizie senza scelta: una riga in cima alla Home (titolo, effetto, racconto al
  tocco) per tutta la settimana, una notizia a settimana. Stesso effetto, stesso registro; il progetto del club ora va anche nel diario.
- **2730** Dopo una partita GIOCATA la settimana nuova parte da sola dopo 1,5 s. Se si apre un'altra finestra (intervista, verifica, procuratore)
  riparte quando si chiude. Un tocco la ferma. Dopo una partita simulata non parte; prime tre settimane della carriera escluse.
- **2731** Dopo la gara della Nazionale, se non c'è altro da giocare, la settimana passa da sola.

## Cosa NON cambia, per decisione di Antonio o perché è un'emozione
Le quattro schede del dopo partita (c'è già «Salta tutto»), le due strade della pre-partita, formazioni e ingresso sempre visibili, intervista, vita privata,
spogliatoio, «La tua storia», verdetti, sorprese, presidente, curva.

## Controllo
`npm run settimana-2729` (verde e rosso `__CPM_NO_G2729/2730/2731`). Sotto `?cpmtest=1` spento salvo `__CPM_G2729`, perché le sonde vecchie leggono i riquadri.

## Misura prima e dopo (384×758, stesso salvataggio)
- Tocchi dal fischio finale al calcio d'inizio dopo: prima 9, 10, 9, 10; dopo 7, 9 e 8. (Nel registro del bot la riga «VIVI LA SETTIMANA» e' l'attesa di 2,6 s: la settimana parte prima che tocchi.) Le settimane non sono identiche: restano le scelte vere (patto col mister, impulsi).
- Settimane 12-18: finestre con un tasto solo da 5 a 2 (spogliatoio e vita privata, lasciate apposta).
- Attesa: 1,5 s di pausa prima della partenza automatica, al posto di un tocco.

## Prove
Verdi: settimana-2729 (rosso che cade), passaggi-2391 (rosso che cade), popup-224, popup-224b, settimana-1265, home-2544, salto-1100, finestre-2164, passo-2652, momenti-2457, design-system, tema-unico, mappa-unica, test:logic, save-compat.
Riparati: passaggi-2391 B leggeva «settimana 27 di» dalla testata, testo tolto dai giri 2549-2554, ora legge il salvataggio; flussi-115 «pre-2» da PC cercava la schermata tolta dal giro 2653 (su GitHub 53 su 54, 1 non giudicato).
Non girati: gate completo, partita-vera.
