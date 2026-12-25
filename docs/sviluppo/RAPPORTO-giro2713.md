# Giro 2713 · PO-2940 — la fascia diagonale della maglia va dritta dalla spalla al fianco

**Richiesta:** «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Sulle maglie con la fascia diagonale la fascia partiva dal collo, scendeva quasi verticale e faceva un gomito a metà petto, coi bordi ondulati. Si vedeva
alla distanza vera in infermeria, spogliatoio, scuola calcio e partita.

**Causa.** Era uno spicchio d'angolo attorno al busto che girava con la quota: in cima lo spicchio cade vicino all'asse del collo.

**Correzione** (`src/12`, `_FASCIA2713` nel motivo della maglia). Una striscia dritta larga 10,5 cm, dalla spalla destra al fianco sinistro, tagliata dal giro manica;
davanti e dietro si incontrano sulla spalla e sul fianco. Nessun programma grafico in più, nessuna trama in più. Rosso `__CPM_NO_G2713`.

| | prima | dopo |
|---|---|---|
| scarto massimo di un bordo dalla retta, davanti | 18,7 mm | 0,7 mm |
| idem, dietro | 7,1 mm | 0,7 mm |
| centro della fascia in cima, dal centro del collo | 4,1 cm | 12,3 cm |

**Guardiano:** `npm run fascia-2713` (verde + rosso), nella riga src/12-13 della MAPPA.

**Rifatti e verdi:** mappa-unica, stemma-righe-2455, maglia-scene-2451, stoffa-1741, cerchi-2026, manica-1843, orlo-2049, colletto-2088, colletto-1835, fianco-2454, maniche-1799,
stemma-1838, sponsor-1925, maniche-2014; orlo-1793 rosso in parallelo (6,67 cm² sui corpi leggeri), verde da solo (2,73).
**Non girati:** gate, partita-vera, sentinelle, spalle-146, pelle-240 (al treno).
**Limiti:** le maglie dipinte a trama (telefoni senza WebGL2) tengono il disegno di prima.

**Provati e scartati nello stesso giro:** puntini sull'avambraccio sotto la manica corta (lo scarto di profondità attuale è quello giusto: toglierlo fa bucare la maglia dalla pelle)
e schegge scure sulle pieghe di gomiti e ginocchia (circa 200 pixel in 32 primi piani ravvicinatissimi: alla distanza vera non si vedono).

![prima e dopo](giro2713-prima-dopo.jpg)
