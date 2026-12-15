# Giro 950 · PO-963 + PO-969 — Coppa e cammino europeo restano al club vecchio

Ramo `claude/project-thread-5t5xli`, creato da main (7.999.322). GAME_VERSION, main e docs/governo non toccati.
Decisioni di Antonio del 14/12: 21:04 «Resta nel palmarès, non nel club» (PO-963) e 21:36 «Riparte dal club nuovo» (PO-969).

## Prima misura: il difetto c'è?

Sì. Sonda `tests/visual/cammini-950.mjs` (salvataggio `save-c177-s5w20`, cambio di stagione vero, poi settimana 20 di gennaio con la
Coppa Nazionale viva in semifinale dopo 2 vittorie), girata col comportamento di prima (`__CPM_NO_G950`, che è anche il braccio rosso):

| caso | prima (giro 725) | dopo |
|---|---|---|
| E1 eroe agli ottavi europei, firma per FC Rennese (4°, posto da Coppa dei Campioni) | gli ottavi conquistati col club vecchio diventano del club nuovo: girone del club vecchio (6 gare, 18 punti) dentro la campagna nuova | cammino vecchio archiviato al club vecchio; col Rennese ottavi della sua coppa, girone vuoto (0 punti) |
| E2 eroe eliminato nel girone col club vecchio, stessa firma | resta eliminato, campagna del club vecchio mostrata come sua | cammino vecchio archiviato; il Rennese è in Europa e l'eroe entra agli ottavi con lui |
| Coppa Nazionale (in E1 ed E2) | il club nuovo eredita le 2 vittorie del club vecchio | la coppa del club nuovo parte senza le gare del vecchio (o resta al vecchio se il nuovo è già fuori) |
| P1 PRESTITO (stessa situazione) | cammino che continua | invariato |

## Cosa cambia (solo `src/18-career-app.jsx`, firma di un trasferimento)

- Vale per i **trasferimenti** (non per i prestiti) da professionista, in qualunque settimana.
- **Europa**: la campagna del club vecchio (in corsa o già eliminata, mai una vinta) si chiude e va in `camminiLasciati950`
  (campo nuovo facoltativo, niente bump SAVE). Col club nuovo si segue il suo percorso con le regole che c'erano già: la coppa del
  suo piazzamento (giri 722/725, oppure il prestigio sui salvataggi vecchi); girone se non è cominciato, altrimenti ottavi.
- **Coppa Nazionale**: il cammino del club vecchio resta a lui (`camminiLasciati950`). Il turno da giocare è il primo con la settimana
  dopo quella corrente; il club nuovo ci arriva se ha vinto i turni prima: letto dal tabellone se c'è la sua gara, altrimenti
  giocato in modo deterministico (`simulateMatch` col seme del club e della stagione). Se è vivo giochi quel turno col club nuovo,
  altrimenti la coppa resta al club vecchio (scheda Coppe: «Cammino disputato con il …» + «↪ Lasciata col trasferimento»).
- Una **Coppa vinta** col club vecchio resta nel palmarès (il trofeo era già registrato col nome del club) e non riapre una
  seconda Coppa nella stessa stagione.
- Una pagina di diario per ogni cammino lasciato («La Coppa resta al …», «Il cammino europeo resta al …») e una riga nelle notizie.

## Cosa NON cambia

- **Prestito**: resta la decisione del 15/10 «Resta in coppa» (giro 23/245) e la campagna europea che segue (giro 725).
  Se vuoi la stessa regola anche per i prestiti è una tua scelta: oggi le due decisioni direbbero cose opposte.
- Mercato estivo prima del girone (giro 722) e rientro dal prestito (giro 717): invariati.
- Approssimazione già dichiarata nel 7.287 e non toccata: il gioco non simula il girone europeo degli altri club, quindi a girone
  cominciato il club nuovo qualificato entra sempre agli ottavi.
- La scheda Coppe non mostra il cammino europeo lasciato (sta nel diario e nel salvataggio); la Coppa Nazionale lasciata sì.

## Controlli

- `npm run cammini-950` (nuovo): verde 3/3 (E1, E2, P1) · rosso `__CPM_NO_G950` riproduce E1 ed E2, P1 invariato. Riga nella MAPPA
  (src/18), `npm run mappa-unica` verde.
- `npm run europa-725` verde + rosso · `europa-722` verde + rosso · `europa-717` verde + rosso · `coppa-662` verde + rosso ·
  `coppa-prestito-245` verde + rosso.
- `npm run test:logic` 51/51 · `npm run save-compat` 15/15 · `npm run career-critical` verde (uscita 0, 26 ✅, nessun ❌).
- Non girati qui: gate 14/14 e guardiani di partita (motore e partita non toccati); li giudica il treno.

## Resta aperto

- Prestito a gennaio: regola diversa dal trasferimento (vedi sopra), decisione tua se allinearla.
- Il cammino europeo lasciato non ha una riga nella scheda Coppe: se lo vuoi vedere lì è un piccolo giro di grafica.
