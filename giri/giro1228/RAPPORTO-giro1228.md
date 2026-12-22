# Giro 1228 · PO-1455 — contesti-mf «spenti 20/22»: era la sonda

**Rosso del treno grande del 22/12:** `contesti-mf`, contesti spenti alla chiusura sotto 22 su 24.

## Misura
Ogni contesto creato è stato registrato per scena, con l'evento `webglcontextlost` e un WeakRef sulla tela.
1. **Il ritiro non creava il suo 3D.** Lo montava con l'idea predefinita «tiri», che disegna solo con `__CPM_RITIRO481`. Nel gioco il ritiro è il «campo» (src/18). Così i contesti erano al massimo 22 su 24 e la soglia «>= 22» non aveva margine.
2. **Mancava un evento, non un contesto.** In 3 corse su ~8 a una scena diversa (impegno, infermeria, galà, autografi, spogliatoio) mancava l'evento. In tutti i casi la tela era già stata raccolta dal GC: l'evento parte in un compito dopo `forceContextLoss`, e se il GC raccoglie prima la tela, l'evento non parte mai. Il contesto però è spento: «contesti attivi» +0 in ogni corsa.
3. **Il confronto fra i giri dipendeva da quando si leggeva** (pezzo 2). Prima di tutto, a coda delle teste piena o vuota la lettura del 1° giro dava 12-28 oppure 71-87 tele, quindi i numeri saltavano da una corsa all'altra. Inoltre, letta a coda vuota, la cache delle teste cotte finisce di riempirsi dentro il 1° giro: [30,34], poi [34,34,34,34] su quattro giri. Il verde poteva quindi uscire a +4 senza alcuna perdita, e il rosso 2 della sonda vecchia falliva 1 volta su 2.

**Nel gioco nessun difetto**: tutti i contesti si spengono e la memoria resta ferma.

## Correzione (solo `tests/visual/contesti-mf.mjs`)
- Ritiro montato come nel gioco (`idea:'campo'`): 36 contesti creati su 36.
- Registro per scena: «creati» e «senza evento», con la tela raccolta dal GC nominata. Il verde vuole anche creati = scene montate.
- Le tele si leggono a coda delle teste vuota (`_TURNO496`, al massimo 40 s).
- Tre giri, confrontando gli ultimi due. Le soglie restano quelle: spenti >= montate − 2, crescita <= 1, rosso 2 >= 8.

## Misure (7.999.538 + 1223)
| braccio | creati | spenti | tele per giro | esito |
|---|---|---|---|---|
| verde (2 corse) | 36/36 | 36 | [28,34,34] · [27,34,34] | PASS |
| rosso 1 `__CPM_NO_GMF1` | 36 | 0 | — | PASS rosso |
| rosso 2 `__CPM_NO_GMF2` | 36 | 36 | [37,53,64] (+11) | PASS rosso |
| rosso 1228 `CPM_NO_M1228` | 33/36 | 33 | [27,27,27] | FAIL → rosso visto |

## Guardiano
`npm run contesti-1228` = `contesti-mf` col ritiro di prima, che deve fallire. È nella riga MAPPA accanto a `contesti-mf` e in quella del file della sonda; `mappa-unica` verde. Il guardiano completo `contesti-mf` passa da ~3,5 a ~5 minuti, per i tre giri.
