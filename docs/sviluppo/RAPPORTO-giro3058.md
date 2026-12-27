# Giro 3058 · PO-3285 — la prima azione 3D parte senza il fermo della scheda grafica

Antonio 26/12 17:21: «spingi sulle ottimizzazioni».

**Difetto misurato** (robot a tocchi veri, senza ?cpmtest=1, processore pieno, grafica software): i primi due fotogrammi della prima azione 3D duravano 1,4-2,1 s e 0,8-1,3 s,
senza un programma ne' una trama nuovi. La prova sotto l'attesa (720b) disegnava su un bersaglio 4x4 a parte; i disegni preparati per quel formato non valgono per lo schermo
e si rifacevano al primo disegno vero (spiegazione coerente con le misure: disegnando prima sullo schermo il fermo cala).

**Correzione** (src/12, `_provaA720b`, `_schermo3058`): la stessa prova va in un angolo 4x4 dello schermo finche' l'attesa lo copre. La passata rimandata del 2920, a partita in corso, resta sul bersaglio.
Rosso `__CPM_NO_G3058`, testimone `__CPM_W3058`.

| due prove per braccio, alternate | prima | dopo |
|---|---|---|
| fotogramma piu' lungo all'apertura della prima azione | 2,09 · 1,41 s | 0,63 · 0,59 s |
| secondo fotogramma piu' lungo dell'apertura | 0,91 · 0,83 s | 0,29 · 0,30 s |
| durata dell'attesa «Si entra in campo» | 12,9 · 11,8 s | 12,6 · 12,4 s |

**Scartato**: la stessa preparazione a pezzi durante il campo 2D (metteva pezzi da 0,6-0,8 s nel 2D e toglieva solo meta' del fermo).

**Limite**: misurato con grafica software; quanto si guadagna su un telefono vero non e' confermato (dipende dalla scheda grafica).

**Controlli**: prova-schermo-3058 (verde 23 pezzi sullo schermo, rosso 0; immagine dell'ingresso piena in entrambi), test:logic, mappa-unica, check-src. Non girati: gate completo, partita-vera, career-critical.
