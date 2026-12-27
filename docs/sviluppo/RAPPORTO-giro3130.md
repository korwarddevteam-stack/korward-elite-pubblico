# Giro 3130 · PO-3357 — La felpa bucata di chi sta seduto

**Cosa si vedeva.** Nella riunione tecnica, vista da dietro, un puntino scuro sull'orlo della felpa bianca del compagno al centro.

**Causa.** La stoffa scura che riempie il grembo di chi sta seduto in pantaloni lunghi (giro 2870) e' un ovale; dietro sporgeva oltre la schiena e bucava la felpa.

**Correzione.** `src/16`, `_grembo2870`: il retro dell'ovale e' piatto (z >= -0,6 del raggio). Davanti non cambia. Rosso `__CPM_NO_G3130`.

**Misure** (punti scuri sulla felpa, sei seduti, fotogramma a densita' 2): momento 0 da 12 a 0, momento 2 da 33 a 0.

**Controlli girati, verdi.** `felpa-seduti-3130` (nuovo, verde e rosso), `grembo-2869`, `sedie-2876`, `poltrone-3128`, `mappa-unica`, `check-src` identico.
**Non girati:** gate, partita-vera, sentinelle (al treno).
