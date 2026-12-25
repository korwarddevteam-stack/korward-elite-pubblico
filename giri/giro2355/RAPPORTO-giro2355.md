# Giro 2355 · PO-2582 — la prova del sito rallenta anche i modelli compressi

Trovato durante il giro 2354. La prova del sito (`tests/visual/prova-sito.mjs`, giro 1199) fa passare i file pesanti da un tubo a
banda condivisa per emulare la rete del telefono (2000 KB/s, 80 ms). L'espressione del tubo finiva con `(\?|$)` subito dopo
l'estensione. Così i `.glb.gz`, che il sito scarica davvero dal giro 1552, passavano a velocità piena.

## Misura (dist-web, partita intera, stesso banco)
| | file pesanti | fuori dal tubo | MB nel tubo | velo massimo | durata |
|---|---|---|---|---|---|
| espressione di prima (`CPM_NO_G2355=1`) | 53 | 28 | 2,7 | 19,0 s | 216 s |
| con `(\.gz)?` | 54 | 0 | 11,1 | 19,3 s | 222 s |

Il velo non cambia: i modelli arrivano comunque prima che il velo si apra (giro 2354). La prova però giudicava una rete che non era
quella del telefono, e su una rete più lenta (`CPM_KBS`) la differenza sarebbe stata nascosta.

## Correzione e guardiano
- Le estensioni del tubo accettano anche `.gz`.
- Ogni richiesta pesante sotto `/assets/` viene contata. Se una passa fuori dal tubo, la prova esce rossa («strumento: la rete del
  telefono non vale per loro»).
- `npm run tubo-2355`: prima il braccio verde, poi il rosso `CPM_NO_G2355=1` (espressione di prima), che deve bocciare.

Nessun codice di gioco toccato.

## Giro dei controlli
`ci-runner giro tubo-2355`: 17 su 18 verdi. Unico rosso schermate-97 D17, già rosso su main 699.
