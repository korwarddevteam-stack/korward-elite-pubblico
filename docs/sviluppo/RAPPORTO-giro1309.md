# Giro 1309 · PO-1536 — Intervista sul telefono: le tre risposte si vedono senza scorrere

**Trovato col censimento** (stagione vera, 360 px col testo +30%) e misurato con l'intervista vera (`forceInterview`): il riquadro delle
risposte era alto al massimo 71vh e scorreva dentro. Dove si sceglie non si deve scorrere, e invece:
| taglia | prima (rosso) |
|---|---|
| 360x800, testo +30% | dopo vittoria/sconfitta 1-2 risposte tutte sotto lo schermo (fondo 920-956 su 800) |
| 412x915, testo +30% | 1 risposta fuori in 2 casi su 6 (fondo 927-962 su 915), il riquadro scorre in 4 |
| 360x800, testo normale | risposte dentro, ma il riquadro scorre in 4 casi su 6 |

**Correzione (src/18):** sul telefono (fino a 600 px) un effetto misura il riquadro (`.cpm-pan150` dentro `intervista231`) a ogni passo
dell'intervista e al cambio di misura: se il contenuto non ci sta il riquadro sale sopra la scena 3D fino a lasciarne 56 px (resta la
striscia «LIVE · Conferenza stampa» col risultato). Se ci sta, nulla cambia. PC invariato (composizione del giro 416). Rosso `__CPM_NO_G1309`.

**Dopo:** 18/18 interviste (vittoria, sconfitta, settimana, due volte, tre taglie) con le tre risposte a vista e il riquadro fermo;
fondo massimo 745 su 800 a 360 col testo grande.

**Guardiano:** `npm run intervista-1309` (verde + `--rosso`), riga MAPPA src/18. Foto: `giri/giro1309/intervista-prima-dopo.jpg`.

**Controlli girati:** intervista-1309 verde 3/3 · rosso CADE · intervista (2D) · intervista-pc-416 · sala-1187 · sala-1360 · toast-247 ·
test:logic 81/81 · design-system · mappa-unica. **Non girato qui:** intervista-231 (gioca partite intere, ~15 min, oltre il tetto di una
chiamata; è a 1280 px, fuori dal campo di questa modifica).
