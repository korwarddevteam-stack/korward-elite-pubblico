# Giri 2238-2242 (PO-2465-2469): il dopo partita si legge in una scheda e si chiude con un tocco

Origine: Antonio 25/12 «Prendi spunto dal test critico e correggiamo / evolviamo il gioco», sezione C del test critico («il dopo partita
chiede 4 tocchi a ogni gara»). Base: main 5da2668d, 7.999.698.

## Che cosa c'era già (misurato)
Una partita vera a soli salienti, 360/375/412 px: quattro schede (PO-385), e «Salta» che dalla prima scheda salva e torna alla carriera con
UN tocco (PO-461). I quattro tocchi li faceva chi voleva sapere voto, posto in classifica e prossima partita: stavano nelle schede 2 e 4, e
«Salta» non diceva che saltava tutto. Le decisioni di Antonio su queste schermate (PO-385, 461, 488, 490) restano intatte.

## Che cosa cambia
- **2238 / PO-2465** (src/15, rosso `__CPM_NO_G2238`): nella scheda 1, sotto il risultato, fascia con il tuo voto, gol, assist, posto in classifica
  (o nel girone) e prossima partita (o il motivo se sei fuori). Stesse funzioni delle schede 2 e 4, nessun dato nuovo, niente si salva. Chi non
  è entrato vede solo posto e prossima. Il tasto dice «Salta tutto». Il voto della pagella si scrive con la virgola come nel resto della schermata.
- **2239 / PO-2466** (src/18, rosso `__CPM_NO_G2239`): la testata porta il nome della voce toccata nella barra: «Stagione» per Classifica,
  Calendario e Coppe, «Carriera» per Profilo e Nazionale. Le linguette sotto non cambiano.
- **2240 / PO-2467** (src/15, rosso `__CPM_NO_G2240`): «Tutte le statistiche» era amaranto su scuro, contrasto 1,9: ora oro, 8,8. A 360 px il
  quarto puntino finiva 4 px sotto «Torna alla Home»: ora 0.
- **2241 / PO-2468** (src/15, rosso `__CPM_NO_G2241`): dopo Coppa Nazionale e coppe europee la scheda 4 mostrava ancora gol e presenze «Prima di
  questa partita» (il difetto del PO-609, corretto allora solo in campionato). Ora i numeri comprendono la gara. In Nazionale non cambiano e
  la nota lo dice: «Gol e presenze col club · oggi in Nazionale: 1 gol».
- **2242 / PO-2469** (solo controlli): rassegna-200, 202 e 224 erano rossi anche sulla base, per lo strumento. Scenario 472 aggiornato da 3-1 a
  3-0 (stesso riquadro pieno); le righe dentro «Tutte le statistiche» chiuso non contano come testo coperto dal piede (202) e si leggono
  aprendolo (200); il braccio rosso 472 si giudica sul confronto col verde (almeno +0,04 schermi) perché la scheda, accorciata dal giro 2079,
  non supera più il tetto. Il tetto del verde resta 1,3.

## Misure
Scheda 1 a 360x640: 1,00 → 1,09 schermi (tetto 1,3). Nel caso lungo di rassegna-202: 1,06 → 1,21. A 375: 1,00 → 1,04. A 412: 1.
«Salta tutto»: un tocco, partita salvata (matchHistory 0 → 1), 0 errori di pagina.

## Controlli
- Guardiano nuovo `npm run breve-2238` (righe src/15 e src/18 della MAPPA): campionato, Coppa Nazionale, Coppa delle Nazioni a 360x640, testo normale
  e +30%. Verde; rosso cade su A, B, D ed E.
- Verdi: mappa-unica, test:logic, design-system, save-compat, coerenza-235 (titoli attesi aggiornati al 2239), avanti-1648, passo2-2080,
  tabellino-2079, rassegna-200, 202, 224, 232, fine-2007, partita-v2, fine-1304, partita-336.
- piede-1371: sulla 7.999.698 cadeva 3 volte su 4 per un errore di pagina in partita. Causa trovata, vedi in fondo.
- Dopo l'unione con la 7.999.701 rifatti: breve-2238 verde, mappa-unica, test:logic, piede-1371 (braccio verde).
- accessibilita-234: instabile. «☕ Sostieni il progetto» tagliato di 3-10 px col testo +30%, non sempre: sul ramo rosso 2 volte su 2, sulla base
  intatta verde 2 volte e rosso 1. Striscia della Home non toccata qui.
- Non girati: career-critical, partita-vera, gate completo (li gira il treno).

## Aperto
- Coppe europee: il conteggio di gol e presenze è letto dal codice (onMatchEnd li somma), non giocato nel guardiano.
- Sul telefono di Antonio: non posso confermarlo, la prova è nel browser a misura di telefono.

## L'errore in partita (chiuso, nessuna modifica nuova al gioco)
Testo esatto: `TypeError: Cannot read properties of undefined (reading 'position')`, nel ciclo del disegno, fase `hl_result`, minuto 32.
- **Punto:** src/12, camera del cross, `Math.atan2(m8.position.x-A.p.x, ...)`: col pallone in rete si leggeva la posizione del ricevente (`A.m8`) anche
  quando nella scena non ce n'era uno.
- **Storia:** introdotto dal giro 2134 (soglia da 7 a 10 u), tolto dal giro 2034 (`m8||...` nella condizione), online dalla 7.999.699. La 698 lo ha.
- **Dieci giri su Actions** (corsa 51712069320, sonda `errore-2242.mjs`, 20 partite per versione): 0 errori sulla 698 e 0 sulla 701. Non
  distinguono: il ramo si attiva solo se la camera del cross è viva col pallone in rete, e dipende dai tempi della macchina.
- **Prova mirata** (ricevente tolto a mano, sul banco): 703 com'è, 13 fotogrammi in quel punto e 0 errori. 703 con `__CPM_NO_G2034`, due
  partite: 2 fotogrammi e 2 errori, 4 fotogrammi e 4 errori, stessa riga. Sulla 698 il ramo quella volta non si è attivato (0 fotogrammi).
