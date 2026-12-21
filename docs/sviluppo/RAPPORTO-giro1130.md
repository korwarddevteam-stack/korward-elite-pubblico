# Giro 1130 (provvisorio) · PO-1360 (provvisorio) — pagina leggera all'avvio

**Voce nuova:** «avvio-233 rosso: la pagina pesa 3,54 MB in rete e 10,1 MB su file».

## Misura
- Il rosso misurava `CARRIER-MANAGER-AV.html` del repo, cioè il sorgente di sviluppo (10,6 MB). Dentro: ~4 MB di commenti.
- Dal giro 237 il sito pubblica `dist-web` (JSX già tradotto, commenti tolti), dal giro 1070 diviso in `lib-<impronta>.js` + `app-<impronta>.js`, anche all'indirizzo `CARRIER-MANAGER-AV.html`. Nessun telefono scarica il sorgente.
- Ma anche il sito era sopra la soglia di file: app 8,43 MB perché Babel scriveva il codice indentato (2,7 MB di spazi e a capo).

## Correzione
- `tools/build-dist.mjs`: traduzione con `compact: true` (solo spazi tolti, nomi e logica identici). App 8,43 → 5,77 MB, sul filo 1,93 → 1,68 MB. Ritirata `CPM_DIST_LARGO=1`.
- `avvio-233` parte (1) costruisce `dist-web` come il deploy e misura quello. Soglie invariate (3,5 / 8,5 MB).

## Numeri (parte 1, 375x667, primo avvio)
| | sul filo | file |
|---|---|---|
| sorgente (vecchia misura) | 3,54 MB | 10,1 MB |
| sito, codice indentato (`CPM_DIST_LARGO=1`) | 2,37 MB | 9,57 MB ✗ |
| sito, codice compatto | **2,12 MB** | **6,91 MB** ✓ |

## Verifiche
- web-237 verde + rosso riuscito (menu in 274 ms) · avvio-1070 verde + rosso riuscito (riapertura 0,26 MB dalla cache).
- avvio-233 completo e memoria-1076: treno a mano su Actions (vedi messaggio del thread).
