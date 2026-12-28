# Giro 3535 · PO-3762 · la notte prima della finale si apre subito

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa
La camera d'albergo (giro 2804) si montava quando la vigilia della finale era finita. La vigilia non è in 3D e dura una decina di secondi: tempo sprecato.

## Cosa cambia
- `src/18`: mentre scorre la vigilia, se la notte ci sarà, la camera si monta di nascosto (macchina del giro 3441, chiave `notte`). Uscendo si libera.
- `src/16`: chi prepara e chi apre usano lo stesso oggetto (`val3535`), perché la scena legge la scelta dal vivo. Rosso `__CPM_NO_G3535`.
- Regole, testi, effetti e regia non cambiano.

## Misure
Banco: processore rallentato 2 volte, scheda grafica simulata. Il telefono vero non è stato misurato.

| | prima (rosso) | dopo |
|---|---|---|
| dalla fine della vigilia alla camera visibile | 9,53 s | 0,26 s |

La camera è pronta in 10,3 s e la vigilia ne dura 11,7: chi la salta aspetta ancora la parte che manca.

## Prove
Verdi: pronta-3535, pronta-3535:rosso (la prova contraria cade su A), notte-2804, festa-848, pronta-3534, mappa-unica.

## Non girati
Gate completo, partita-vera, mappa intera, memoria-2483 parte A.
