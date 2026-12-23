# Giro 1462 · PO-1689 — lentezza-540 «tel verde: fotogramma 29→44 ms (x1,52)»: la mediana di 8 minuti salta

Treno grande 51155370941: braccio telefono verde rosso su S1 per 0,02 (x1,52 contro soglia 1,5), con S2 x1,28 e sfocature piatte a 1
(la causa vera del giro 540 assente).

## Misura (banco, Chrome 161 del runner, seme 1941, telefono 412x915)

Fotogramma del solo minuto in gioco fluido, per minuto: oscilla **16-106 ms** da un minuto all'altro, senza legame con le celle del velo
(minuto 37: 106 ms con 22 celle; minuto 58: 16 ms con 35 celle).

| corsa | x con 8 minuti | x con 12 minuti |
|---|---|---|
| 161 | 0,81 | 1,00 |
| 161 a CPU x3 | 1,16 | 1,06 |
| runner (treno) | 1,52 | non misurato (gli artefatti non si scaricano da qui) |

Il gioco non rallenta: e' la mediana di 8 minuti presi a caso fra fotogrammi che oscillano di x6.

## Correzione (solo guardiano)

S1 confronta la mediana dei primi 12 minuti con quella degli ultimi 12 quando i minuti campionati sono almeno 24 (senza sovrapporsi),
altrimenti 8 come prima. Soglia 1,5 invariata. Il braccio rosso (31', meno minuti) resta a 8 e cade come prima. Il guardiano ora stampa
il fotogramma per minuto, cosi' la prossima volta il numero del runner si legge dal log. `CPM_NO_G1462=1` = 8 sempre.

Corsa intera col 161: pc x0,96 · telefono x0,87 · rosso x3,68 con 30 sfocature → ✅ VERDE.
