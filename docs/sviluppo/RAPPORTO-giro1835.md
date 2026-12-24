# Giro 1835 · PO-2062 — Colletto della maglia largo uguale tutto attorno

Richiesta di Antonio (23/12): «migliora tutti i dettagli 3D».

**Difetto:** la fascia del colletto si allargava sulle spalle e finiva con uno spigolo per lato, su tutti i corpi (eroe compreso, e l'arbitro). Causa: era colorato tutto cio' che sta entro 22 mm *in verticale* dalla scollatura; sulla spalla quasi piana diventano oltre 4 cm di stoffa, tagliati da un limite secco.

**Correzione** (`_MOTIVO1742`, `_profilo1742`, src/12): conta la distanza vera dal bordo della scollatura (21 mm). Il profilo dato allo shader porta x, quota e z invece della sola quota: stesso numero di registri, nessun disegno in piu', conto fatto solo attorno al collo. Ritirata `__CPM_NO_G1835`.

| colletto visto dall'alto, 48 direzioni | prima | dopo |
|---|---|---|
| larghezza minima-massima, corpo leggero | 1,6-4,1 cm | 1,4-2,7 cm |
| larghezza minima-massima, corpo medio | 1,7-4,3 cm | 1,4-2,9 cm |

**Controlli:** nuovo `colletto-1835` (verde e rosso, tre corse per braccio); verdi scritte-1742, arbitro-1790, maniche-1799, collo-1795 (adattato: legge la quota dal profilo nuovo, soglie invariate, rosso confermato), mappa-unica. Guardati: divise a righe, a meta', tinta unita, arbitro, spogliatoio, autografi, festa.
**Non girati qui** (al treno): gate completo, partita-vera, sentinelle.

**Guardato e non toccato:** pantaloncini che spuntano sull'orlo in alcune pose di corsa: a occhio non si nota.
**Resta:** polsino della manica a cuneo (si vede sull'arbitro); attaccatura dei capelli seghettata sulla tempia.

Foto: `giro1835-prima-dopo.jpg` (sopra prima, sotto dopo).
