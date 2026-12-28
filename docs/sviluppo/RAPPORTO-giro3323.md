# Giro 3323 · PO-3550 — abbraccio allo scambio di maglia

Antonio, 28/12: «Migliora l'abbraccio, sembrano manichini» · «Migliora l'abbraccio allo scambio di maglia».

## Cosa non andava (misurato, foto e filmati del banco)
- gomito sopra la testa dell'altro, avambraccio agganciato al collo; l'altro braccio aperto come un'ala;
- mani davanti o di lato al petto dell'altro (quota dietro il petto -0,15 u), una mano a 0,20 u dalla faccia dell'altro;
- busti dritti come assi, teste una contro l'altra.

## Cosa cambia (src/12, rosso `__CPM_NO_G3323`)
- `CHIAVI868.abbraccio868` riscritta: si arriva a braccia aperte, busto chino di poco (spine x0,85 della prima stesura), testa girata e di lato,
  ondeggio lento a tempi diversi, poi il busto torna su e le braccia scendono lungo i fianchi prima che la presa si sciolga.
- `_abbraccio1025` con `sc`: un braccio sopra la spalla (mano sulle scapole), uno sotto il braccio (mano in vita), due pacche, gomiti con poli
  verso il basso e di fuori; al distacco le mani scivolano giu' (7,9-8,2 s). `_mano3323`: palmo sulla schiena e dita quasi distese (`_palmo2583`),
  disfatto in testa al fotogramma da `_dis3323`.
- Col rosso A di braccia-1580 (`__CPM_NO_G1580`) torna anche l'abbraccio vecchio, perche' quel braccio vuole i bersagli del giro 1031.

## Misure
- abbraccio-3323 (nuovo): mani oltre il petto dell'altro min 0,046 (prima -0,027) · sotto la testa dell'altro min 0,176 (prima 0,031) ·
  faccia min 0,267 (prima 0,208) · velocita' mani 3,44 u/s. Rosso cade su S, A, F.
- Giudizio cieco (revisore che non sapeva quale fosse la nuova): la nuova vince 4 confronti su 4; difetti residui: braccio sopra la spalla
  ancora un po' orizzontale e rigido (corretto in parte abbassando la mano).
- Verdi coi loro rossi: scambio-1031, scambio-1025 (teste 0,2 dopo il ritocco del busto), abbraccio-1279, braccia-1580.
- Non girati: gate completo, partita-vera, catena completa (li fa il treno).

## Lezione
`__CPM_FROZEN` lascia girare il ciclo di disegno a tempo fermo: le pose scritte dopo il mixer si accumulano e nel filmato le mani salivano
davanti ai visi al distacco (anche nella versione di prima), cosa che nel gioco non succede. Filmati e foto si fanno col ciclo spento
(`__CPM_PAUSA1944`): sonde `abbraccio-3323-video.mjs` e `abbraccio-3323-foto.mjs`.

Filmati: /mnt/project-files/giri/3323/ (abbraccio-prima-dopo-gioco.mp4, abbraccio-prima-dopo-tre4.mp4).

## Seconda strada (28/12, dopo «I video degli abbracci restano poco naturali»)
- Causa misurata, vista di lato: piedi piantati a 62 cm, bacini lontani, corpi a V rovesciata; nell'arrivo braccia aperte a T (giudizio cieco).
- Mezzo passo: nell'abbraccio ciascuno porta avanti il piede destro di 15 cm verso l'altro e il bacino scende meno (`_gambe1031` parametro `pas`), poi lo riporta.
- Arrivo coi gomiti piegati e le mani all'altezza del petto (chiave u0.10); fine abbraccio senza la posa a braccia basse (`_br3323` vuota).
- Non a specchio: l'avversario arriva un decimo dopo l'eroe (`wB`); teste piu' girate (collo ×1,3, testa ×1,4).
- Controlli: abbraccio-3323 verde con la nuova voce P (passo 0,150 su entrambi, sinistro 0,87 mm), rosso cade (S, A, F, P); scambio-1031 verde (il piede destro nel tratto 6,55-8,85 lo giudica abbraccio-3323; `CPM_NO_PASSO3323` torna alla regola di prima), scambio-1025 verde, braccia-1580 verde e rossi.
- Non girati: gate completo, partita-vera.
- Filmati: /mnt/project-files/giri/3323/abbraccio-v2-gioco.mp4 e abbraccio-v2-tre4.mp4 (stanotte accanto al nuovo).
