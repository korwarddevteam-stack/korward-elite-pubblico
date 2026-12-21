# Giro 1181 · PO-1407 · Aereo della trasferta europea: più dettagli, credibili

Richiesta di Antonio (21/12 14:27): «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici».
Ordine del coordinatore (17:43): stesso metodo, costo entro circa il 15% dei fotogrammi.

## Cosa cambia (src/16, `_aereo1181`, chiamata in `Aereo1348` prima di girare l'aereo)
- **Piazzale** (metà del quadro): prima era cemento liscio con lastre tutte uguali. Ora:
  - lastre da 5 m con giunti sigillati e tinte diverse;
  - inerti in superficie, segni delle gomme, macchie d'olio.
- **Segni dipinti**:
  - linea rossa di sicurezza della piazzola, con il tratteggio bianco accanto;
  - numero della piazzola «E12», leggibile dalla camera.
- **Coni** davanti al muso e alle estremità delle ali, alla posizione finale.
- **Mezzi di rampa** dietro l'aereo, lontani dai motori:
  - trattorino con tre carrelli e i contenitori dei bagagli;
  - nastro di carico;
  - autobotte del carburante;
  - gruppo elettrogeno.
- **Cielo**: nuvole basse schiarite dalla città e, all'orizzonte, colline con le luci dei paesi.
- **Costo**: i pezzi fermi del piazzale sono uniti. Comprendono le sfere delle luci blu del raccordo e delle luci della pista, i riflessi sul bagnato (uniti per materiale), i pali, la scaletta e i mezzi. In tutto 304 pezzi diventano 13 chiamate, e le chiamate di disegno scendono da 160 a 98.

Il rosso `window.__CPM_NO_G1181` riporta la scena di prima. Il testimone è `window.__CPM_AEREO1181`.

## Misura (guardiano `npm run aereo-1181`, 412x915, cronologia ferma a 4 s)

| | verde | rosso |
|---|---|---|
| dettaglio piazzale (righe 70-86%) | 3,10 | 1,72 (x1,8) |
| cielo basso (righe 32-52%) | 4,74 | 3,96 (x1,2) |
| chiamate di disegno | 98 | 160 |
| fotogrammi/s (migliore di 4 finestre) | 23,3 | 24,7 (−6%) |
| texture | 2,39 Mpx | 1,73 Mpx |
| heap | 22 MB | 21 MB |

Tentato e tolto: un aereo in avvicinamento nel cielo (sprite che si muoveva). Sul banco non compariva nel quadro e non l'ho inseguito.

## Controlli
- aereo-1181 VERDE.
- aereo-1348 VERDE.
- memoria-275 (usa anche Aereo1348) VERDE: heap dopo la raccolta 318 MB.
- test:logic 81/81; mappa-unica uscita 0.

Foto: `docs/sviluppo/giro1181/aereo-prima-dopo.jpg` (prima a sinistra, dopo a destra, censimento a 6 s).
