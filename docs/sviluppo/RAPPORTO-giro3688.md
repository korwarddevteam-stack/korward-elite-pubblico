# Giro 3688 · PO-3915 — il seguito si prepara anche se la scena si è aperta un attimo prima di essere pronta

**Richiesta (Antonio 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

**Difetto.** Sui telefoni da 2-3 GB lo stadio del club nuovo si monta mentre si guardano le visite mediche (giro 3659), ma solo se le visite risultavano «pronte». Aperte un attimo prima, quel segno non arrivava più: l'arrivo restava in fila per tutto il tempo e si apriva freddo. Lo stesso vale per visite dopo la firma e parata dopo il gala. Trovato perché `seguito-3659` cadeva a volte, anche senza le modifiche del 3687.

**Correzione (`src/16`, `_aperta3688` dentro `_segue3656`).** Una scena preparata, davanti da più di un secondo e senza veli su, conta come aperta: il suo seguito parte. Il pullman tiene il suo segno. Rosso `__CPM_NO_G3688`.

**Misure (banco, CPU x2, 2 GB dichiarati, bracci in parallelo).** Dalla fine delle visite allo stadio: 6,26 → 0,32 s. Telefono vero non misurato.

**Guardiano.** `npm run seguito-meta-3688` (caso di `pronta-3548.mjs`): la firma si chiude 6 s dopo l'inizio del montaggio delle visite; M pretende che fossero davvero a metà, B giudica l'arrivo. Rosso: cade B e solo B.
