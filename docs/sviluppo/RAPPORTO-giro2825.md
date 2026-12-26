# Giro 2825 · PO-3052 — niente puntini scuri su colletto, polsini e braccia

**Difetto.** File di puntini scuri sull'avambraccio dell'eroe, sul colletto, sull'orlo delle maniche e sulle spalle, in tutte le scene con la maglia a manica corta.

**Causa.** La maglia vince la profondita' sul busto (KIT061) con uno scarto «in pendenza» (-2). Sui triangoli visti di taglio quello scarto cresce senza limite: il rovescio della stoffa finiva davanti alla maglia stessa e al braccio che la copre. Escluse con misura: ombre, trama, rilievi, sfumatura dei bordi, crepe del modello.

**Correzione** (src/12, `_g2825()`). Solo scarto costante (0 / -12) al posto di -2 / -6: tutta la maglia si sposta allo stesso modo e non puo' bucare se stessa. Nessun programma grafico in piu', stesso costo. Interruttore `window.__CPM_NO_G2825`. Il valore -12 e' il migliore fra 0, -6, -12, -20, -30, -60, -100, -300 e oltre su quattro scene e sei highlights.

**Misura** (pixel di puntini per istante). Autografi 38 → 3, infermeria 100 → 22. In partita (24 istanti, giorno): puntini di rovescio 2536 → 1726, pelle che buca la maglia 75 → 19.

**Guardiano.** `npm run maglia-puntini-2825` (~65 s, due bracci), nella riga di src/12. `mani-pulite-2666`: il suo braccio rosso ora spegne anche il 2825, altrimenti era cieco (rosso 1,38, verde 0,00; soglie invariate).

**Prove verdi.** mani-pulite-2666, maniche-2014, manica-1843, maniche-1799, fianco-2454, fascia-2713, banda-2714, cerchi-2026, maglia-scene-2451, stoffa-1741, orlo-1793, orlo-2049, orlo-ombra-2667, colletto-1835, colletto-2088, stemma-1838, stemma-righe-2455, sponsor-1925, calze-2112, tuta-876, abito-573, panchina-2015, camice-2717, dettagli-2053, capelli-2230, mappa-unica. Rosse in parallelo e verdi da sole: maglia-1615 (aveva letto 2 corpi su 7), stemma-1992.

**Non girate.** Gate completo, partita-vera, sentinelle, budget-1631, righe-2109: al treno. kit-061 era gia' rosso prima (`_cosce1740`).

Foto: `giro2825-prima-dopo.jpg`.
