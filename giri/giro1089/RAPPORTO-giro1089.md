# Giro 1089 · PO-1340 (provvisorio) · tiro-346 rosso (noto del runner)

## Causa misurata
- Sul banco il guardiano è rosso come sul runner, solo nel braccio B «banco sul motore»: «motore assente».
- `movimenti-346.mjs` apriva la partita e aspettava 1,5 s fissi prima di chiedere il motore del possesso. Il motore nasce al primo
  battito utile di `playing`: oggi sul banco dopo ~13 s (sonda locale: fase `playing` subito, motore dopo 13,1 s). Strumento, non gioco:
  il percorso vero (partita viva, passi dai tasti) era verde e il braccio A pure.

## Correzione (solo sonda)
- `movimenti-346.mjs`: si aspetta l'evento «motore nato» (`__CPM_MOTORE_OBJ().giocaScena`, fino a 90 s) invece del tempo fisso
  (regola «si attende un evento, mai un tempo fisso»). Nessuna soglia cambiata.

## Misure (`CPM_SOLO=B node tiro-346.mjs`)
- verde: tiro migliore +39,2% · peggiore -28,1% · assist migliore +7,4% · peggiore -11,4%; 1090 tiri su 1090 cambiano col passo.
- rosso `__CPM_NO_G346B`: 0 su 1090; identità senza passi 109 uguali su 109.
- «✅ tiro-346 VERDE — verde col verde, rosso con ciascun rosso». Il braccio A era già verde nella corsa intera (solo B rosso).
