# Giro 2595 · PO-2822 — Le prime volte (prime quattro stagioni)

**Perché.** Gli eventi rari (giro 2594) escono dalla terza stagione, in prova quasi sempre dalla quinta: chi comincia non aveva sorprese sue.

**Cosa cambia.** 13 «prime volte» in `PRIME_2595` (src/03), ognuna nata da un fatto vero letto dalle gare: primo gol, prima presenza e primo gol con la prima squadra, debutto e primo gol da professionista, derby, doppietta, gol decisivo, assist, tre gare di fila in gol, batosta, voto da 8, un anno dopo. La prima busta paga (`wi_es_busta`) c'era già ma usciva solo se la pescava il caso: ora arriva sempre.

**Regole.** Stagioni 1-4, Primavera compresa; una volta sola; mai due in 5 settimane (busta paga: 3; con «Vai al prossimo momento»: 14); mai da infortunato. Prendono il posto della scelta della settimana: nessuna finestra in più, nessuna scena 3D nuova. Se l'elenco delle gare non copre la carriera (salvataggio vecchio) non si dice «primo». L'elenco si svuota a ogni stagione: debutto e primo gol da professionista si leggono solo nel primo anno. Chi sale a stagione in corso non li vede.

**Misura** (`CPM_U18=1 node misura-2593.mjs 4 <0|1> <seme>`, dalla Primavera, robot che simula le gare):

| prova | prime volte | settimane con 4+ finestre | settimane senza niente (su 152) |
|---|---|---|---|
| club piccolo, seme 1 | 6 | 6 (senza le novità 7) | 28 (26) |
| club piccolo, seme 2 | 4 | 5 | 33 |
| club grande, seme 1 | 8 | 5 (4) | 32 (42) |
| club grande, seme 2 | 7 | 5 | 34 |

Le differenze fra i due bracci sono dell'ordine del caso: non dimostrano un miglioramento delle settimane vuote. La prima esce alla settimana 3. Le prove con «senza» sono una per club.

**Trappola della sonda.** Il primo contratto da professionista scade dopo due stagioni: da svincolato il calendario è vuoto e i numeri della terza e quarta stagione erano falsi. Ora la sonda allunga il contratto al passaggio.

**Rosso** `__CPM_NO_G2595`. **Guardiano** `npm run prime-2595` (verde + rosso). Non provato su un telefono vero.
