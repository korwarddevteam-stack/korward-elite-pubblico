# Giro 1518 (PO-1740): le cinque scelte di Antonio del 23/12

Scelte sulle schede del coordinatore (giri 1515 e 1517), parole di Antonio:
forma «Come le partite giocate» · preparatore «Torna piano verso 60» · vice-mister «I tuoi voti recenti» ·
rinnovo «Almeno il 60% della stima» · sponsor «Anche dal prestigio del club».

## Cosa cambia (src)
- **Forma** (src/18, gara simulata, `_formS79`): +8 vittoria, +2 pareggio, -5 sconfitta, come dal vivo. Chi non gioca
  (svincolato, non convocato, squalificato) resta sul vecchio richiamo verso 68-82.
- **Preparatore** (`weeklyStaffRel`): +1/-1 di prima, piu' la stessa media verso 60 di fiducia e intesa (`_mrev`). Non resta
  piu' a 100: si ferma intorno a 80-84.
- **Vice-mister** (`weeklyStaffRel`): +1 se la media voto delle ultime 4 gare con voto e' almeno 6,8, -1 se e' al massimo 5,8,
  con la stessa media verso 60. Nelle settimane di gara (simulata o dal vivo) ora passa dalla regola (`_staff1518`); prima
  passava solo il preparatore e il vice-mister restava a 50 per tutta la carriera. Il voto della gara dal vivo non aggiunge piu'
  un suo +1/-1 (sarebbe contato due volte). Preparatore e vice-mister hanno decimali: le due schermate li mostrano arrotondati.
- **Rinnovo** (trattativa, `openNegoModal`): la base del club e' almeno il 60% della stima del procuratore
  (`_ovrToWageWeekly133`), poi tetto al 125% e ±8% del presidente come prima.
- **Sponsor personali** (src/08 `sponsorView`): le cifre delle offerte nuove x0,55-1,4 col prestigio del club, la stessa
  scala degli ingaggi. I contratti gia' firmati non cambiano (stanno in `p.sponsors`).

## Carriere gia' iniziate
Nessun taglio: l'ingaggio cambia solo al prossimo rinnovo, e solo verso l'alto rispetto alla regola di prima; gli sponsor
firmati restano. Un preparatore gia' a 100 scende di circa 1 a settimana verso 80. save-compat 15/15.

## Prova prima e dopo (sonda misura-racconti-1480, 3 carriere, 8-9 stagioni)
| | prima (giri 1515/1517) | dopo |
|---|---|---|
| ingaggio / stima del procuratore a fine carriera | 8-13% | 38-63% (rinnovo al 60%, poi l'OVR sale) |
| sponsor Lega B (p52) | 11.435/sett | 8.007/sett |
| preparatore | 100 dalla 2a stagione | 72-84 |
| vice-mister | 50 fisso | 58-86 |
| forma media per stagione | 67-72 | 83-94 |

⚠️ Da dire ad Antonio: con +8/-5 anche una stagione con piu' sconfitte che vittorie tiene la forma alta (Lega B, stagione 2:
15 V, 2 N, 18 P, forma media 86; serve circa una sconfitta ogni 1,6 vittorie per stare fermi). Scende davvero solo nelle stagioni
con molte sconfitte (la carriera cattiva del 1515: 57-69). Se la vuole piu' sensibile: -8 sulla sconfitta, o richiamo verso 70.

## Guardiano
`npm run scelte-1518` (carriera sintetica OVR 85 a Partenope, gare simulate): A forma +8/-5, B preparatore da 100 cala,
C vice-mister da 50 sale con voti 7,4, D offerta di rinnovo >= 60% della stima (-8% del presidente), E sponsor p52 / p90 = 0,50.
Rosso `CPM_ROSSO=1` (`__CPM_NO_G1518`, `__CPM_NO_G1518R`, `__CPM_NO_G1518S`): falliscono tutte e cinque. Verde e rosso girati.
Altri: test:logic 81/81, save-compat 15/15, tripath, career-critical verdi.
