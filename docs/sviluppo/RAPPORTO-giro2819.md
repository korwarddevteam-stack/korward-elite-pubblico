# Giro 2819 (PO-3046) e giro 2820 (PO-3047)

Voci nuove, base 7.999.734.

## 2819: l'eroe resta intero anche mentre corre dopo il tiro (PO-3046)
- **Misura** (banco, gi55, colpo di testa parato, camera disegnata): l'eroe arriva di corsa e dopo il contatto va verso il bordo; il riquadro del tiro insegue in ritardo e gli tagliava braccio e gamba in 8 fotogrammi su 45 (bordo 1,09).
- **Correzione** (`src/12`, blocco 1703): il limite del giro 2493, che valeva solo a volo finito, vale anche durante il tiro, in dissolvenza col riquadro. Dopo: 0 tagliati, bordo 0,94.
- **Guardiano**: `corpo-tiro-2205`; rosso `__CPM_NO_G2819` (con `__CPM_NO_G2205`): 32 tagliati, 1,32.

## 2820: finta riuscita che apre un'occasione, si chiude dietro l'eroe (PO-3047)
- **Misura** (partita vera, seme 309, secondo highlight): la giocata ha premio «chance» e non era in nessun finale. Aperto il riquadro dell'esito l'eroe stava in cima (testa a 0,35) e sotto c'era mezzo schermo di prato per circa 1,8 s.
- **Correzione**: finale del giro 1801 anche per «chance», da dietro (come il 2206), subito: l'azione prosegue verso la porta. Testa a 0,02, porta e spalti nel quadro. Durata della scena, scelte ed esiti non cambiano.
- **Guardiano nuovo**: `npm run occasione-dietro-2820`, rosso `__CPM_NO_G2820`.

## Prove rifatte: con le nuove distanze di tiro le scene di prima sono cambiate
Nessuna soglia verde abbassata.
- `saltato-subito-2722`: seme 293, secondo highlight, finestra di 0,5 s (prima 0,6). `parata-porta-2206`: gi41, 61, 76.
- `palo-compagno-2273`: ora al banco (gi28, 29, 108, palo provocato); si giudicano 14 fotogrammi, tutti.
- `area-piazzato-2180`: ora al banco (gi14, 15), con la camera del cross spenta nei due bracci: quasi sempre se ne occupa lei. Il rosso ammette 5 fotogrammi buoni su 20 (prima 0; misurato 1).
- `alta-2276`: gol al banco, compagno in corsa provocato (`__CPM_OST2276`, solo collaudo).
- `scatto-1860`: la richiesta brusca di ottica e' provocata (`__CPM_OST1860`, solo collaudo): in altre 21 scene non nasce piu' da sola.
- `quadro-tiro-1804`: il rosso spegne anche il 2819.
- `mezza-via-2178`: contava come primo piano l'eroe sotto il bordo basso durante il tiro del compagno; ora conta solo se e' nel quadro.

Partite vere guardate: semi 305-310 (12 highlight). Oltre al 2820 nessun difetto di camera. Non girati: gate completo e mappa intera (li fa il treno).
