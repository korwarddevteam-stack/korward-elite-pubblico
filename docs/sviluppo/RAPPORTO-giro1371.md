# Giro 1371 · PO-1598 — Fine partita: sotto il tasto «Risultati» non scorre più niente

**Trovato** fotografando una partita intera del provino col telefono (360x740 e 412x915) e il testo +30%: tabellone, statistiche,
pagelle, highlight, scheda del mister, Zona Mista. Nessuna parola spezzata, nessun testo tagliato, niente fuori dallo schermo. Un
difetto vero: nella Zona Mista il tasto in basso (piede202, fermo dal giro 1304) si ferma 28 px SOPRA il fondo, perché lo
scorritore (`.cpm-scroll`) ha 28 px di imbottitura sotto. In quella striscia passavano tabellino, statistiche e rassegna mentre si scorre.

| taglia | pixel non di fondo nella striscia (prima) | dopo |
|---|---|---|
| 412x915, testo +30% | 18,3% · 9,4% | 0% |
| 360x740 | 95,6% | 0% |

**Correzione (src/15):** il piede porta un'ombra piena del colore di fondo spostata di 48 px in basso: copre la striscia, la tela la
taglia al bordo. L'ombra leggera che c'era già sul telefono resta (le due ombre stanno nella stessa proprietà). Rosso `__CPM_NO_G1371`.

**Guardiano:** `npm run piede-1371` (gioca la partita, scorre la Zona Mista in tre punti, giudica i pixel della striscia; verde +
`--rosso`), riga MAPPA src/15. Foto: `giri/giro1371/fine-partita-piede-prima-dopo.jpg`.

**Controlli girati:** piede-1371 verde 2/2 · rosso cade · fine-1304 (verde e rosso) · test:logic 81/81 · design-system · mappa-unica.

**Visto e non toccato:** la riga della telecronaca sopra il campo 2D (posizione decisa dal PO); immagine con tre alternative in
`giri/telecronaca/telecronaca-412-testo-grande-alternative.jpg`, consigliata la «cronaca sotto il campo».
