# Giro 3577 · PO-3804 — Niente divisa da gara dipinta sotto tuta, giacca e camice

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa misurata
Chi in una scena porta tuta, giacca o camice passava prima da `_applyHyperKit`: maglia con sponsor e stemma, calzettoni a righe dipinti punto per punto.
Subito dopo `_vesti573*` copriva tutto. In piu' la maschera del piede (`_PELLE2908`) si rifaceva per ogni colore di calzettone, ma non dipende dal colore.

## Correzione
- `src/12`: `_sotto3577` monta corpo e colori senza maglia dipinta ne' calzettoni (le gambe tengono la trama del modello); la maschera del piede ha una chiave sola (`orlo`).
- `src/16`: le 20 chiamate seguite da un vestito usano `_sotto3577`. Il testimone `__CPM_W1521` porta anche il lavoro totale (`tot`).
- Rosso `__CPM_NO_G3577`.

## Misure (banco, CPU x2, stesso giro acceso e spento)
| Scena | Lavoro per vestire | Pezzo piu' lungo | Calzettoni dipinti |
|---|---|---|---|
| Contestazione | 2109 → 1428 ms | 300 → 276 ms | 7 → 0 |
| Preparatore | 1737 → 1293 ms | 403 → 304 ms | 3 → 1 |

Telefono vero non misurato.

## Guardiano
`npm run sotto-tuta-3577` (verde + rosso): firma, ufficio, fisioterapia, infermeria montate due volte nella stessa pagina. A stessi pezzi e materiali · B stesse trame · C calzettoni non dipinti.
Tolleranza di B: fuori dalla scarpa 3 livelli su 255. Misurato: circa 1000 punti per gamba differiscono di 1-2 livelli (arrotondamento della tela sui punti semitrasparenti), non visibile. Scarpa: differenza media 0,8-2,0, massima 6.

## Controlli riparati
- `calze-svelte-3452`: misura la forma della gamba, quindi tiene il 3577 spento nei due bracci.
- `toast-scene-1308`: aspettava un secondo fisso; ora aspetta che l'avviso sparisca (rosso anche senza il 3576: era il controllo).

## Prove
Verdi: abiti-3435, polsini-1105, maschere-uniche-3574, abito-573, staff-2576, parata-1755, persone-svelte-3453, contesta-2808, corpi-3575, infermeria-1018, test:logic, design-system, mappa-unica, check-src IDENTICO.
`trame-3478` (4 trame riprese su 6) e `riunione-2789` (caso B) rossi con tre browser insieme, verdi rifatti con meno carico.
Verdi anche: lite-2809, calze-2112, notte-2804, gente-2580, regia-2593, corpi-3549, gesti-sguardi-992, campetto-2816, pronta-3489, calze-svelte-3452.
`scena-davanti-3576`: rosso a volte; e' un difetto vero della fila delle scene (3559), corretto nel giro 3578.
Non girati: gate, partita-vera, sentinelle, career-critical (al treno).
