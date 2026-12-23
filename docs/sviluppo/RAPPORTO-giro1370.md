# Giro 1370 · PO-1597 — Offerta: «La situazione del club» senza numeri a capo

**Trovato col censimento 1246 rifatto** (stagione lunga, 360 px col testo +30%): nell'offerta ufficiale il riquadro «La situazione
del club» metteva quattro numeri in quattro colonne strette, e andavano a capo a metà: «11ª su / 18», «7 · 5 / · 8», «V · N / · P».
Misurato sull'offerta vera (`forceOffer`) per 56 club di tutte le leghe (fino a 4 per lega):

| taglia | caselle a capo prima | dopo |
|---|---|---|
| 360x800, testo +30% | 118 | 0 |
| 412x915, testo +30% | 33 | 0 |
| 360x800, testo normale | 6 | 0 |
| 412x915, testo normale | 0 | 0 (resta a 4 colonne) |

**Correzione (src/18):** cifre ed etichette su una riga; dopo il disegno il riquadro prova quattro colonne e, se una casella non ci
sta, passa a due per riga (2x2, con più aria fra le righe). Testi identici. Rosso `__CPM_NO_G1370`.

**Guardiano:** `npm run offerta-club-1370` (verde + `--rosso`, il rosso cade a 360 col testo grande), riga MAPPA src/18.
Foto: `giri/giro1370/offerta-situazione-prima-dopo.jpg`.

**Controlli girati:** offerta-club-1370 verde 4/4 · rosso cade · offerta-1247 · offerta-249 · offerta-nomi-1305 (verde; il braccio rosso
è andato oltre il tempo per la macchina carica, non rifatto) · test:logic 81/81 · design-system · mappa-unica.
