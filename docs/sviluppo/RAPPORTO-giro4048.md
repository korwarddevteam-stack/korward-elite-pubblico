# Giro 4048 · PO-4275 — Provini meno severi

**Richiesta (Antonio, 31/12):** «il risultato dei provini è un po' troppo severo. Ci si ritrova sempre a giocare in primavera in squadre [deboli]… cerca di premiare un po' di più. Non deve essere facilissimo andare nel top club di Serie A in primavera, però nemmeno difficilissimo. È quasi improbabile che nel torneo dei provini faccia 10 gol.»

## Causa
Le offerte guardavano una sola soglia: gol×2 + voto medio×5 > 50 (servono circa 6 gol con media 7,8). Sotto la soglia arrivavano sempre le due Primavere PIÙ DEBOLI delle 36, qualunque fosse il torneo. Gli assist non contavano, benché i testi dicessero di sì.

## Cosa cambia (src/17)
- Punti = gol×2 + assist + voto medio×5. I punti decidono la zona della classifica delle 36 Primavere da cui escono le offerte (`CURVA4048`).
- Sempre tre offerte, ferme per lo stesso torneo. Da 34 punti mai le ultime quattro. Da 50 punti una delle prime cinque è sicura.
- Il club del padre resta in testa. Riepilogo, titolo e schermata delle offerte dicono quello che arriva davvero («c'è anche una grande», «anche di Primavera 1», «di Primavera 2»); traduzioni inglesi aggiunte.
- Nella schermata delle offerte il nome non ripete «Primavera» (la riga sotto dice già «Primavera 1/2»): tre club stanno a 360x640 senza scorrere.
- Le carriere già iniziate non cambiano: la regola vale solo quando si leggono le offerte dei provini.

## Prima e dopo, su 20 tornei giocati davvero
60 partite intere col pilota automatico (`misura-4048.mjs`): media 1,5 gol, 1,6 assist, voto 7,05; massimo 4 gol. Per ogni torneo, 500 nomi diversi.

| | Prima | Dopo |
|---|---|---|
| Tornei con almeno una grande (prime 5) | 0% | 14% |
| Tornei con almeno una Primavera 1 | 0% | 81% |
| Posto medio del club migliore, su 36 | 35° | 12° |

Per tipo di torneo: 1 gol e media 6,8 → Primavera 1 nell'82% dei casi, grande mai · 4 gol e media 7,3 → grande 20% · 4 gol, 1 assist e media 7,8 → 56% · 5 gol, 2 assist e media 7,9 → sempre.
Limite: gioca un pilota automatico, non una persona; non è misurato quanto segni in media un giocatore vero.

## Controlli
Nuovo guardiano `provini-4048` (verde + rosso `__CPM_NO_G4048`), nella mappa alla riga di src/17. `provini-201` e `provini-915` adeguati alla regola nuova (tre offerte sempre; il titolo «I club più forti ti vogliono» se e solo se c'è una delle prime cinque).
Verdi: provini-4048, 201, 915, torneo-provini-3770, primi-passi-3000, offerte-924, scelte-201, lingua-3410, figlio-850, casa-guida-3772, titolo-2752, provino-1641, provino-1642, test:logic, save-compat, design-system, career-critical, tripath, mappa-unica.
Rosso, identico anche sulla base senza questo giro: `volti-nuova-3017` (caso B, volti dal disco). Col testo grande a 360x640 `primi-passi-3000` ha un rosso nella creazione («la freccia cambia il volto»), anche questo identico sulla base; le offerte lì si leggono, la terza si scorre.
Non girati: gate completo delle 191 scene e partita-vera (il motore non è toccato).
