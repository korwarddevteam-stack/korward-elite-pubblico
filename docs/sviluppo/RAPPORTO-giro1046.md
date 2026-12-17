# Giro 1046 · PO-1248 — volti più chiari all'ingresso in campo

**Mandato.** Di notte, all'ingresso in campo, le teste cotte risultano più chiare del ritratto (misura della CI su `teste-chiare-532`: 26 corpi, dL +5,1).

## Riproduzione (sonda `tests/visual/misura-1046.mjs`)
In sessione l'ingresso finiva prima che le teste fossero montate (per questo `teste-chiare-532` misurava la fila del walkout solo sul runner lento). La sonda aspetta in «formazioni» che le 25 teste della partita siano cotte (`__CPM_PRE502`), entra in campo e rallenta la CPU (CDP ×6, come il runner) per tenere l'ingresso. Stesso testimone di misura-532 (viso con le luci della scena contro il solo ritratto, stessi pixel), 3 passate, mediana per corpo.

| braccio | notte (26 corpi) | giorno (26 corpi) |
|---|---|---|
| prima | dL +4,5 (+4,0 al telefono) · tutti più chiari | dL +4,6 · tutti più chiari |
| dopo | dL +1,4 (+1,2 al telefono) | dL +1,7 |
| highlight, per confronto (stesso D532) | +1,7 | +1,2 |

## Causa
Non è la notte e non è la cottura: il difetto c'è uguale di giorno. È la scena: nella fila dell'ingresso le luci prendono i visi di fronte, mentre il fattore della partita (`D532.partita`) è tarato sugli highlight. Il ritratto cotto è identico fra i due bracci (scarto medio dei pixel 0,0-0,1).

## Correzione
`src/16`: `W1046=[0,94 0,86 0,85]` moltiplica il fattore della partita (`d532Partita`) SOLO durante il walkout; `src/12`: al cambio di fase il ciclo di ThreeMatchView chiama `walk1046(isWalk)` e riaggiorna il vettore. Tocca solo la pelle della testa cotta (stesso uniform di D532): corpo, collo, mani, capelli, highlight e cerimonie invariati. Nessuna trama né materiale nuovo. Al primo highlight il fattore torna quello di D532 (misurato: `[0,926 0,97 0,935]`). Rosso `__CPM_NO_G1046`.

## Controllo a schermo
Telefono 412, di notte, serie di schermate durante l'ingresso: in campo i visi sono piccoli (vista dall'alto); ingranditi non diventano grigi né bianchi. Nel primo piano del testimone il «dopo» è più vicino al ritratto (foto `giri/giro1046/volti-ingresso-notte-prima-dopo.jpg` nei file del progetto).

## Guardiano
`npm run pelle-1046` (riga src/16 della mappa): verde = walkout di notte, ≥20 teste cotte, mediana dL entro ±2,7, fattore spento al primo highlight; rosso `__CPM_NO_G1046` deve uscire sopra 2,7. Misurato: verde +1,4 (26 corpi), rosso +4,5.

## Note
- `teste-chiare-532` (braccio P) dal giro 1040 misura solo negli highlight: non è toccato da questo giro.
- Il giro 1047 (guance al tramonto) tocca le normali della chioma cotta in src/16: dopo l'unione dei due conviene rimisurare `pelle-1046`.
- Non girati in sessione: gate, catena completa, `pelle-240`, `teste-chiare-532` (prove pesanti al treno).
