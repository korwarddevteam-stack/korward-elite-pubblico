# Giri 2633-2634 · PO-2860/2861 — il colloquio col mister e lo spogliatoio parlano della tua carriera

**Richiesta** (Antonio, 25/12): «I player non devono stufarsi mai di giocare, deve essere una sorpresa continua». Blocco 2631-2635: la settimana dalla terza stagione in poi.

**Misura prima** (sonda `misura-2393.mjs`, handler veri, nove stagioni, due carriere, un seme): la scelta che torna di più è la verifica trimestrale del mister
(32-35 volte, 15-20 risposte diverse in tutto); poi quattro momenti di spogliatoio (fino a 8 volte l'uno).

**Cosa cambia**
- 2633 (`COLLOQUI_2633`, `colloquio2633`, src/17): dalla terza stagione da professionista battuta e tre risposte nascono da un fatto vero, 16 argomenti: gol contro
  l'anno prima alla stessa settimana, striscia, digiuno, voti in salita o in discesa, classifica, assist, precedente col prossimo avversario, il più piccolo della
  rosa, età, coppa vinta, primo anno, anni nel club, quello che gli avevi risposto anni prima (solo se il mister è lo stesso). Un argomento non torna prima di due
  stagioni. Col mister freddo, o senza fatti, il mazzo di sempre. Memoria additiva `rev2633`, nessun bump di SAVE. Rosso `__CPM_NO_G2633`.
- 2634 (`SPOGLIATOIO_2634`, `momenti2634`, src/03): 23 momenti legati a fatti veri, ognuno una volta sola in carriera, davanti al mazzo di sempre. Stessa finestra,
  stessa frequenza (12 %). Rosso `__CPM_NO_G2634`.
- Tolta l'etichetta «Un ricordo che torna» sopra i ricordi (giro 2631): il testo lo racconta già.

**Misura dopo** (stesse carriere, con 18 dei 23 momenti): risposte diverse al mister 20 → 30 su 34 e 15 → 29 su 32; settimane con una scelta mai vista 164 → 174 su 258 e 154 → 168 su 249.
Un seme per carriera: indica la direzione, non una media.

**Controlli verdi**: colloqui-2633 (rosso: cadono A e D), storia-2631, memoria-2393, regia-2593, mister-2263, mister-1248, momento-173, voci-1393, verifica-mister-421,
coach-review-variety, impulsi-contesto, eta-352, salto-1100, save-compat, career-critical, test:logic, mappa-unica, audit-copyright.
`verifica-mister-421` giudica il mazzo: ora spegne il 2633, che lo precede. **Non girati**: gate 14/14, partita-vera, sentinelle, griglia-mobile.

**Resta**: «si allena un'ora in più» può ancora tornare quando i momenti col fatto sono finiti.
