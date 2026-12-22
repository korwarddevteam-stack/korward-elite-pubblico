# Giro 1211 (PO-1437) — scene-178: lo strumento faceva sparire i renderer

## Rimisura
- scene-178 era rosso su 25 voci, tutte «non giudicato»: «nessun renderer vivo», «S1 campione non letto», «S3 nessun fotogramma». La stessa cosa c'era nel treno 17-18/12.
- Anche «GLB non pronto» e «corpi intro non pronti» in partita e nell'intro: senza renderer non si disegnava niente.

## Causa: è lo strumento
`INIT178` (lib/colore178.mjs, gemello in giro170-lib.mjs) avvolge `THREE.WebGLRenderer` con un getter/setter.

Da allora il gioco avvolge a sua volta `WebGLRenderer` in tre punti, con `THREE.WebGLRenderer=N` dove N costruisce sul valore letto prima:
- src/16 `__mf2`;
- src/16 `__v1029`;
- src/19 `__m1075`.

Il setter dello strumento metteva N al posto della classe di three. Così il suo involucro W costruiva su N, e N su W: ricorsione infinita, `RangeError: Maximum call stack size exceeded` dentro il `try` del gioco, che usciva senza renderer. Nel gioco vero, senza lo strumento, non succede niente di questo.

Misura in pagina, dopo il caricamento, con `new THREE.WebGLRenderer().render(...)`:

| Strumento | Esito | Renderer registrati |
|---|---|---|
| di prima (`__CPM_NO1211`) | RangeError | 0 |
| nuovo | ok | 1 |

## Correzione (solo strumento)
- La classe di three resta in O e W costruisce sempre su O.
- La versione del gioco va in G, e il getter restituisce G. Quindi gli involucri del gioco restano esterni e funzionano come in produzione.
- `window.__CPM_NO1211` rimette il comportamento di prima.

## Misura
`npm run scene-178` completo, con i bracci verde, rosso e rosso 331, è verde:
- 🟢 S1 campione ≤ 2,0 su ogni club e scena, S2 bandiere ≤ 6,0, S3 eroe dentro il quadro (tel), S4 folla a sagome;
- ✅ prova del rosso (`__CPM_NO_G178_COLORE` + `__CPM_NO_G178_INTRO`): ROSSO su 21 voci;
- ✅ prova del rosso 331: l'eroe esce dal quadro in apertura (4/233 tel, 4/178 tel412).

La stessa correzione è in giro170-lib.mjs, che ha lo stesso involucro.
