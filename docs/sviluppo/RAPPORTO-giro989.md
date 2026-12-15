# Giro 989 · PO-1190 — l'eroe nelle partite Primavera simulate

**Richiesta di Antonio (15/12):** «Se simulo le partite in primavera, il mio eroe è davvero molto scarso, non segna quasi mai, 0 assist.
Puoi verificare un po' se si può bilanciare?» (nella sua foto: 7 partite, 1 gol, 0 assist).

## Misura prima (`tests/visual/misura-989.mjs`, 200 gare per OVR, stessi semi)

Percorso vero di Simula/Avanza: `simulateMatch {motore, giocatore}` + `_pSimStats` + `votoSimEroe`. Eroe attaccante 17 anni,
club Primavera di metà classifica (FC Granata Primavera, p58), avversari tutta la lega a turno. Confronto: i due attaccanti
compagni (H9/H10) nella pagella del motore.

| OVR | gol eroe | assist eroe | voto | gol / assist di un attaccante compagno |
|---|---|---|---|---|
| 55 | 0,055 | 0,055 | 6,54 | 0,37 / 0,34 |
| 60 | 0,115 | 0,080 | 6,60 | 0,34 / 0,36 |
| 65 | 0,170 | 0,130 | 6,64 | 0,31 / 0,31 |
| 70 | 0,195 | 0,175 | 6,73 | 0,32 / 0,34 |
| 75 | 0,305 | 0,170 | 6,58 | 0,31 / 0,36 |

L'eroe era sempre titolare (quota 1,00): il problema non è il mister. Il protagonista, più forte del suo club, valeva **la metà
di un attaccante gregario**. La foto di Antonio (1 gol in 7 a OVR ~65) è esattamente la media misurata (0,17 × 7 = 1,2).

## Causa

`_pSimStats` (src/10) usa una curva tarata sui professionisti: zero a OVR 48, pendenza 1/55, e dal giro 78 −0,05 sotto OVR 76
per il Finalizzatore/eroe neutro. In Primavera gli OVR stanno a 55-70, quindi λ-gol 0,08-0,22 e λ-assist 0,09-0,29, poi
tagliati dai gol veri della squadra (`min`). Il gol dell'eroe era anche slegato dal punteggio (sorteggio a parte).

## Correzione (rosso `__CPM_NO_G989`)

Solo Primavera (`giocatore.proStatus === 'u18'`): `simulateMatch` passa la forza del club (`prim989`, non enumerabile: la forma del
risultato non cambia) e `_pSimStats` assegna **ogni gol della squadra** all'eroe con probabilità pG e a **ogni altro gol** un assist
dell'eroe con probabilità pA, per la quota di minuti:

- pG = 0,28 + 0,008 × (OVR − forza club), fra 0,15 e 0,36
- pA = 0,28 + 0,006 × (OVR − forza club), fra 0,15 e 0,28

Alla pari col club l'eroe segna come un attaccante della squadra; più forte, di più. Se la squadra non segna, lui non segna.
Professionisti, risultati delle partite e classifiche: invariati (verificato dal guardiano, stessi punteggi nei due bracci).

## Dopo

| OVR | gol eroe | assist eroe | coinvolto (gol o assist) | voto |
|---|---|---|---|---|
| 55 | 0,265 | 0,215 | 37% | 6,78 |
| 60 | 0,305 | 0,185 | 39% | 6,79 |
| 65 | 0,345 | 0,170 | 39% | 6,79 |
| 70 | 0,355 | 0,205 | 43% | 6,86 |
| 75 | 0,475 | 0,260 | 51% | 6,74 |

Stagione da ~26 gare a OVR 65: circa 9 gol e 4-5 assist (prima 4 e 3).

**Primavera 2** (club p32, eroe 23-43 punti sopra il club): prima 0,07-0,36 gol, voto 6,70-6,87 → dopo 0,45-0,54 gol, 0,27-0,32
assist, voto 6,92-7,13. I tetti 0,36/0,28 servono qui: con 0,45/0,40 il voto medio arrivava a 7,2.

⚠️ Il voto simulato sale di ~0,15-0,25 (più gol = più voto, scala della pagella). Dal vivo in Primavera era misurato 6,60
(giro 156, pilota automatico): ora la simulata sta poco sopra. Se Antonio la trova troppo generosa si può togliere in Primavera
il +0,3 del giro 310 (deciso quando l'eroe simulato non segnava), ma è una sua decisione.

## Controlli

- `npm run primavera-989` (nuovo guardiano, verde + rosso): verde ✅; con `CPM_NO_G989=1` esce 1 (OVR 65: 0,133 gol).
- `test:logic` 51/51 ✅ · `save-compat` 15/15 ✅ · `sim-motore` ✅.
- `bilancio-310`: 12/13, il braccio «A rosso» fallisce **identico su main** (preesistente, non toccato).
- `sim-g158`: G2a rosso **identico su main** (base del voto ≠ pagella in 840/840 casi: è il +0,3 del giro 310 che il guardiano non
  conosce; preesistente). G1 invariato.
- Non girati: `career-critical` (lungo, da lasciare al trenino), gate 14/14 (il motore della partita non è toccato).
- GAME_VERSION non toccata (la mette il treno).

Voce nuova: nessuna. Il nuovo guardiano `primavera-989` non ha ancora una riga nella MAPPA.
