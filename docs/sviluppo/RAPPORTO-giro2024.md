# Giro 2024 (PO-2251) — Occhi da vicino: via la frangia rossastra

**Difetto.** Da vicino compagni, avversari, portiere e arbitro avevano sotto gli occhi una frangia frastagliata scura e rossa, come graffi.
**Causa.** Le ciglia di sotto sono dipinte nella trama della testa come righe scure larghe un punto, sulla palpebra.
**Correzione.** `tools/ciglia-2024/rifai.py` (repo degli asset, quattro teste, PNG e webp): la palpebra si richiude col colore della pelle fra una riga e l'altra, resta un quarto delle ciglia. 1.500 punti su 4 milioni; codice del gioco e programmi grafici invariati.
**Misura** (punti della palpebra piu' scuri di oltre un quinto della pelle attorno): PNG 23,1 % castani e mori, 17,2 % biondi e rossi → 4,0 % e 0,6 %.
**Guardiano.** `npm run ciglia-2024`: verde con le trame nuove, rosso con le vecchie. ⚠️ Dipende dal ramo principale di korward-elite-asset: prima vanno uniti i file, poi questo commit.

**Verdi:** occhi-1796, basette-1844, capelli-1798, mento-1107, mappa-unica.
**Rossi anche con le trame di prima, rifatti qui:** attaccatura-414 di notte (massimo 7,0 prima, 6,5 dopo; limite 5) e capelli-1035 (codifica dei colori diversa fra due scene). Non corretti in questo giro.
**Non girati:** gate, partita-vera, sentinelle, pelle-240, budget-1631.
