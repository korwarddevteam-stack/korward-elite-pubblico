# Giro 1223 (PO-1450) — il rig del bambino mascotte non si copia col corpo che lo porta

## Misura della causa
- avvio-714 (braccio verde, ingresso in campo con la scena già preparata): la prima lettura dello stato dopo il clic tornava dopo
  **146 s**, la pagina restava ferma e l'ingresso non finiva entro i 110 s della prova. Uguale sulla 7.999.480: il difetto è vecchio.
- Profilo della CPU sul tratto fermo: 140,8 s in `Texture.toJSON`, 120,4 s in `SkeletonUtils.clone` chiamato da `_passoNaturale7`
  (src/12), **90,3 s in `toDataURL`** e 47 s in `toJSON`.
- Cosa porta le trame: un aggancio su `Object3D.copy` che cerca trame dentro userData ha trovato una sola voce, **`Scene.rig1108`**,
  22 volte. `bimbo1108` (src/16) scrive `drv.userData.rig1108 = R`, ed R contiene il corpo del bambino con materiali e trame. Ogni clone
  copia userData con JSON e trasforma ogni tela del bambino in immagine.

## Correzione (src/16)
`bimbo1108` scrive la voce non enumerabile (`_nasc1223`, come la testa del giro 508): JSON non la vede e il clone nasce senza rig.
La lettura (`av.userData.rig1108`) e la cancellazione (`delete …rig1108`) restano uguali. Rosso `__CPM_NO_G1223` = voce normale.

## Misura dopo (avvio-714)
| | pagina ferma dopo il clic | ingresso |
|---|---|---|
| prima | 146 s | non finisce in 110 s |
| dopo | 3,1 s | in gioco a 61 s |

avvio-714 completo: la prima corsa è caduta solo su «BACK scena non ripreparata al ritorno»; la seconda corsa, dentro `rig-1223`, è VERDE
(verde e rosso del 714). Il BACK è quindi instabile, e non dipende da questo giro.
Rosso 1223 (`CPM_ROSSO1223=1`): P3 + **P4 pagina ferma 144 s** → PASS.

## Guardiano
avvio-714 ha un controllo nuovo, P4: pagina ferma più di 15 s dopo il clic. `npm run rig-1223` = ING verde + ING col rosso
`__CPM_NO_G1223` (`CPM_ROSSO1223=1`), che deve cadere su P4.
