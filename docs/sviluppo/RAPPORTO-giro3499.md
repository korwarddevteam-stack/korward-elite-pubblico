# Giro 3499 · PO-3726 — «Avvia Stagione» non ferma più la pagina

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Causa (profilo, processore ×2)
Al tocco si montava la piazza col pullman: il primo disegno partiva dentro il montaggio e pretendeva tutti i programmi della scheda grafica insieme. Pagina ferma 1,0-1,1 s al tocco e altri 1,3-1,6 s all'arrivo dei corpi.

## Cosa cambia
- La piazza si monta dietro la Home di inizio stagione (chiave `partenza`), poi il campo del ritiro (giro 3498). Insieme solo da 6 GB in su, o se il telefono non dichiara la memoria; sotto, solo il campo come prima. Non su schermi da 900 px in su.
- I compagni aspettano il loro volto prima del tocco. Chi il volto non ce l'ha ancora non si disegna (giro 3397): ora spariscono anche la sua borsa e la sua ombra, che restavano da sole (succede nella versione online).
- Si comincia a salire quando la scena si vede.
- Preparazione a pezzi (`_fette3441`): si aspetta che la scheda grafica abbia finito il pezzo prima (segnale `fenceSync`, al massimo 1,5 s). Vale per tutte le scene preparate.

## Misure (banco, processore ×2, scheda simulata; telefono vero non misurato)
| | prima | dopo |
|---|---|---|
| tocco → pullman visibile, 15 s di Home | 3,6-5,7 s | 0,5-0,9 s |
| fermo più lungo dal tocco | 1,0-1,7 s | 0,2-0,5 s |
| toccato dopo 1,5 s di Home | 4,4-5,1 s | 4,5 s (uguale) |

Pronta dietro la Home, volti compresi, in circa 20 s.

Memoria con piazza e campo pronti dietro la Home: +12 MB di oggetti e +4 di trame (la scheda grafica non è misurata). Dopo due partite 183 MB, 0 scene vive. `memoria-2483` parte A, 30 scene di fila: +20 MB qui e +20 MB su main 795, tetto 20: è al limite anche senza questo giro, e una corsa su due qui ha dato 21 (rossa).

## Prove
Catena `giro` 18/18 verdi. Verdi anche `pronta-3498`, `pronta-3441`, `pronta-3464`, `pronta-3437` (braccio verde), `apertura-3d-3341`, `ritiro-foto-3338` (due volte). Quest'ultimo era diventato instabile: il banco leggeva il campo ancora nascosto dietro il pullman; `apriRitiro` (`misura-489.mjs`) ora aspetta quello che si vede.

## Provato e scartato
Toccato in fretta: disegno a pezzi o attesa dei programmi. La pagina non si fermava, ma il pullman arrivava 1-3 s dopo.

## Guardiano
`npm run pronta-3499` (verde + rosso `__CPM_NO_G3499`), righe src/16 e src/18|10 della MAPPA. Unione con main 795: `_fette3441` segue il giro 3490 (un materiale nuovo per pezzo), tolte le fette variabili del 3498.
