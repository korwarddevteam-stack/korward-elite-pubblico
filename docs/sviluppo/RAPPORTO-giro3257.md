# Giro 3257 · PO-3484 — Allo scadere del velo si guardano tutti i visi vicini

Richiesta: Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!». Difetto trovato dal thread «Far comparire
prima le scene 3D» (giro 3271): autografi si apriva al tetto dei 10 s con sei-otto tifosi col viso del pacchetto.

## Causa (misurata sul percorso vero: Home 20 s, processore x2, sito `dist-web`)

1. La proroga del giro 3227 (velo fino a 20 s) guardava solo i tre visi più grandi.
2. Se al tetto la scena stava ancora preparando i corpi (`_TIENI1521`), il velo si alzava senza guardare nessun viso.

## Correzione (`src/16`, `_tiene3227`)

Al tetto il velo aspetta ogni viso alto almeno 26 punti e i corpi ancora in preparazione. Limite invariato: due volte il tetto.
Rosso `__CPM_NO_G3257`.

## Prima e dopo

| scena | prima | dopo |
|---|---|---|
| murale | 17,1 s, 3 visi provvisori (31 punti) | 24,7 s, 0 |
| autografi (tifosi mai preparati) | 13,5 s, 6 visi | 24 s, 5 visi |
| parata | 20,7 s | 21,1 s |
| ritiro | 14,8 s, 0 | 14,6 s, 0 |
| spogliatoio | 13,3 s, 0 | 13,5 s, 0 |
| matrimonio | 15,8 s, 3 visi da 19-21 punti | uguale |

Limiti:
- Sugli autografi col telefono x2 il limite dei 20 s non basta se nessun tifoso è stato preparato. La prova apre la
  scena con un club diverso da quello della carriera: nel gioco la Home prepara quei tifosi prima (giro 2715), quindi
  è il caso peggiore, non quello normale.
- Il prezzo è un'attesa più lunga (murale +7,6 s) solo quando i visi non sono pronti.
- Tempi del banco, non del telefono di Antonio. Vacanza non misurata (la sonda non l'ha aperta).

## Controlli

Nuovo `npm run visi-vicini-3257` (circa 35 s, verde e rosso), nella riga di `src/16` della mappa.
Verdi anche viso-sempre-3227, chi-conta-3228, attesa-piena-3225, volti-casa-3013, parata-1074, ritiro-489, autografi-tutti-3222,
mappa-unica.
Non girati: gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
