# Giro 1214 (PO-1440): il laboratorio delle teste non trovava `_arrivo1073`

**Rossi del treno del 22/12:** teste-470, 488, 496, 568 e 597 (e, per la stessa via, 624, stempiati-554 e gli altri controlli delle teste) uscivano tutti «non giudicato: 0 teste» oppure «testa non pronta».

## Causa: il laboratorio, non il gioco
`tests/visual/teste-470.html` carica soltanto il pezzo `TESTE470-INIZIO…FINE` di src/16.

Il giro 1073 (578dfe2c, 21/12) ha messo in `testa470` la chiamata `_arrivo1073(U,av,'testa470')`, che però è definita fuori da quel pezzo (src/16, riga ~4530). Sul banco la chiamata generava un `ReferenceError`; `testa470` lo raccoglieva nel suo `catch` e restituiva `false`. Così nessuna testa arrivava mai pronta.

È lo stesso caso del giro 1039 (`_veloAttivo1029`). Nel gioco la funzione esiste e le teste sono a posto.

Misurato con una copia di `testa470` che rilancia l'errore: `ReferenceError: _arrivo1073 is not defined`.

## Correzione (`teste-470.html`)
Se `_arrivo1073` manca, il laboratorio la sostituisce con una funzione vuota che restituisce 0: fuori dalla scena non serve a niente. `window.__CPM_NO1214` (via `CPM_LABFLAG=__CPM_NO1214`) rimette il laboratorio di prima.

## Misura
| Prova | Esito |
|---|---|
| `CPM_SOLO=29 node teste-470-guardiano.mjs` | ✅ verde, 0 fallite, 0 non giudicate |
| stessa prova con `CPM_LABFLAG=__CPM_NO1214` | ❌ «testa non pronta» su lod0 e lod2 (il rosso del treno) |
| catene complete (`npm run`) | teste-496 ✅ 242 s · teste-470 ✅ 971 s · teste-488 ✅ (rosso 488 su E1 E2 E4 E5 E6) · teste-568 ✅ · teste-597 ✅ |

Gli altri controlli delle teste (624, stempiati-554, teste-chiare-532, barba-589, basetta-620, pizzetto-667, attaccatura-414, visi-493, volti-507) si rifanno sul banco a parte.
