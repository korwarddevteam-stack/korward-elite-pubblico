# Giro 2243 · PO-2470 — il conto della settimana resta in Home

Richiesta di Antonio (25/12): «Prendi spunto dal test critico e correggiamo / evolviamo il gioco». Il test: «La settimana è sottile […] La promessa "allenamento, eventi e crescita" si vede poco».

## Che cosa succedeva (misura-2243.mjs, una stagione per fase)
| | Primavera prima | Primavera ora | Pro prima | Pro ora |
|---|---|---|---|---|
| settimane vissute | 38 | 38 | 38 | 38 |
| settimane in cui in Home non resta niente | 30 | 0 | 26 | 5 |
| settimane con un attributo cresciuto | 14 | 17 | 14 | 10 |
| … di cui il gioco lo diceva | 0 | 17 | 0 | 10 |

Le stagioni non hanno lo stesso sorteggio: si confrontano le quote, non i totali. Le 5 da professionista sono le verifiche del mister e le interviste che la sonda chiude senza rispondere.
La riga del mister si calcolava ogni settimana ma si buttava quando c'era una scelta.

## Che cosa cambia
- Il riquadro di una riga del giro 1265 resta anche dopo una scelta, una verifica del mister e un'intervista della settimana: la scelta e l'effetto principale; aperto, il racconto, tutti gli effetti e la riga del mister.
- A inizio settimana dice in che cosa sei cresciuto («Allenamento: Tecnica +1»); aperto, da quanto a quanto. Dopo i 31 anni dice anche il calo.
- Il riepilogo di «Vai al prossimo momento» aggiunge al massimo tre attributi cresciuti.
- L'avviso dopo la scelta e il riquadro dicono lo stesso numero, quello vero: col morale a 97 l'avviso scriveva +6 e ne arrivavano 3.
- Nessuna finestra, fermata, effetto o probabilità cambiati; nessun campo nuovo nel salvataggio (ricaricando il gioco la riga della settimana non c'è più, come prima).

## Prove
- `settimana-2243` (360/130 %, 384, 412): verde 3/3, rosso (`__CPM_NO_G2243`) 0/3.
- `settimana-1265` e `riepilogo-1243` verde e rosso; `career-invariants`, `career-sim`, `stab-nat-trigger`, `save-compat` 15/15, `test:logic`, `mappa-unica` verdi.
- `tripath-chokepoint` era rosso anche su main: cercava `simulateAndAdvance=()` ma la firma ha un parametro dal giro 1520. Corretta solo la ricerca del guardiano, ora verde.
- Non girati qui: catena completa e `partita-vera` (al treno).

Foto: `settimana-2243-prima-dopo-384.jpg` (prima · dopo · aperto · crescita).
