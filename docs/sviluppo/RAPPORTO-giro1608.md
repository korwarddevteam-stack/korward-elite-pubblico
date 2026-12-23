# Giro 1608 (PO-1835): rinnovo, pavimento al 60% e rapporto col presidente

**Domanda.** `presidente-1008` [A] era rosso: «−100: offerta −4,0% (atteso −8%)». Il pavimento del rinnovo (giro 1518, scelta di Antonio «Almeno il 60% della stima») annulla il rapporto col presidente (giro 1008, anche questa scelta sua)?

**Risposta: no. Era rimasto indietro il controllo.** Nel codice (src/18, `openNegoModal`) l'offerta è `clamp(max(ingaggio cresciuto, 60% della stima), 500, 125% della stima) × stipendio1008`. Il ±8% del rapporto si applica quindi DOPO il pavimento, e le due regole valgono entrambe.

Misura sugli importi esatti, con l'ingaggio di partenza a 5.000 a settimana e il pavimento attivo:

| rapporto | offerta a settimana | rispetto a 0 |
|---|---|---|
| 0 | 20.077 | |
| +100 | 21.683 | +8,0 % |
| −100 | (stessa formula) | −8 % |

**Perché il controllo sbagliava.** Leggeva il testo del riquadro. Dal giro 1518 le offerte superano il milione l'anno, e «€1 mln» copre ogni importo fra 950 mila e 1,05 mln. Il rapporto fra 960 mila e «1 mln» sembrava −4 %.

**Cosa cambia**
- Il riquadro dell'offerta porta l'importo esatto nell'attributo `data-cpm-base1608`. Quello che vede il giocatore non cambia.
- `presidente-1008` legge l'importo esatto. La pretesa resta ±8 % con la stessa tolleranza.
- `presidente-1008` ora pretende anche che il pavimento sia attivo durante la prova, così da dimostrare che il rapporto conta sopra il pavimento.

**Prove**
- Verde: `presidente-1008` (A 1 · B 1 · C 1 · D 1 · E 2).
- Rosso `CPM_ROSSO=1`: riproduce A, B, C, D ed E.
- Rosso `CPM_ROSSO1608=1` (`__CPM_NO_G1608`, lettura dal testo): torna «−4,0 %».

Gioco: nessuna regola cambiata.
