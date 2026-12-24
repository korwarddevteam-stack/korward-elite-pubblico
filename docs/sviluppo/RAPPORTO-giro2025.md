# Giro 2025 (PO-2252) — Scarpini da vicino: lacci dritti, bordo della suola pulito

**Difetto.** I lacci si spezzavano a zigzag; sul fianco bianco della suola c'erano macchie nere.
**Causa.** I lacci erano tagli a quota z costante su un collo del piede in salita di circa 30 gradi: ogni spigolo del modello spostava la riga. I tacchetti e la loro ombra finivano sul bordo smussato (|n.y| 0,4-0,6; la suola vera sta oltre 0,9).
**Correzione** (src/12, solo testo dello shader, nessun programma in piu'). Taglio perpendicolare al collo del piede; i tacchetti solo sulla parte piana, e cinque su undici rientrano di 4-10 mm per restarci interi su tutti e tre i corpi. Rosso `__CPM_NO_G2025`.
**Misura.** Scarto dei lacci da una riga dritta, media di quattro viste, corpo piu' leggero: 3,07 → 1,66 mm. Bordo coi tacchetti: 36-50 % → 0.
**Guardiano.** `npm run scarpino-2025` (legge le regole dallo shader compilato e le applica agli scarpini veri), verde e rosso provati.
**Verdi:** scarpino-2025, lacci-1842 col suo rosso, suola-1794 (11 tacchetti su tutti i livelli; la prima stesura ne tagliava alcuni ed era rossa), mappa-unica.
**Non girati:** gate, partita-vera, sentinelle, budget-1631.
