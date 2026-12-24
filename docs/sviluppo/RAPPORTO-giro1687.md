# Giro 1687 (PO-1914): il pallone che gli muore ai piedi il portiere se lo prende

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche. Seconda parte: cosa succede dopo la parata.

## Misura
Nel riflesso in piedi da vicino (gi10, gi88) il pallone cadeva a 0,7-1,6 u dal portiere, che restava dritto a guardarlo finche' un compagno non
veniva a prenderlo (1,2 s).

## Causa
Dopo la parata il pallone respinto aveva un solo destinatario possibile: il difensore. La raccolta da terra esisteva gia' nel pacchetto delle clip
(`mx-goalkeeper-scoop`) ma non era mai stata usata.

## Correzione (src/12, rosso `__CPM_NO_G1687`)
Parata in piedi, pallone a terra fra 0,35 e 2,3 u dal portiere: a riflesso finito fa due passi, lo raccoglie con le due mani e se lo porta al petto
(presa del giro 1681). Il bacino della clip resta fermo in pianta, la strada la fa il corpo secondo la distanza vera. Se il pallone finisce piu'
lontano ci va il difensore (giro 1686). Esiti e probabilita' non cambiano.

## Risultato
Pallone in mano 1,48-1,52 s dopo la respinta, 4 scene su 4 (prima mai); mani scese a 0,38 u da terra, pallone senza salti (passo massimo 0,15 u).

## Guardiano
`npm run raccolta-1687` (~2 min): verde in mano entro 2,6 s, mani sotto 0,45 u, passo <= 0,35 u; rosso mai in mano. Meno di 2 scene per braccio = rosso.

## Non verificato
Telefono vero.
