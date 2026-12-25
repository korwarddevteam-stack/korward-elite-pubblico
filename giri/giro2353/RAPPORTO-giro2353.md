# Giro 2353 · PO-2580 — la prova del sito misura il velo dentro la pagina

Richiesta (coordinatore 25/12 05:23): la prova-sito della 7.999.704 scriveva «velo massimo 0 s» (3 passate su 3) contro 6,7 e 15,3 s
sulla 703.

## Causa (misurata)
Il velo c'è, e dura uguale nelle due versioni. Misurato con un registro in pagina (controllo a ogni fotogramma), dall'apertura alla
chiusura del velo d'ingresso (`attesa196`):

| versione | passate | velo a schermo |
|---|---|---|
| 7.999.703 | 3 | 17,5 · 24,3 · 27,4 s |
| 7.999.704 | 3 | 24,8 · 25,4 · 19,7 s |

Sotto il velo la pagina è occupata: il campione della prova che vede il velo è l'ultimo per 28-33 s (703: 20,9 → 49,2 s; 704: 26,2 →
59,4 s), e quando la prova torna il velo non c'è più. Con un solo campione la durata calcolata è 0. Se la prova riesce a prendere due
campioni dentro il velo, legge qualche secondo; da qui i 6,7/15,3 s della 703 e gli 0 s, ma il valore è casuale. Nei fotogrammi
filmati delle due versioni l'immagine è la stessa; nessun vuoto nero senza velo.

## Correzione (solo strumento, `tests/visual/prova-sito.mjs`)
Un registro in pagina (`window.__CPM_VELO2353`, `requestAnimationFrame`, tempi di `performance.now`) segna apertura e chiusura di
ogni velo; la durata vera vale per `veloMax` e per il limite `VELO` (45 s). Un velo visto da un campione ma misurato 0 s rende la
prova rossa (strumento cieco). Gioco non toccato.

## Guardiano `npm run velo-2353`
Verde: 7.999.699 + ramo, partita intera, velo massimo **24,4 s** (prima: 0 s), PASS.
Rosso `CPM_NO_G2353=1` (solo il campionamento di prima): «velo visto a schermo ma misurato 0 s», boccia.

## Giro dei controlli
`ci-runner giro velo-2353` (allora velo-2171), 16 su 18 verdi. Rossi: schermate-97 D17, già rosso su main 699; migrazione-194, uscito
rosso mentre sullo stesso banco giravano le mie misure del velo e verde da solo 3 su 3 (ramo due volte, main 699 una). ⚠️ La prova-sito
rallenta solo `.glb` e immagini, non i `.glb.gz` che il sito scarica: è una voce a parte, non corretta qui. Numero dal treno: 2353 /
PO-2580 (proposto come 2171).
