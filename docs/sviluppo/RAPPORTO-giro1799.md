# Giro 1799 · PO-2026 — Maglia da vicino: manica strappata e fili scuri

Richiesta di Antonio (23/12): «migliora tutti i dettagli 3D».

**Difetti**
1. Sui corpi leggeri (compagni, avversari, portiere, capitano) il confine fra spalla e manica era seghettato, con schegge del colore della maglia dentro la manica. Causa: in cima alla spalla era rimasto un lembo di fodera (274 cm2 sul corpo leggero, 251 sul medio) le cui corde uscivano dalla stoffa.
2. Lungo le cuciture correvano fili scuri tratteggiati. Causa: triangoli larghi meno di un millimetro che in posa si girano di rovescio e venivano illuminati come l'interno della maglia.

**Correzione**
- `_spalla1799` (src/11): il lembo esce dal disegno, una volta al caricamento (35 triangoli su 857 e 113 su 2509). Meno triangoli, nessun costo per fotogramma.
- `_stoffa1741` (src/12): se la normale guarda chi osserva, quel punto e' stoffa di fuori; limite al rapporto dei rilievi.
- Ritirata: `__CPM_NO_G1799`.

**Misure** (guardiano nuovo `npm run maniche-1799`, rosso `FL=__CPM_NO_G1799`, due corse per braccio)

| | prima | dopo |
|---|---|---|
| fodera in cima alla spalla (medio · leggero) | 251 · 274 cm2 | 0 · 0 |
| punti di filo scuro, portiere da 6 lati | 262-273 | 8-10 |

**Controllo riparato:** `orlo-1793` (mio, di ieri) guardava una posa sola e oscillava (3,7 · 5,7 · 2,6 · 3,4 cm2, uscito rosso una volta). Ora guarda tre momenti: 1,8-2,2 cm2 in quattro corse, rosso 24-26. Soglie invariate.

**Verificato:** collo-1795 e maglia-1749 verdi, mappa-unica verde; foto con maglie a righe e a cerchi, di notte, e in spogliatoio, ufficio, autografi, festa: nessun cambiamento indesiderato.
**Non girati qui** (al treno): gate completo, partita-vera, sentinelle, spalle-146.

**Resta:** in alcune pose di corsa i pantaloncini del corpo piu' leggero bucano ancora l'orlo della maglia (fino a circa 20 cm2 sul singolo corpo): e' il prossimo pezzo. Punti chiari isolati sul colletto del portiere; bordo del colletto poco liscio.

Foto: `giro1799-prima-dopo.jpg` (sopra prima, sotto dopo).
