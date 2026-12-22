# Giro 1219 (PO-1445): la pre-partita con il testo ingrandito dal telefono

**Rosso del treno 22/12:** testo-grande-400, «2 difetti nuovi fuori dall'elenco dei noti».

## Il difetto (nel gioco)
Il 21/12 (e6310aa8, giro 1160P: «prepartita senza scroll a 412x816») le informazioni sullo stadio sono passate da due a **tre colonne fisse**. Con il testo del telefono al 200 %:
- a 360 px «SPETTATORI» finisce sopra «METEO» (si sovrappongono per il 36 %);
- a 360 e a 375 px il meteo «🌧️ Pioggia» viene tagliato con i puntini.

L'ingrandimento è quello del sistema (`text-size-adjust`), non l'opzione «Testo grande» del gioco: per questo una condizione su `testoGrande234()` non lo vedeva (prima prova scartata). Anche una griglia in `em` non lo vedeva (seconda prova scartata), perché il contenitore non ha testo suo e il sistema non lo ingrandisce.

## Correzione (src/13 + interruttore `_g1219` in src/01)
Le informazioni sono ora una fila che va a capo:
- Stadio sta sempre su una riga sua;
- Spettatori, Meteo e Orario si dividono la riga (`flex: 1 1 0`) e nessuno scende sotto la larghezza del proprio contenuto (`min-width: max-content`).

A testo normale la disposizione resta quella del giro 1160P. Rosso `__CPM_NO_G1219`: la griglia fissa a tre colonne.

## Misura
| Prova | Esito |
|---|---|
| `testo-grande-400` (pre-partita, 360/375/412 px, scale 100/130/200 %), braccio verde | ✅ VERDE: 9 misure, nessun difetto nuovo |
| stesso, rosso (`CPM_ROSSO400=1219`) | ❌ ROSSO: gli stessi 2 difetti del treno |
| testo normale, 412x816 · 360x800 · 390x844 | identico al rosso: 2 file, alto 70 px, niente da scorrere (il giro 1160P regge) |
| catena grafica | test:logic ✅ · save-compat 15/0 ✅ · design-system ✅ · griglia-mobile 14 schermate × 5 larghezze ✅ · career-critical ✅ |
