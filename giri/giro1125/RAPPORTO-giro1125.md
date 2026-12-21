# Giro 1125 (PO-1356, numero provvisorio) — muro-735 rosso nel treno notturno: era lo strumento

**Sintomo (treno notturno su main):** «rosso: il difetto non si vede (1 tiri murati col portiere in tuffo, servono 2)».

**Misura (banco):** braccio rosso (`__CPM_NO_G735,__CPM_NO_G735B`) con le occasioni a rotazione: semi 7+2021 → 2 su 6, semi 1234+99
→ 1 su 6 (al giro 735 erano 5 su 7). Con anche il rosso del mio giro 1118 (`__CPM_NO_G1349`) resta 2 su 6: non dipende dal tiro murato
riattaccato. Il tuffo T3 si arma solo sul colpo di testa del compagno su cross; nei registri dei tiri murati la sigla T3 delle altre
scene era quella di una scena precedente (il testimone prende l'ultima voce di `__CPM_GK799`). Le due partite di prova oggi producono
1-2 colpi di testa su cross murati: il guardiano dipendeva da quante ne capitavano.

**Correzione (solo strumento):** i due bracci chiedono al motore occasioni di fascia (`__CPM_TIPO_OCC=fascia`, solo `?cpmtest=1`),
le stesse nei due bracci; `misura-735.mjs` accetta ora anche `NOME=valore` in `CPM_FLAG`. Ritirata: `CPM_NO_FASCIA1125=1`.

**Dopo:** verde 7 murati, 0 col portiere in tuffo, 7 su 7 mostrati come murati; rosso 7 murati, 5 col portiere in tuffo (T3),
5 su 7 mostrati come murati → ✅ muro-735 (verde + rosso). Nessun codice di gioco toccato.
