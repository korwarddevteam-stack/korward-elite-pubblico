# Giro 3317 · PO-3544 — l'autista del pullman arriva senza fermare la scena

Richiesta: Antonio 27/12 14:31 «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano»; voce successiva dopo il 3316.

## Censimento (sito dist-web, percorso vero col salvataggio di carriera, 384x758, CPU 2×, sonda carico-3033 con CPM_VERO)
34 scene, tre casi: prima installazione (modelli dalla rete a 2 MB/s), seconda apertura, app riaperta (modelli e abiti sul telefono).
- **Dopo il velo** (buco piu' lungo fra due fotogrammi con la scena gia' a schermo): sotto 0,8 s ovunque, tranne il **pullman**: 2,1-2,4 s alla prima installazione, 1,0-1,2 s ad app riaperta.
- **App riaperta** (il caso di tutti i giorni): 2-10 s quasi tutte; la piu' lenta e' la parata del titolo, 16-19 s. Profilo: 7,5 s di lavoro della scheda grafica simulata del banco e 2,6 s di disegno, vestiti 1,2 s, volti 0,8 s. Niente di grosso da prendere senza il telefono.
- Parata alla seconda apertura 13 s: e' la sonda. Le 23 persone sono sempre le stesse (chiavi fisse) ma la prima apertura si chiude con 11 volti ancora da cuocere e la seconda li finisce. Nel gioco la parata si vede una volta.

## Causa (pullman)
La scena si apre prima dell'autista (`noVelo1029`: il suo volto puo' arrivare a scena aperta), e il corpo dell'autista si costruiva e vestiva in un compito solo (`_autista2450` → `_drena720`): 0,7-0,8 s di pagina ferma ad app riaperta, 1,8-2,0 s alla prima installazione, con la scena gia' visibile.

## Correzione (src/16)
- `_aFette3317`: lo stesso generatore `_autista2450g` va avanti a fette di 40 ms fra un fotogramma e l'altro (come `_pezzi1521`, ma senza trattenere il velo).
- Quattro `yield` in piu' dentro `_autista2450g` (dopo il corpo, dopo la tuta, dopo la corporatura, dopo la figurina): fette piu' corte. Il corpo entra nel suo gruppo solo da vestito (`g.add(av)` dopo), quindi a schermo non si vede niente di mezzo; il percorso sincrono di prima (`_drena720`) non cambia.
- Rosso `__CPM_NO_G3317` (= percorso di prima). Testimone `__CPM_W3317` {pezzi, mx, t} in entrambi i bracci.

## Misure (coppie alternate)
| | compito piu' lungo dell'autista, app riaperta | prima installazione | buco dopo il velo, prima installazione |
|---|---|---|---|
| prima | 708 · 751 · 760 · 769 · 773 · 817 ms (1 pezzo) | 1.805-2.062 ms | 1,9-2,2 s |
| dopo | 181 · 184 · 184 · 186 · 190 · 201 ms (5-6 pezzi) | 1.253-1.344 ms | 1,4-1,6 s |

Alla prima installazione resta una sola pittura della giacca (~1,3 s, un passo di `_vesti573g`); poi l'abito sta sul disco (3034) e non si ridipinge.
Autista identico: stesse maglie, materiali e trame (stesso insieme nei due bracci). E' seduto circa 1 s piu' tardi (3,7 s invece di 2,5-2,7 s dopo l'apertura, sul banco), prima che il pullman arrivi al suo posto (5,2 s di tempo di scena). Non confermato sul telefono.

## Guardiano
`npm run autista-3317` (= `carico-3033.mjs --autista`, ~2 min): pullman ad app riaperta, l'autista in >= 3 pezzi e nessun pezzo oltre 400 ms. Verde 5 pezzi / 201 ms; rosso `CPM_ROSSO3317=1` 1 pezzo / 758 ms → esce 1. Riga MAPPA src/16.

## Esito
Catena `node ci-runner.mjs giro autista-3317`: **18/18 verdi**.
