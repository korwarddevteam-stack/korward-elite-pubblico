# G0 — Griglia mobile: la misura di partenza

Build **?** · sonda `tests/visual/griglia-mobile.mjs` · seme `4242` · tema chiaro.

**Dichiarato:** e' **Chromium headless** alla taglia del telefono (la 412×915 e' quella del PO), **non un Android vero**.
Restano fuori dalla misura: il rendering dei font di sistema Android, il tocco, la GPU, le prestazioni, la barra di sistema e il ritaglio del notch.
Lo scatto e' la **prima schermata** (viewport), non la pagina intera: i numeri invece coprono **tutto il DOM**, anche sotto la piega.

## Come si leggono i numeri

- **overflow** — `documentElement.scrollWidth − clientWidth`, in px. `0` = la pagina non scorre in orizzontale.
- **fuori** — elementi il cui `getBoundingClientRect().right` supera la larghezza dello schermo, contati solo nella loro versione **piu' esterna** (un figlio che sporge perche' sporge il padre non e' un secondo difetto) e solo se **nessun antenato li ritaglia o li fa scorrere**. Quelli contenuti sono in una colonna a parte.
- **<10px** — nodi di testo **visibili** con `font-size` reso sotto i 10 px, sul totale dei nodi di testo visibili; fra parentesi il minimo trovato.
- **contrasto** — nodi sotto la soglia WCAG (4,5:1; 3:1 se il corpo e' ≥18 px o ≥14 px in grassetto) sul totale dei nodi **misurabili**. I nodi su fondo a gradiente/immagine sono **esclusi** e contati a parte: un rapporto letto su un fondo che cambia sotto la riga sarebbe inventato.

## Lo strumento e' tarato

`CPM_TARATURA=1 node tests/visual/griglia-mobile.mjs` fa girare la stessa misura su due paginette costruite a mano,
di cui si conosce la risposta esatta (un elemento che sporge di 88 px, uno che sporge ma e' contenuto da un antenato che scorre,
un testo a 8 px, una coppia a 4,48:1, una a 3,94:1, una su gradiente da escludere, un nodo nascosto da non contare,
e un velo a tutto schermo che deve far ignorare la pagina sotto): **13 controlli su 13**. Senza questa prova, uno zero qui sotto
potrebbe essere della sonda invece che del gioco.

Due dettagli di metodo che cambiano i numeri, e quindi vanno detti:

- **Impostazioni** e' un velo `position:fixed; inset:0` opaco sopra la Home. La misura riparte da quel velo, altrimenti
  conterebbe anche i nodi della Home che nessuno vede (nella prima stesura erano 60 nodi invece di 32).
- **Creazione** contiene la lista dei 200 club dei sogni dentro un riquadro alto 220 px: quei nodi sono **resi**, quindi contati.
  E' la ragione per cui quella schermata ha 841 nodi di testo contro i 176 del Cruscotto — il numero e' vero, non gonfiato da un errore.

> **Perche' le colonne 2-4 sono identiche fra le cinque larghezze.** Il testo non cambia numero di nodi
> quando va a capo, e nessuna `@media` di queste schermate cambia corpo o colore sotto i 640 px: cambia solo
> l'impaginazione. L'unica grandezza che *puo'* cambiare con la larghezza e' l'overflow (tabella 1-2).
> La tabella 0 serve appunto a provare che le cinque corse sono davvero cinque larghezze diverse.

### 0 · Larghezza del riquadro letta DALLA PAGINA (prova che le cinque corse sono cinque larghezze)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 360 | 375 | 390 | 412 | 430 |
| Impostazioni | 360 | 375 | 390 | 412 | 430 |
| Creazione | 360 | 375 | 390 | 412 | 430 |
| Offerte | 360 | 375 | 390 | 412 | 430 |
| Dashboard | 360 | 375 | 390 | 412 | 430 |
| Stagione · Classifica | 360 | 375 | 390 | 412 | 430 |
| Stagione · Calendario | 360 | 375 | 390 | 412 | 430 |
| Stagione · Coppe | 360 | 375 | 390 | 412 | 430 |
| Club | 360 | 375 | 390 | 412 | 430 |
| Carriera · Profilo | 360 | 375 | 390 | 412 | 430 |
| Carriera · Nazionale | 360 | 375 | 390 | 412 | 430 |
| Agente | 360 | 375 | 390 | 412 | 430 |
| Ufficio | 360 | 375 | 390 | 412 | 430 |
| Prepartita | 360 | 375 | 390 | 412 | 430 |

### 1 · Overflow orizzontale (px di pagina che escono dallo schermo)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0 | 0 | 0 | 0 | 0 |
| Impostazioni | 0 | 0 | 0 | 0 | 0 |
| Creazione | 0 | 0 | 0 | 0 | 0 |
| Offerte | 0 | 0 | 0 | 0 | 0 |
| Dashboard | 0 | 0 | 0 | 0 | 0 |
| Stagione · Classifica | 0 | 0 | 0 | 0 | 0 |
| Stagione · Calendario | 0 | 0 | 0 | 0 | 0 |
| Stagione · Coppe | 0 | 0 | 0 | 0 | 0 |
| Club | 0 | 0 | 0 | 0 | 0 |
| Carriera · Profilo | 0 | 0 | 0 | 0 | 0 |
| Carriera · Nazionale | 0 | 0 | 0 | 0 | 0 |
| Agente | 0 | 0 | 0 | 0 | 0 |
| Ufficio | 0 | 0 | 0 | 0 | 0 |
| Prepartita | 0 | 0 | 0 | 0 | 0 |
| **TOTALE** | **0** | **0** | **0** | **0** | **0** |

### 2 · Elementi fuori dallo schermo a destra (fra parentesi: contenuti da un antenato che li ritaglia/fa scorrere)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0 (20) | 0 (20) | 0 (20) | 0 (20) | 0 (20) |
| Impostazioni | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Creazione | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Offerte | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Dashboard | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Stagione · Classifica | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Stagione · Calendario | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Stagione · Coppe | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Club | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Carriera · Profilo | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Carriera · Nazionale | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Agente | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Ufficio | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| Prepartita | 0 (0) | 0 (0) | 0 (0) | 0 (0) | 0 (0) |
| **TOTALE** | **0** | **0** | **0** | **0** | **0** |

### 3 · Testo reso sotto i 10 px — sotto/totale (minimo)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0/23 (12) | 0/23 (12) | 0/23 (12) | 0/23 (12) | 0/23 (12) |
| Impostazioni | 0/39 (12) | 0/39 (12) | 0/39 (12) | 0/39 (12) | 0/39 (12) |
| Creazione | 0/573 (12) | 0/573 (12) | 0/573 (12) | 0/573 (12) | 0/573 (12) |
| Offerte | 0/78 (12) | 0/78 (12) | 0/78 (12) | 0/78 (12) | 0/78 (12) |
| Dashboard | 0/154 (12) | 0/153 (12) | 0/154 (12) | 0/153 (12) | 0/153 (12) |
| Stagione · Classifica | 0/242 (12) | 0/242 (12) | 0/242 (12) | 0/242 (12) | 0/242 (12) |
| Stagione · Calendario | 0/233 (12) | 0/233 (12) | 0/233 (12) | 0/233 (12) | 0/233 (12) |
| Stagione · Coppe | 0/40 (12) | 0/40 (12) | 0/40 (12) | 0/40 (12) | 0/40 (12) |
| Club | 0/109 (12) | 0/109 (12) | 0/109 (12) | 0/109 (12) | 0/109 (12) |
| Carriera · Profilo | 0/161 (12) | 0/161 (12) | 0/161 (12) | 0/161 (12) | 0/161 (12) |
| Carriera · Nazionale | 0/189 (12) | 0/189 (12) | 0/189 (12) | 0/189 (12) | 0/189 (12) |
| Agente | 0/97 (12) | 0/97 (12) | 0/97 (12) | 0/97 (12) | 0/97 (12) |
| Ufficio | 0/187 (12) | 0/187 (12) | 0/187 (12) | 0/187 (12) | 0/187 (12) |
| Prepartita | 0/46 (12) | 0/39 (12) | 0/46 (12) | 0/46 (12) | 0/46 (12) |
| **TOTALE** | **0/2171** | **0/2163** | **0/2171** | **0/2170** | **0/2170** |

### 3-bis · Testo SOTTO IL PAVIMENTO DICHIARATO (11 px = FS.caption) — sotto/totale

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0/23 | 0/23 | 0/23 | 0/23 | 0/23 |
| Impostazioni | 0/39 | 0/39 | 0/39 | 0/39 | 0/39 |
| Creazione | 0/573 | 0/573 | 0/573 | 0/573 | 0/573 |
| Offerte | 0/78 | 0/78 | 0/78 | 0/78 | 0/78 |
| Dashboard | 0/154 | 0/153 | 0/154 | 0/153 | 0/153 |
| Stagione · Classifica | 0/242 | 0/242 | 0/242 | 0/242 | 0/242 |
| Stagione · Calendario | 0/233 | 0/233 | 0/233 | 0/233 | 0/233 |
| Stagione · Coppe | 0/40 | 0/40 | 0/40 | 0/40 | 0/40 |
| Club | 0/109 | 0/109 | 0/109 | 0/109 | 0/109 |
| Carriera · Profilo | 0/161 | 0/161 | 0/161 | 0/161 | 0/161 |
| Carriera · Nazionale | 0/189 | 0/189 | 0/189 | 0/189 | 0/189 |
| Agente | 0/97 | 0/97 | 0/97 | 0/97 | 0/97 |
| Ufficio | 0/187 | 0/187 | 0/187 | 0/187 | 0/187 |
| Prepartita | 0/46 | 0/39 | 0/46 | 0/46 | 0/46 |
| **TOTALE** | **0/2171** | **0/2163** | **0/2171** | **0/2170** | **0/2170** |

### 4 · Contrasto sotto soglia WCAG — sotto/misurati (fra parentesi: esclusi per gradiente · per glifo emoji)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0/10 (9 · 4) | 0/10 (9 · 4) | 0/10 (9 · 4) | 0/10 (9 · 4) | 0/10 (9 · 4) |
| Impostazioni | 0/33 (0 · 6) | 0/33 (0 · 6) | 0/33 (0 · 6) | 0/33 (0 · 6) | 0/33 (0 · 6) |
| Creazione | 0/813 (1 · 11) | 0/813 (1 · 11) | 0/813 (1 · 11) | 0/813 (1 · 11) | 0/813 (1 · 11) |
| Offerte | 0/63 (0 · 18) | 0/63 (0 · 18) | 0/63 (0 · 18) | 0/63 (0 · 18) | 0/63 (0 · 18) |
| Dashboard | 0/123 (2 · 30) | 0/122 (2 · 30) | 0/123 (2 · 30) | 0/122 (2 · 30) | 0/122 (2 · 30) |
| Stagione · Classifica | 0/233 (9 · 19) | 0/233 (9 · 19) | 0/233 (9 · 19) | 0/233 (9 · 19) | 0/233 (9 · 19) |
| Stagione · Calendario | 0/210 (0 · 32) | 0/210 (0 · 32) | 0/210 (0 · 32) | 0/210 (0 · 32) | 0/210 (0 · 32) |
| Stagione · Coppe | 0/32 (0 · 9) | 0/32 (0 · 9) | 0/32 (0 · 9) | 0/32 (0 · 9) | 0/32 (0 · 9) |
| Club | 0/86 (0 · 24) | 0/86 (0 · 24) | 0/86 (0 · 24) | 0/86 (0 · 24) | 0/86 (0 · 24) |
| Carriera · Profilo | 0/113 (16 · 32) | 0/113 (16 · 32) | 0/113 (16 · 32) | 0/113 (16 · 32) | 0/113 (16 · 32) |
| Carriera · Nazionale | 0/122 (18 · 49) | 0/122 (18 · 49) | 0/122 (18 · 49) | 0/122 (18 · 49) | 0/122 (18 · 49) |
| Agente | 0/81 (0 · 17) | 0/81 (0 · 17) | 0/81 (0 · 17) | 0/81 (0 · 17) | 0/81 (0 · 17) |
| Ufficio | 0/146 (0 · 42) | 0/146 (0 · 42) | 0/146 (0 · 42) | 0/146 (0 · 42) | 0/146 (0 · 42) |
| Prepartita | 0/37 (2 · 9) | 0/32 (2 · 7) | 0/37 (2 · 9) | 0/37 (2 · 9) | 0/37 (2 · 9) |
| **TOTALE** | **0/2102** | **0/2096** | **0/2102** | **0/2101** | **0/2101** |

### 5 · Bottoni pieni di marca (una sola azione primaria per vista)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0 | 0 | 0 | 0 | 0 |
| Impostazioni | 0 | 0 | 0 | 0 | 0 |
| Creazione | 0 | 0 | 0 | 0 | 0 |
| Offerte | 0 | 0 | 0 | 0 | 0 |
| Dashboard | 0 | 0 | 0 | 0 | 0 |
| Stagione · Classifica | 0 | 0 | 0 | 0 | 0 |
| Stagione · Calendario | 0 | 0 | 0 | 0 | 0 |
| Stagione · Coppe | 0 | 0 | 0 | 0 | 0 |
| Club | 0 | 0 | 0 | 0 | 0 |
| Carriera · Profilo | 0 | 0 | 0 | 0 | 0 |
| Carriera · Nazionale | 0 | 0 | 0 | 0 | 0 |
| Agente | 0 | 0 | 0 | 0 | 0 |
| Ufficio | 0 | 0 | 0 | 0 | 0 |
| Prepartita | 0 | 0 | 0 | 0 | 0 |
| **TOTALE** | **0** | **0** | **0** | **0** | **0** |

### 5-ter · TESTI TAGLIATI senza puntini (secchi) / con puntini o line-clamp (voluti)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Impostazioni | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Creazione | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Offerte | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Dashboard | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Stagione · Classifica | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Stagione · Calendario | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Stagione · Coppe | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Club | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Carriera · Profilo | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Carriera · Nazionale | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Agente | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Ufficio | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Prepartita | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

### 5-quater · SCORRIMENTI ANNIDATI dentro lo scorritore principale

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 1 | 1 | 1 | 0 | 0 |
| Impostazioni | 2 | 2 | 2 | 1 | 1 |
| Creazione | 2 | 2 | 2 | 2 | 2 |
| Offerte | 1 | 1 | 1 | 0 | 0 |
| Dashboard | 1 | 1 | 1 | 1 | 1 |
| Stagione · Classifica | 1 | 1 | 1 | 1 | 1 |
| Stagione · Calendario | 1 | 1 | 1 | 1 | 1 |
| Stagione · Coppe | 1 | 1 | 1 | 1 | 1 |
| Club | 1 | 1 | 1 | 1 | 1 |
| Carriera · Profilo | 1 | 1 | 1 | 1 | 1 |
| Carriera · Nazionale | 1 | 1 | 1 | 1 | 1 |
| Agente | 1 | 1 | 1 | 1 | 1 |
| Ufficio | 1 | 1 | 1 | 1 | 1 |
| Prepartita | 0 | 0 | 0 | 0 | 0 |

### 5-bis · QUANTO E' LUNGA — altezza dello scorritore in px (fra parentesi: schermate da 915 px del PO)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 800 (0.87) | 796 (0.87) | 844 (0.92) | 915 (1) | 932 (1.02) |
| Impostazioni | 1188 (1.3) | 1172 (1.28) | 1172 (1.28) | 1155 (1.26) | 1139 (1.24) |
| Creazione | 1164 (1.27) | 1164 (1.27) | 1164 (1.27) | 1164 (1.27) | 1164 (1.27) |
| Offerte | 800 (0.87) | 768 (0.84) | 844 (0.92) | 915 (1) | 932 (1.02) |
| Dashboard | 2853 (3.12) | 2801 (3.06) | 2841 (3.1) | 2761 (3.02) | 2710 (2.96) |
| Stagione · Classifica | 1305 (1.43) | 1305 (1.43) | 1305 (1.43) | 1305 (1.43) | 1305 (1.43) |
| Stagione · Calendario | 1606 (1.76) | 1606 (1.76) | 1588 (1.74) | 1588 (1.74) | 1467 (1.6) |
| Stagione · Coppe | 958 (1.05) | 900 (0.98) | 882 (0.96) | 915 (1) | 932 (1.02) |
| Club | 1555 (1.7) | 1540 (1.68) | 1540 (1.68) | 1540 (1.68) | 1484 (1.62) |
| Carriera · Profilo | 2448 (2.68) | 2448 (2.68) | 2448 (2.68) | 2448 (2.68) | 2448 (2.68) |
| Carriera · Nazionale | 1813 (1.98) | 1760 (1.92) | 1677 (1.83) | 1635 (1.79) | 1592 (1.74) |
| Agente | 1728 (1.89) | 1659 (1.81) | 1642 (1.79) | 1581 (1.73) | 1562 (1.71) |
| Ufficio | 2397 (2.62) | 2396 (2.62) | 2381 (2.6) | 2381 (2.6) | 2335 (2.55) |
| Prepartita | 800 (0.87) | 667 (0.73) | 844 (0.92) | 915 (1) | 932 (1.02) |

> Lo scorritore misurato a 412 px, schermata per schermata: Home fuori carriera `documento` · Impostazioni `div.cpm-root>div:nth-child(1)>div:nth-child(2)` · Creazione `div#root>div.cpm-root>div.cpm-scroll` · Offerte `documento` · Dashboard `div#root>div.cpm-root>div.cpm-scroll` · Stagione · Classifica `div#root>div.cpm-root>div.cpm-scroll` · Stagione · Calendario `div#root>div.cpm-root>div.cpm-scroll` · Stagione · Coppe `div#root>div.cpm-root>div.cpm-scroll` · Club `div#root>div.cpm-root>div.cpm-scroll` · Carriera · Profilo `div#root>div.cpm-root>div.cpm-scroll` · Carriera · Nazionale `div#root>div.cpm-root>div.cpm-scroll` · Agente `div#root>div.cpm-root>div.cpm-scroll` · Ufficio `div#root>div.cpm-root>div.cpm-scroll` · Prepartita `documento`

### 6 · Censimento del reso — TINTE DI TESTO diverse

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 3 | 3 | 3 | 3 | 3 |
| Impostazioni | 5 | 5 | 5 | 5 | 5 |
| Creazione | 7 | 7 | 7 | 7 | 7 |
| Offerte | 4 | 4 | 4 | 4 | 4 |
| Dashboard | 10 | 10 | 10 | 10 | 10 |
| Stagione · Classifica | 8 | 8 | 8 | 8 | 8 |
| Stagione · Calendario | 9 | 9 | 9 | 9 | 9 |
| Stagione · Coppe | 4 | 4 | 4 | 4 | 4 |
| Club | 8 | 8 | 8 | 8 | 8 |
| Carriera · Profilo | 12 | 12 | 12 | 12 | 12 |
| Carriera · Nazionale | 10 | 10 | 10 | 10 | 10 |
| Agente | 8 | 8 | 8 | 8 | 8 |
| Ufficio | 10 | 10 | 10 | 10 | 10 |
| Prepartita | 5 | 5 | 5 | 5 | 5 |

### 7 · Censimento del reso — FONDI diversi

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 4 | 4 | 4 | 4 | 4 |
| Impostazioni | 4 | 4 | 4 | 4 | 4 |
| Creazione | 7 | 7 | 7 | 7 | 7 |
| Offerte | 6 | 6 | 6 | 6 | 6 |
| Dashboard | 6 | 6 | 6 | 6 | 6 |
| Stagione · Classifica | 11 | 11 | 11 | 11 | 11 |
| Stagione · Calendario | 8 | 8 | 8 | 8 | 8 |
| Stagione · Coppe | 4 | 4 | 4 | 4 | 4 |
| Club | 5 | 5 | 5 | 5 | 5 |
| Carriera · Profilo | 5 | 5 | 5 | 5 | 5 |
| Carriera · Nazionale | 7 | 7 | 7 | 7 | 7 |
| Agente | 6 | 6 | 6 | 6 | 6 |
| Ufficio | 5 | 5 | 5 | 5 | 5 |
| Prepartita | 4 | 4 | 4 | 4 | 4 |

### 8 · Censimento del reso — CORPI diversi

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 3 | 3 | 3 | 3 | 3 |
| Impostazioni | 3 | 3 | 3 | 3 | 3 |
| Creazione | 5 | 5 | 5 | 5 | 5 |
| Offerte | 4 | 4 | 4 | 4 | 4 |
| Dashboard | 6 | 6 | 6 | 6 | 6 |
| Stagione · Classifica | 5 | 5 | 5 | 5 | 5 |
| Stagione · Calendario | 4 | 4 | 4 | 4 | 4 |
| Stagione · Coppe | 4 | 4 | 4 | 4 | 4 |
| Club | 5 | 5 | 5 | 5 | 5 |
| Carriera · Profilo | 7 | 7 | 7 | 7 | 7 |
| Carriera · Nazionale | 4 | 4 | 4 | 4 | 4 |
| Agente | 4 | 4 | 4 | 4 | 4 |
| Ufficio | 4 | 4 | 4 | 4 | 4 |
| Prepartita | 4 | 4 | 4 | 4 | 4 |

### 9 · Censimento del reso — RAGGI diversi

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 5 | 5 | 5 | 5 | 5 |
| Impostazioni | 4 | 4 | 4 | 4 | 4 |
| Creazione | 5 | 5 | 5 | 5 | 5 |
| Offerte | 4 | 4 | 4 | 4 | 4 |
| Dashboard | 6 | 6 | 7 | 7 | 7 |
| Stagione · Classifica | 5 | 5 | 6 | 6 | 6 |
| Stagione · Calendario | 5 | 5 | 6 | 6 | 6 |
| Stagione · Coppe | 4 | 4 | 5 | 5 | 5 |
| Club | 5 | 5 | 5 | 5 | 5 |
| Carriera · Profilo | 8 | 8 | 8 | 8 | 8 |
| Carriera · Nazionale | 5 | 5 | 5 | 5 | 5 |
| Agente | 5 | 5 | 6 | 6 | 6 |
| Ufficio | 5 | 5 | 6 | 6 | 6 |
| Prepartita | 5 | 5 | 5 | 5 | 5 |

> **Metro di paragone.** Il provino della direzione (`docs/collaudo-grafico/proposta-schermate/`,
> misurato da `tests/visual/provino-schermate.mjs`) rende, su tutte e tre le schermate:
> **5 tinte di testo · 6 corpi (11 · 12,5 · 14 · 16 · 19 · 26) · 3 raggi (3 · 6 · 50%)**, identici fra loro.
> La coerenza fra schermate chiesta dal PO li' e' un fatto misurato, non una dichiarazione.

## Dettaglio · gli elementi che sporgono (i 5 peggiori per schermata, alla larghezza in cui sporgono di piu')

| schermata | larghezza | selettore | px fuori | testo |
|---|---:|---|---:|---|
| — | — | nessun elemento esce dallo schermo a nessuna delle larghezze misurate | — | — |

## Dettaglio · il contenuto che sporge ma e' CONTENUTO (si legge solo scorrendo in orizzontale dentro il riquadro)

Non e' overflow di pagina — la pagina non si sposta — ma e' contenuto che sullo schermo del telefono **non si vede tutto in una volta**.

| schermata | larghezza | selettore | px oltre il bordo | testo |
|---|---:|---|---:|---|
| Home fuori carriera | 360 | `div.cpm-logo284>svg:nth-child(1)>g:nth-child(21)` | 271.6 |  |
| Home fuori carriera | 360 | `div.cpm-logo284>svg:nth-child(1)>g:nth-child(24)` | 246.4 |  |
| Home fuori carriera | 360 | `div.cpm-logo284>svg:nth-child(1)>rect:nth-child(2)` | 245.4 |  |

### 9-quater · SUPERFICI SCURE in un gioco a tema unico CHIARO (riquadri larghi mezzo schermo, alti >= 40 px, luminanza < 0,25)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 1 | 1 | 1 | 1 | 1 |
| Impostazioni | 2 | 2 | 2 | 2 | 2 |
| Creazione | 1 | 1 | 1 | 1 | 1 |
| Offerte | 1 | 1 | 1 | 1 | 1 |
| Dashboard | 1 | 1 | 1 | 1 | 1 |
| Stagione · Classifica | 1 | 1 | 1 | 1 | 1 |
| Stagione · Calendario | 1 | 1 | 1 | 1 | 1 |
| Stagione · Coppe | 1 | 1 | 1 | 1 | 1 |
| Club | 1 | 1 | 1 | 1 | 1 |
| Carriera · Profilo | 1 | 1 | 1 | 1 | 1 |
| Carriera · Nazionale | 1 | 1 | 1 | 1 | 1 |
| Agente | 1 | 1 | 1 | 1 | 1 |
| Ufficio | 1 | 1 | 1 | 1 | 1 |
| Prepartita | 1 | 1 | 1 | 1 | 1 |
| **TOTALE** | **15** | **15** | **15** | **15** | **15** |

> [22/09] Il PO ha segnalato in pochi minuti sette schermate come «disomogenee» o «fuori standard».
> Non sono sette difetti: sono superfici rimaste SCURE quando il tema scuro e' stato ritirato (7.947).
> Qui si contano e si nominano, cosi' la famiglia si chiude con una misura invece che un rilievo per volta.

| schermata | alt. px | luminanza | fondo | selettore | testo |
|---|---:|---:|---|---|---|
| Home fuori carriera | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | 🔊 *{box-sizing:border-box;} @keyf |
| Impostazioni | 73 | 0.013 | `#1a1e27` | `div.cpm-root>div:nth-child(1)>div:nth-child(1)` | ⚙️ Opzioni✕ |
|  | 842 | 0.005 | `#0d0f14` | `div.cpm-root>div:nth-child(1)>div:nth-child(2)` | 🎧 Audio🔇 Silenzia tutto📣 Pubbli |
| Creazione | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | 🔊 *{box-sizing:border-box;} @keyf |
| Offerte | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | 🔊 *{box-sizing:border-box;} @keyf |
| Dashboard | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Stagione · Classifica | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Stagione · Calendario | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Stagione · Coppe | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Club | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Carriera · Profilo | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Carriera · Nazionale | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Agente | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Ufficio | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |
| Prepartita | 915 | 0.005 | `#0d0f14` | `div#root>div.cpm-root` | *{box-sizing:border-box;} @keyfram |

### 9-ter · ALTEZZA delle strisce di fondo — voce di menu' / sostieni / idee (px)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 |
| Impostazioni | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 | 52 / 0 / 0 |
| Creazione | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Offerte | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| Dashboard | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Stagione · Classifica | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Stagione · Calendario | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Stagione · Coppe | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Club | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Carriera · Profilo | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Carriera · Nazionale | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Agente | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Ufficio | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 | 58 / 45 / 0 |
| Prepartita | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |

> La voce di menu' e' un bersaglio per il dito: la soglia consigliata per il tocco e' **44 px**.
> Le due strisce di servizio sono un invito, non un comando, e possono stare piu' basse.

### 9-bis · EMOJI rese (il provino approvato dal PO non ne ha nessuna)

| schermata | 360px | 375px | 390px | 412px | 430px |
|---|---:|---:|---:|---:|---:|
| Home fuori carriera | 4 | 4 | 4 | 4 | 4 |
| Impostazioni | 18 | 18 | 18 | 18 | 18 |
| Creazione | 5 | 5 | 5 | 5 | 5 |
| Offerte | 1 | 1 | 1 | 1 | 1 |
| Dashboard | 18 | 17 | 18 | 17 | 17 |
| Stagione · Classifica | 9 | 9 | 9 | 9 | 9 |
| Stagione · Calendario | 32 | 32 | 32 | 32 | 32 |
| Stagione · Coppe | 11 | 11 | 11 | 11 | 11 |
| Club | 14 | 14 | 14 | 14 | 14 |
| Carriera · Profilo | 18 | 18 | 18 | 18 | 18 |
| Carriera · Nazionale | 21 | 21 | 21 | 21 | 21 |
| Agente | 15 | 15 | 15 | 15 | 15 |
| Ufficio | 22 | 22 | 22 | 22 | 22 |
| Prepartita | 5 | 4 | 5 | 5 | 5 |
| **TOTALE** | **193** | **191** | **193** | **192** | **192** |

> Contati i CARATTERI emoji sul testo reso. Il provino (`docs/collaudo-grafico/proposta-schermate/`)
> non ne usa **nessuna**: i cappelli sono etichetta maiuscoletta + filo + azione, la barra in basso
> e' solo testo. Questo numero e' la distanza fra il gioco e la direzione approvata.

| schermata | primi testi con emoji |
|---|---|
| Home fuori carriera | `Si scende in campo! ⚽` · `🔊` · `⚽` · `ℹ️` |
| Impostazioni | `⚙️ Opzioni` · `🎧 Audio` · `🔇 Silenzia tutto` · `📣 Pubblico` · `⚽ Effetti di partita` · `🎵 Musica` |
| Creazione | `Si scende in campo! ⚽` · `🔊` · `👤 Identità` · `🗺️ Percorso` · `⭐ Club dei sogni (facoltativo)` · `⚡ Modalità Sfida (facoltativa:` |
| Offerte | `Si scende in campo! ⚽` · `🔊` |
| Dashboard | `Si scende in campo! ⚽` · `⚡ Da decidere` · `📱` · `🧣` · `🤝 Prometto` · `✨ Nuova storia` |
| Stagione · Classifica | `Si scende in campo! ⚽` · `📊` · `📅` · `🏆` · `⚡ Vivi la Settimana` · `🏆 Campione (promossa)` |
| Stagione · Calendario | `Si scende in campo! ⚽` · `📊` · `📅` · `🏆` · `⚡ Vivi la Settimana` · `⚽` |
| Stagione · Coppe | `Si scende in campo! ⚽` · `📊` · `📅` · `🏆` · `⚡ Vivi la Settimana` · `📜 Storico delle coppe` |
| Club | `Si scende in campo! ⚽` · `⚡ Vivi la Settimana` · `🧭` · `🧣` · `🩺 Dr.` · `(medico sociale) · 📋` |
| Carriera · Profilo | `Si scende in campo! ⚽` · `👤` · `🌍` · `⚡ Vivi la Settimana` · `📱 I tuoi seguaci` · `💼` |
| Carriera · Nazionale | `Si scende in campo! ⚽` · `👤` · `🌍` · `⚡ Vivi la Settimana` · `⚽` · `📊` |
| Agente | `Si scende in campo! ⚽` · `🤵 Compito della settimana` · `🔍` · `📋` · `📣` · `🤐` |
| Ufficio | `Si scende in campo! ⚽` · `📈` · `⏳` · `🏋️` · `🏃` · `🧠` |
| Prepartita | `Si scende in campo! ⚽` · `⚽` · `🔥` · `⛅ Parz. nuvoloso` · `📋` · `🔎` |

## Ridondanze · la stessa grandezza, quante volte e dove (412 px, fisarmoniche come le trova il giocatore)

> [21/09 · richiesta PO] Si contano le ETICHETTE, non i numeri: un «14» si ripete per caso, un
> «Assist» no. Due letture con rimedi opposti: **nella colonna** una grandezza ripetuta dentro la
> stessa schermata (da togliere); **nella riga** la stessa grandezza in molte schermate — che non e'
> per forza un difetto (lo stipendio sta bene in Contratto e dall'Agente), ma sopra le quattro
> schermate o e' un cruscotto voluto o e' rumore. Nessuna soglia: e' un censimento.
>
> **LIMITE DICHIARATO, e cambia la lettura**: le otto schermate di carriera condividono la TESTATA
> dell'eroe (OVR, forma, morale, fatica). Una grandezza che risulta su **8 schermate** e' quasi
> sempre quella — cioe' un cruscotto VOLUTO, non una ridondanza. Finche' lo strumento non separa
> testata e corpo, la riga da 8 non accusa nessuno: si legge la COLONNA.

| etichetta | Home fuori carriera | Impostazioni | Creazione | Offerte | Dashboard | Classifica | Calendario | Coppe | Club | Profilo | Nazionale | Agente | Ufficio | Prepartita | schermate |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Stagione |  |  |  | 3 | 7 | 3 | 4 | 5 | 4 | 9 | 8 | 7 | 3 |  | **10** |
| Settimana |  |  |  |  | 7 | 1 | 2 | 1 | 2 | 2 | 2 | 3 | 10 |  | **9** |
| Gol |  |  |  | 1 | 5 | 2 | 1 |  | 2 | 5 | 9 |  |  |  | **7** |
| Fiducia |  |  |  |  | 1 |  |  |  | 1 | 1 | 1 | 1 | 7 | 1 | **7** |
| Partite |  | 1 |  |  | 4 |  | 3 |  | 2 |  | 1 |  | 1 |  | **6** |
| Presenze |  |  |  |  |  |  |  | 1 |  | 6 | 11 |  |  |  | **3** |
| Morale |  |  |  |  | 1 |  |  |  | 3 |  |  |  | 4 |  | **3** |
| Forma |  |  |  |  | 1 |  |  |  | 3 |  |  |  | 1 |  | **3** |
| Valore |  |  |  |  |  |  |  |  |  | 1 |  | 1 | 1 |  | **3** |
| OVR |  |  |  |  |  |  |  |  |  | 3 | 6 |  |  |  | **2** |
| Assist |  |  |  |  | 2 |  |  |  |  | 3 |  |  |  |  | **2** |
| Contratto |  |  |  |  |  |  |  |  |  | 2 |  | 3 |  |  | **2** |
| Fatica |  |  |  |  | 1 |  |  |  |  |  |  |  | 3 |  | **2** |
| Obiettivi |  |  | 1 |  | 2 |  |  |  |  |  |  |  |  |  | **2** |
| Stipendio |  |  |  |  |  |  |  |  |  |  |  | 2 | 1 |  | **2** |
| Media voto |  |  |  |  | 1 |  |  |  | 1 |  |  |  |  |  | **2** |
| Punti |  |  |  |  |  | 1 |  |  |  |  |  |  | 1 |  | **2** |
| Trofei |  |  |  |  |  |  |  |  |  | 2 |  |  |  |  | **1** |

## Dettaglio · DOVE STANNO I PIXEL nelle schermate lunghe (a 412 px)

> [21/09 · rilievo PO «il tab carriera e' lunghissimo»] Sapere che una schermata e' lunga non dice
> quale pezzo la allunga. Qui i blocchi di primo livello dello scorritore, dal piu' alto, con la
> quota sul totale e il testo che portano. Solo sopra le due schermate: sotto non c'e' niente da accorciare.

| schermata | blocco | px | quota | testo |
|---|---:|---:|---:|---|
| Dashboard (2761 px) | 1 | 1249 | 45.2 % | ⚡ Da decidere4Lo sponsor dello scarpino ·  |
|  | 2 | 199 | 7.2 % | 86ATTGrafica ProbeItalia · Attaccante · 28 |
|  | 3 | 185 | 6.7 % | La tua stagione10Partite14Gol6Assist7,4Vot |
|  | 4 | 178 | 6.5 % | Lo spogliatoio🎁Diego D'Amico ti deve una  |
|  | 5 | 145 | 5.3 % | Obiettivi personali›✅ Almeno 4 gol (nella  |
|  | 6 | 135 | 4.9 % | 0AvanzaEscIndietroSpcConferma☕ Sostieni il |
|  | 7 | 101 | 3.6 % | SLRFC Salernum 1919Lega B · St. 12 · G. 10 |
|  | 8 | 79 | 2.9 % | Fiducia del misterFiducioso78/100Popolarit |
|  | 9 | 72 | 2.6 % | ⚡ Vivi la SettimanaSettimana di lavoro› |
|  | 10 | 71 | 2.6 % | Il mondo fuori› |
|  | 11 | 62 | 2.3 % | Il progetto del club› |
|  | 12 | 62 | 2.3 % | Il tuo procuratore: boutique o global?› |
| Carriera · Profilo (2448 px) | 1 | 750 | 30.7 % | 86ATTITAPROBE84TIR81PAS83DRI82VEL80FIS81TE |
|  | 2 | 482 | 19.7 % | NumeriLa stagione, gli anni, i massimi›Que |
|  | 3 | 452 | 18.5 % | Sfide da grande0 su 4 compiute🌍 Vincere u |
|  | 4 | 347 | 14.2 % | TitolareProssimo gradino · Leader5 di 6✓Et |
|  | 5 | 63 | 2.6 % | Premi e traguardiTrofei, premi individuali |
|  | 6 | 63 | 2.6 % | StoriaBiografia, stagioni, diario e ricord |
|  | 7 | 63 | 2.6 % | PersoneIl rivale, i tuoi allenatori, la st |
|  | 8 | 63 | 2.6 % | Contratto e attributiAttributi, contratto  |
| Ufficio (2381 px) | 1 | 1160 | 48.7 % | Acquisti e investimenti›.riga1258{display: |
|  | 2 | 780 | 32.7 % | Staff privato›Nessuno staff privato attivo |
|  | 3 | 423 | 17.8 % | Patrimonio›Sul conto€4,56 mlnOgni settiman |

## 9-quinquies · I CARATTERI RESI (a 412 px, la taglia del PO)

> [G9 · 22/09, collaudo PO «la schermata iniziale e' rimasta completamente fuori standard»] Il provino
> approvato ha UN carattere vero, **Barlow** (+ **Barlow Condensed** per i numerali incolonnati). Una
> schermata che ne rende altri e' fuori standard per costruzione — e finora nessun numero lo diceva:
> si guardava il contrasto, il corpo, il raggio, mai la FAMIGLIA. Qui c'e' la prima famiglia della
> `font-family` calcolata, cioe' quella che il browser usa davvero, con quanti nodi la portano.

| schermata | famiglie | dettaglio (famiglia x nodi) |
|---|---:|---|
| Home fuori carriera | 2 | Barlow Condensed x5 · Barlow x5 |
| Impostazioni | 1 | Barlow x33 |
| Creazione | 2 | Barlow x811 · Barlow Condensed x2 |
| Offerte | 2 | Barlow x62 · Barlow Condensed x1 |
| Dashboard | 2 | Barlow x102 · Barlow Condensed x20 |
| Stagione · Classifica | 2 | Barlow x217 · Barlow Condensed x16 |
| Stagione · Calendario | 2 | Barlow x200 · Barlow Condensed x10 |
| Stagione · Coppe | 2 | Barlow x22 · Barlow Condensed x10 |
| Club | 2 | Barlow x72 · Barlow Condensed x14 |
| Carriera · Profilo | 2 | Barlow x89 · Barlow Condensed x24 |
| Carriera · Nazionale | 2 | Barlow x113 · Barlow Condensed x9 |
| Agente | 2 | Barlow x73 · Barlow Condensed x8 |
| Ufficio | 2 | Barlow x135 · Barlow Condensed x11 |
| Prepartita | 2 | Barlow x35 · Barlow Condensed x2 |

## 9-octies · I CORPI, UNO PER UNO, COL NODO CHE LI PORTA (a 412 px)

> [G13 · 22/09] Stessa lezione delle tinte e del pavimento (G8.8): un elenco di numeri non fa
> trovare il nodo. Qui ogni corpo reso, con quanti nodi lo portano e un esempio — cosi' un corpo
> fuori scala si va a prendere invece di cercarlo a mano nel sorgente.

| schermata | corpi | dettaglio (px x nodi · esempio) |
|---|---:|---|
| Home fuori carriera | 3 | **12** x7 (1) · **13** x2 (ℹ️) · **24** x1 (Nuova carrie) |
| Impostazioni | 3 | **12** x30 (🎧 Audio) · **13** x2 (Informativa ) · **15** x1 (⚙️ Opzioni) |
| Creazione | 5 | **12** x557 (Passo) · **13** x1 (← Home) · **15** x1 (Inizia i pro) · **17** x1 (NOME) · **32** x1 (Crea il tuo ) |
| Offerte | 4 | **12** x53 (Passo) · **13** x5 (FC Rossoneri) · **15** x1 (Scegli →) · **17** x1 (Offerte rice) |
| Dashboard | 6 | **12** x82 (Lega B · St.) · **13** x27 (Lo sponsor d) · **15** x5 (FC Salernum ) · **17** x1 (Grafica Prob) · **20** x1 (⚡ Vivi la Se) · **32** x5 (Home) |
| Stagione · Classifica | 5 | **12** x198 (Lega B · St.) · **13** x12 (⚡ Vivi la Se) · **15** x2 (FC Salernum ) · **20** x1 (+7 sull'obie) · **32** x1 (Stagione: cl) |
| Stagione · Calendario | 4 | **12** x197 (Lega B · St.) · **13** x1 (⚡ Vivi la Se) · **15** x2 (FC Salernum ) · **32** x1 (Stagione: ca) |
| Stagione · Coppe | 4 | **12** x23 (Lega B · St.) · **13** x5 (⚡ Vivi la Se) · **15** x2 (FC Salernum ) · **32** x1 (Stagione: co) |
| Club | 5 | **12** x75 (Stagione 12 ) · **13** x6 (⚡ Vivi la Se) · **20** x1 (FC Salernum ) · **24** x1 (Club) · **32** x2 (Club) |
| Carriera · Profilo | 7 | **12** x87 (Stagione 12 ) · **13** x9 (⚡ Vivi la Se) · **15** x1 (€45 mln) · **17** x8 (Numeri) · **20** x1 (123 mila) · **24** x2 (Carriera) · **32** x5 (Carriera: pr) |
| Carriera · Nazionale | 4 | **12** x119 (Stagione 12 ) · **13** x1 (⚡ Vivi la Se) · **24** x1 (Carriera) · **32** x1 (Carriera: na) |
| Agente | 4 | **12** x64 (Lega B · St.) · **13** x12 (🤵 Compito d) · **15** x3 (FC Salernum ) · **32** x1 (Agente) |
| Ufficio | 4 | **12** x141 (Lega B · St.) · **15** x2 (FC Salernum ) · **32** x1 (Ufficio) · **44** x1 (€4,56 mln) |
| Prepartita | 4 | **12** x30 (Torna alla h) · **13** x3 (FC Salernum ) · **15** x1 (VS) · **17** x1 (Gioca la par) |

## 9-septies · LE TINTE DEL TESTO, UNA PER UNA (a 412 px, la taglia del PO)

> [G14 · 22/09] Il conteggio dice che la Dashboard rende quattordici tinte contro le cinque del
> provino, ma non dice QUALI — e la differenza e' tutta li': una tinta **semantica** (vittoria,
> sconfitta, allarme) e' un'informazione e deve restare; un grigio nato per sbaglio e' debito.
> Qui ogni tinta col numero di nodi e un esempio, in ordine di diffusione.

| schermata | tinte | dettaglio (tinta x nodi · esempio) |
|---|---:|---|
| Home fuori carriera | 3 | `#0d0f14` x5 (Nuova carriera) · `#9aa3b2` x3 (Rivedi intro) · `#f4f1ea` x2 (ℹ️) |
| Impostazioni | 5 | `#f4f1ea` x16 (⚙️ Opzioni) · `#8f98a8` x11 (92) · `#9aa3b2` x4 (🎧 Audio) · `#0d0f14` x1 (Normale) · `#e8b44a` x1 (Informativa su) |
| Creazione | 7 | `#f4f1ea` x260 (Crea il tuo ca) · `#ffffff` x260 (CFM) · `#8f98a8` x255 (← Home) · `#9aa3b2` x23 (2) · `#e8b44a` x9 (Destro) · `#fcd34d` x3 (Passo) · `#0d0f14` x3 (Inizia i provi) |
| Offerte | 4 | `#9aa3b2` x35 (Crea il calcia) · `#f4f1ea` x23 (RSN) · `#fcd34d` x3 (Passo) · `#0d0f14` x2 (Scegli →) |
| Dashboard | 10 | `#f4f1ea` x39 (Home) · `#9aa3b2` x34 (Lega B · St. 1) · `#e8b44a` x28 (7,4) · `#0d0f14` x5 (4) · `#8f98a8` x5 (Non ora) · `#8b7fb8` x4 (PUNTATA) · `#ffffff` x2 (⚡ Vivi la Sett) · `#86efac` x2 (Almeno 4 gol () · `#4ade80` x2 (FATTO) · `#fbbf24` x1 (Nel pieno dell) |
| Stagione · Classifica | 8 | `#9aa3b2` x103 (Lega B · St. 1) · `#f4f1ea` x56 (Stagione: clas) · `#f87171` x26 (0) · `#4ade80` x25 (5) · `#8f98a8` x9 (Club) · `#0d0f14` x8 (P) · `#e8b44a` x5 (SLR) · `#ffffff` x1 (3) |
| Stagione · Calendario | 9 | `#8f98a8` x75 (12) · `#9aa3b2` x39 (Lega B · St. 1) · `#f4f1ea` x35 (Stagione: cale) · `#fcd34d` x25 (2) · `#86efac` x20 (1) · `#e8b44a` x6 (Calendario) · `#fca5a5` x5 (6) · `#4ade80` x4 (Casa) · `#0d0f14` x1 (Stagione) |
| Stagione · Coppe | 4 | `#9aa3b2` x14 (Lega B · St. 1) · `#f4f1ea` x11 (Stagione: copp) · `#e8b44a` x6 (Coppe) · `#0d0f14` x1 (Stagione) |
| Club | 8 | `#9aa3b2` x31 (Stagione 12 · ) · `#f4f1ea` x22 (Club) · `#ffffff` x14 (45) · `#8f98a8` x9 (24) · `#4ade80` x4 (4° · in linea) · `#94a3b8` x3 (40) · `#e8b44a` x2 (Home) · `#0d0f14` x1 (Club) |
| Carriera · Profilo | 12 | `#9aa3b2` x54 (28 anni · FC S) · `#f4f1ea` x31 (Carriera: prof) · `#8f98a8` x7 (Gol) · `#e8b44a` x6 (3) · `#86efac` x5 (28 anni) · `#fcd34d` x3 (19) · `#4ade80` x2 (€45 mln) · `#16a34a` x1 (Titolare) · `#fbbf24` x1 (14) · `#b7707d` x1 (6) · `#60a5fa` x1 (10) · `#0d0f14` x1 (Carriera) |
| Carriera · Nazionale | 10 | `#9aa3b2` x60 (Stagione 12 · ) · `#8f98a8` x29 (Ordine del CT:) · `#f4f1ea` x20 (Carriera: nazi) · `#4ade80` x4 (Prima convocaz) · `#e8b44a` x3 (Nazionale) · `#7d97ca` x2 (Grafica Probe) · `#fcd34d` x1 (1º) · `#ffffff` x1 (Questa stagion) · `#93c5fd` x1 (La tua Naziona) · `#0d0f14` x1 (Carriera) |
| Agente | 8 | `#9aa3b2` x39 (Lega B · St. 1) · `#f4f1ea` x28 (Agente) · `#86efac` x4 (€6 mln) · `#fca5a5` x4 (Fine stagione) · `#8f98a8` x2 (solo a mercato) · `#e8b44a` x2 (€45 mln) · `#fbbf24` x1 (1 stagione) · `#0d0f14` x1 (Agente) |
| Ufficio | 10 | `#9aa3b2` x66 (Lega B · St. 1) · `#f4f1ea` x43 (€4,56 mln) · `#e8b44a` x15 (ogni 4 settima) · `#86efac` x8 (+€220 mila) · `#8f98a8` x3 (Non contati:) · `#0d0f14` x3 (generale) · `#4ade80` x3 (★ consigliato) · `#fcd34d` x3 (vistoso) · `#fca5a5` x1 (−€22 mila) · `#fbbf24` x1 (Servono €440 m) |
| Prepartita | 5 | `#f4f1ea` x21 (SLR) · `#9aa3b2` x11 (Ospite) · `#8f98a8` x2 (VS) · `#ffffff` x2 (Gioca la parti) · `#e8b44a` x1 (La tua squadra) |

## 9-sexies · LO SPAZIO DELLE FIGURINE (a 412 px, la taglia del PO)

> [G12 · 22/09, direttiva PO «predisponi lo spazio dei volti rettangolari in verticale, stile
> panini»] Il riquadro del volto ha un contratto: **rapporto 5:7 verticale**. Qui, schermata per
> schermata, quante figurine ci sono e qual e' lo **scarto peggiore** dal rapporto dichiarato.
> Finche' l'arte non arriva il riquadro mostra il ripiego, ma lo SPAZIO e' gia' quello giusto.

| schermata | figurine | scarto dal 5:7 | tipi |
|---|---:|---:|---|
| Home fuori carriera | 0 | — | — |
| Impostazioni | 0 | — | — |
| Creazione | 11 | 0.9 % | giocatore x11 |
| Offerte | 0 | — | — |
| Dashboard | 0 | — | — |
| Stagione · Classifica | 0 | — | — |
| Stagione · Calendario | 0 | — | — |
| Stagione · Coppe | 0 | — | — |
| Club | 3 | 0.8 % | giocatore x3 |
| Carriera · Profilo | 0 | — | — |
| Carriera · Nazionale | 0 | — | — |
| Agente | 1 | 0.8 % | procuratore x1 |
| Ufficio | 0 | — | — |
| Prepartita | 0 | — | — |

## Dettaglio · i nodi SOTTO IL PAVIMENTO di 11 px (a 412 px, la taglia del PO)

> [G8.8] Stessa lezione della colonna selettore del contrasto: un conteggio non basta a trovare i nodi.
> Qui ogni nodo reso sotto gli 11 px porta corpo, peso, selettore e il testo che mostra.

| schermata | px / peso | occorrenze | selettore | esempio |
|---|---|---:|---|---|
| — | — | 0 | nessuno | — |

## Dettaglio · le 5 coppie testo/fondo peggiori per schermata (a 412 px, la taglia del PO)

> [G8.7] La colonna **selettore** c'era gia' nel dato e non veniva stampata. Senza, un nodo che riceve
> il colore come DATO da un componente condiviso non si trova cercando nel sorgente — e infatti un passo
> si e' chiuso con «non li ho trovati». Un metro che sa dove sta il difetto deve dirlo.

| schermata | rapporto | soglia | testo su fondo | px / peso | occorrenze | selettore | esempio |
|---|---:|---:|---|---|---:|---|---|
| Home fuori carriera | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 3 | `div.cpm-nav-tabs>button:nth-child(2)>div:nth-child(1)` | Rivedi intro |
| Home fuori carriera | 10.09:1 | 4.5:1 | `#0d0f14` su `#e8b44a` | 12 / 800 | 3 | `ol:nth-child(2)>li:nth-child(1)>span:nth-child(2)` | 1 |
| Home fuori carriera | 12.55:1 | 4.5:1 | `#f4f1ea` su `#262b37` | 13 / 400 | 2 | `div:nth-child(4)>button.cpm-press.cpm-focus>span:nth-child(1)` | ℹ️ |
| Home fuori carriera | 16.99:1 | 3:1 | `#0d0f14` su `#f4f1ea` | 24 / 800 | 1 | `div.cpm-slots>button.cpm-press.cpm-focus>span:nth-child(3)` | Nuova carriera |
| Home fuori carriera | 16.99:1 | 4.5:1 | `#0d0f14` su `#f4f1ea` | 12 / 700 | 1 | `div.cpm-nav-tabs>button.cpm-tab-act>div:nth-child(1)` | Home |
| Impostazioni | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 9 | `div:nth-child(1)>div:nth-child(2)>span.cpm-num` | 92 |
| Impostazioni | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 700 | 4 | `div:nth-child(1)>div:nth-child(1)>div:nth-child(1)` | 🎧 Audio |
| Impostazioni | 6.59:1 | 4.5:1 | `#8f98a8` su `#0d0f14` | 12 / 400 | 2 | `div:nth-child(1)>div:nth-child(2)>div.cpm-num` | Versione |
| Impostazioni | 8.78:1 | 4.5:1 | `#e8b44a` su `#1a1e27` | 13 / 700 | 1 | `div:nth-child(2)>div:nth-child(4)>button.cpm-press.cpm-focus` | Informativa sulla privacy |
| Impostazioni | 12.55:1 | 4.5:1 | `#f4f1ea` su `#262b37` | 12 / 700 | 2 | `div:nth-child(2)>div:nth-child(2)>button.cpm-press.cpm-t40` | +15% |
| Creazione | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 2 | `div.cpm-create>div:nth-child(1)>div:nth-child(1)` | 👤 Identità |
| Creazione | 6.34:1 | 4.5:1 | `#8f98a8` su `#11141b` | 12 / 400 | 252 | `div:nth-child(2)>button:nth-child(1)>span:nth-child(3)` | Liga Ibérica |
| Creazione | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 9 | `div:nth-child(1)>div:nth-child(2)>label:nth-child(1)` | Come ti chiami? (obbligato |
| Creazione | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 1 | `div:nth-child(1)>div:nth-child(4)>div.cpm-num` | 170 cm · 63 kg |
| Creazione | 6.59:1 | 4.5:1 | `#8f98a8` su `#0d0f14` | 13 / 400 | 1 | `div:nth-child(1)>div:nth-child(1)>button.cpm-press.cpm-focus` | ← Home |
| Offerte | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 22 | `div:nth-child(1)>div:nth-child(2)>div:nth-child(2)` | Primavera 1 |
| Offerte | 6.69:1 | 4.5:1 | `#9aa3b2` su `#2a1620` | 12 / 400 | 11 | `div:nth-child(1)>div:nth-child(2)>div:nth-child(2)` | Primavera 1 |
| Offerte | 7.54:1 | 4.5:1 | `#9aa3b2` su `#0d0f14` | 12 / 600 | 2 | `ol:nth-child(2)>li:nth-child(1)>span:nth-child(2)` | Crea il calciatore |
| Offerte | 11.48:1 | 4.5:1 | `#0d0f14` su `#fbbf24` | 12 / 800 | 1 | `ol:nth-child(2)>li:nth-child(3)>span:nth-child(1)` | 3 |
| Offerte | 12.55:1 | 4.5:1 | `#f4f1ea` su `#262b37` | 13 / 400 | 2 | `div:nth-child(2)>div:nth-child(1)>button.cpm-press.cpm-focus` | Scegli → |
| Dashboard | 4.63:1 | 4.5:1 | `#8b7fb8` su `#1a1e27` | 12 / 700 | 4 | `div:nth-child(4)>div:nth-child(2)>div:nth-child(3)` | PUNTATA |
| Dashboard | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 13 / 400 | 4 | `div:nth-child(2)>div:nth-child(1)>button.cpm-press.cpm-focus` | Non ora |
| Dashboard | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 1 | `div:nth-child(7)>div:nth-child(1)>div:nth-child(1)` | La tua stagione |
| Dashboard | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 18 | `div:nth-child(2)>div:nth-child(1)>div:nth-child(2)` | Partite |
| Dashboard | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 10 | `div:nth-child(2)>div:nth-child(1)>div:nth-child(3)` | Tre marchi vogliono vedert |
| Stagione · Classifica | 5.02:1 | 4.5:1 | `#ffffff` su `#b45309` | 12 / 800 | 1 | `tr:nth-child(3)>td:nth-child(2)>span.cpm-num` | 3 |
| Stagione · Classifica | 5.12:1 | 4.5:1 | `#f87171` su `#262b37` | 12 / 400 | 1 | `tbody:nth-child(2)>tr:nth-child(4)>td:nth-child(7)` | 1 |
| Stagione · Classifica | 5.57:1 | 4.5:1 | `#9aa3b2` su `#262b37` | 12 / 400 | 4 | `tbody:nth-child(2)>tr:nth-child(4)>td:nth-child(4)` | 10 |
| Stagione · Classifica | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 9 | `thead:nth-child(1)>tr:nth-child(1)>th:nth-child(3)` | Club |
| Stagione · Classifica | 6.03:1 | 4.5:1 | `#f87171` su `#1a1e27` | 12 / 400 | 13 | `tbody:nth-child(2)>tr:nth-child(1)>td:nth-child(7)` | 0 |
| Stagione · Calendario | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 600 | 48 | `div:nth-child(1)>div:nth-child(12)>div:nth-child(1)` | LAR |
| Stagione · Calendario | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 27 | `div:nth-child(1)>div:nth-child(1)>div:nth-child(12)` | 12 |
| Stagione · Calendario | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 26 | `button.cpm-press.cpm-focus>span:nth-child(1)>span:nth-child(1)` | Il prossimo passo |
| Stagione · Calendario | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 5 | `div.cpm-nav-tabs>button:nth-child(1)>div:nth-child(1)` | Home |
| Stagione · Calendario | 7.24:1 | 4.5:1 | `#9aa3b2` su `#11141b` | 12 / 700 | 6 | `div.cpm-tabs40>button.cpm-focus>span:nth-child(2)` | Classifica |
| Stagione · Coppe | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 5 | `div.cpm-nav-tabs>button:nth-child(1)>div:nth-child(1)` | Home |
| Stagione · Coppe | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 2 | `button.cpm-press.cpm-focus>span:nth-child(1)>span:nth-child(1)` | Il prossimo passo |
| Stagione · Coppe | 7.24:1 | 4.5:1 | `#9aa3b2` su `#11141b` | 12 / 400 | 3 | `div:nth-child(1)>div:nth-child(2)>div.cpm-leggi289` | Non sei in gara quest'anno |
| Stagione · Coppe | 7.24:1 | 4.5:1 | `#9aa3b2` su `#11141b` | 12 / 700 | 2 | `div.cpm-tabs40>button.cpm-focus>span:nth-child(2)` | Classifica |
| Stagione · Coppe | 7.54:1 | 4.5:1 | `#9aa3b2` su `#0d0f14` | 12 / 400 | 2 | `div.cpm-career>header:nth-child(1)>span.cpm-num` | Lega B · St. 12 · G. 10/34 |
| Club | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 7 | `div:nth-child(1)>div:nth-child(1)>div:nth-child(2)` | ✨ Forma e morale |
| Club | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 2 | `div:nth-child(8)>button.cpm-press.cpm-t40>span.cpm-num` | 24 |
| Club | 6.51:1 | 4.5:1 | `#94a3b8` su `#1a1e27` | 13 / 700 | 3 | `div:nth-child(1)>div:nth-child(3)>div.cpm-num` | 40 |
| Club | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 15 | `div:nth-child(4)>section:nth-child(2)>div:nth-child(1)` | La stagione |
| Club | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 13 | `button.cpm-press.cpm-focus>span:nth-child(1)>span:nth-child(1)` | Il prossimo passo |
| Carriera · Profilo | 4.94:1 | 3:1 | `#b7707d` su `#11141b` | 17 / 800 | 1 | `div:nth-child(1)>div:nth-child(3)>div.cpm-num` | 6 |
| Carriera · Profilo | 5.01:1 | 4.5:1 | `#16a34a` su `#0e231b` | 12 / 700 | 1 | `div:nth-child(3)>div:nth-child(1)>span:nth-child(2)` | Titolare |
| Carriera · Profilo | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 3 | `div:nth-child(4)>span:nth-child(2)>span.cpm-num` | stima alla settimana |
| Carriera · Profilo | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 1 | `div:nth-child(2)>button.cpm-press.cpm-t40>span.cpm-num` | 3 |
| Carriera · Profilo | 6.34:1 | 4.5:1 | `#8f98a8` su `#11141b` | 12 / 400 | 3 | `div:nth-child(1)>div:nth-child(2)>div:nth-child(1)` | Gol |
| Carriera · Nazionale | 5.55:1 | 4.5:1 | `#7d97ca` su `#182032` | 12 / 900 | 2 | `div:nth-child(2)>div:nth-child(2)>div:nth-child(1)` | Grafica Probe |
| Carriera · Nazionale | 5.60:1 | 4.5:1 | `#8f98a8` su `#182032` | 12 / 400 | 6 | `div:nth-child(2)>div.cpm-num>span:nth-child(1)` | FC Salernum 1919 |
| Carriera · Nazionale | 5.60:1 | 4.5:1 | `#8f98a8` su `#182032` | 12 / 900 | 1 | `div:nth-child(2)>div:nth-child(2)>span.cpm-num` | 2º |
| Carriera · Nazionale | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 2 | `div:nth-child(2)>div:nth-child(1)>div.cpm-leggi289` | Ordine del CT: livello (OV |
| Carriera · Nazionale | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 48 | `button.cpm-press.cpm-focus>span:nth-child(1)>span:nth-child(1)` | Il prossimo passo |
| Agente | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 1 | `div:nth-child(1)>div:nth-child(6)>button.cpm-press.cpm-focus` | Cambia procuratore |
| Agente | 6.34:1 | 4.5:1 | `#8f98a8` su `#11141b` | 12 / 400 | 1 | `button.cpm-press>span:nth-child(2)>span:nth-child(2)` | solo a mercato aperto |
| Agente | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 13 | `div:nth-child(1)>div:nth-child(2)>div:nth-child(2)` | Scegline uno: vale fino al |
| Agente | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 5 | `div.cpm-nav-tabs>button:nth-child(1)>div:nth-child(1)` | Home |
| Agente | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 700 | 3 | `div:nth-child(3)>div:nth-child(1)>div:nth-child(1)` | Da fare ora |
| Ufficio | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 400 | 1 | `div:nth-child(2)>div:nth-child(1)>span:nth-child(1)` | · morale e fiducia del mis |
| Ufficio | 6.34:1 | 4.5:1 | `#8f98a8` su `#11141b` | 12 / 400 | 2 | `div:nth-child(1)>div:nth-child(2)>div:nth-child(5)` | Non contati: |
| Ufficio | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 33 | `div:nth-child(1)>div:nth-child(1)>div:nth-child(1)` | Sul conto |
| Ufficio | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 600 | 10 | `div:nth-child(2)>div:nth-child(1)>span:nth-child(1)` | · livello 1/3 |
| Ufficio | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 800 | 1 | `div:nth-child(2)>div.riga1258>button.cpm-t40` | COMPRA |
| Prepartita | 5.74:1 | 3:1 | `#8f98a8` su `#1a1e27` | 15 / 800 | 1 | `div:nth-child(2)>div:nth-child(1)>div:nth-child(2)` | VS |
| Prepartita | 5.74:1 | 4.5:1 | `#8f98a8` su `#1a1e27` | 12 / 700 | 1 | `div:nth-child(3)>div:nth-child(1)>div:nth-child(1)` | Il mister · come vincerla |
| Prepartita | 6.56:1 | 4.5:1 | `#9aa3b2` su `#1a1e27` | 12 / 400 | 7 | `div:nth-child(1)>div:nth-child(3)>div:nth-child(3)` | Ospite |
| Prepartita | 7.24:1 | 4.5:1 | `#9aa3b2` su `#11141b` | 12 / 400 | 3 | `div:nth-child(2)>div:nth-child(2)>div:nth-child(1)` | Avversario |
| Prepartita | 7.24:1 | 4.5:1 | `#9aa3b2` su `#11141b` | 12 / 700 | 1 | `div:nth-child(2)>div:nth-child(1)>span:nth-child(1)` | Il piano |

## Fuori portata di questa sonda (dichiarato, non misurato)

- Il **telefono vero** del PO: font di sistema, sub-pixel, tocco, GPU, fps, barra di sistema, notch.
- Il **tema scuro**: questa corsa misura il tema chiaro (`cpm-dark=0`); si misura a parte con `CPM_TEMA=scuro`.
- Tutto cio' che si vede **giocando**: HUD di partita, telecronaca, highlight, scena 3D, fine partita, cerimonie.
- Gli **stati** (premuto, attivo, disabilitato, focus) e le transizioni: le animazioni sono portate al termine prima di misurare.
- I **fondi a gradiente/immagine**: il contrasto su quei nodi e' escluso, non stimato.
- L'**altezza**: niente e' misurato sull'overflow verticale o sulla lunghezza della pagina.

