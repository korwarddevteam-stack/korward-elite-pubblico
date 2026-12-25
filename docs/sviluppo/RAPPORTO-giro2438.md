# Giro 2438 · PO-2665 — L'età si sente a fine carriera

**Scelta di Antonio** (scheda, 25/12 09:29 Roma): «Sì, leggero, dai 33 anni» — «Cali un po' prima e ogni estate scegli come gestirlo, per esempio meno minuti o un ruolo più arretrato.»

## Causa misurata
Il calo vive in `weeklyGrowthFields` (src/18): dai 31 anni, ogni settimana, probabilità di perdere un punto 0,22 · 0,30 (33-34) · 0,35 (35+) (giro 69, PO-156). Misurato con l'handler vero, 40 carriere, eroe da 93: **93 a 31 · 89 a 34 · 84 a 37 · 81 a 39** (≈1,5 punti a stagione). Coerente con la carriera di prova del thread «Trovare errori giocando carriere intere» (93 · 90 · 86 · 80).

## Cosa cambia
- `caloEta2438(age)` (src/06): dai 33 anni probabilità 0,48 · 0,58 (35-36) · 0,68 (37+). Sotto i 33 nulla cambia.
- Card «La tua stagione fisica» (PO-439, già esistente dai 30 anni, settimane 1-4 di ogni stagione): nessuna seconda scheda. Dai 33 anni dice «il corpo comincia a chiedere il conto»; quarto piano **«Qualche metro più indietro»**: calo −25%, ma a calare sono tiro, dribbling e corsa; ogni tanto +1 su posizione o passaggio. È solo una scelta del giocatore: la posizione scritta resta «Attaccante» (scene e highlight invariati).
- Il calo è una probabilità per settimana: una carriera già iniziata non ha salti al caricamento. Nessun campo nuovo, nessun bump SAVE.

## Misure (eta-2438, 40 carriere, OVR mediano a fine stagione)
| età | prima | dopo | intensa | minuti | tecnica | arretrato |
|---|---|---|---|---|---|---|
| 31 | 93 | 93 | 93 | 93 | 94 | 93 |
| 34 | 89 | 88 | 90 | 88 | 90 | 90 |
| 37 | 84 | 79 | 86 | 81 | 83 | 81 |
| 39 | 81 | 73 | 83 | 76 | 78 | 76 |
(piani misurati su 20 carriere.) Carriera vera (carriere-intere-1245, profilo veterano da 76, seme 3, 10 stagioni): 80 a 33 · 78 a 34 · 71 a 37 · 66 a 39, 0 difetti. Non posso confrontarla con lo stesso profilo prima della modifica (braccio rosso non girato su quella sonda).

## Controlli
- Guardiano nuovo `npm run eta-2438`: verde ✅, rosso `CPM_NO_G2438=1` ❌ come atteso (34→89, 37→84, 39→82). Riga nella MAPPA src/0[0-8].
- `fisico-439` verde e rosso (aggiornato: la card ha 4 piani).
- test:logic 81/0 · save-compat 15/0 · mappa-unica verde.
- Non girati qui: gate completo, career-critical, partita-vera (al trenino su Actions).

## Aperto
- Le bande del guardiano sono tarate sul banco (stanchezza fissa 35, voto 6,9): in carriera vera i numeri assoluti dipendono dal livello di partenza.
