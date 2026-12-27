# Giro 3073 · PO-3300 · Ritiro di giorno: mani e braccia del colore del viso

Richiesta di origine: Antonio 24/12 «migliora tutti i dettagli 3D».

## Difetto
Nel ritiro di giorno i compagni di carnagione più scura avevano mani e braccia arancioni accanto a un viso più chiaro: distanza di colore 9-20, contro 5-8 dei chiari.

## Causa
Il fattore delle braccia per `ritiro-day` (`CORPO1879`, giro 2344) era stato misurato coi visi provvisori. Coi visi veri, che dal giro 3013 sono pronti dal primo fotogramma, non torna.

## Correzione (src/16)
Una terna: [0,75 · 0,60 · 0,54] → [0,80 · 0,82 · 0,80]. Il viso non cambia. Nessun programma nuovo, nessun costo. Interruttore `__CPM_NO_G3073`.

Provato e scartato: far scendere verde e blu del viso con la carnagione. Le mani tornavano ma il viso si allontanava dal ritratto (misura-532, 12 visi: mediana 6,1 → 7,3-8,2).

## Misure (distanza di colore viso/mani e braccia, mediana per persona, 11 carnagioni con le teste pronte)
| | prima | dopo |
|---|---|---|
| sette carnagioni più scure, da ad6d4a a cb8153 | 9-20 | 1-8 |
| chiari | 5-8 | 2-8 |

Resta un po' indietro il ritratto 336 (8).

Guardiano `npm run ritiro-viso-3073` (~45 s, verde e rosso insieme); giudica solo chi è in quadro (tre scuri e due-tre chiari).

## Controlli riparati nello stesso giro
- `viso-braccia-1879`: nel ritiro misurava le teste non ancora pronte (a volte nessuna: «non giudicata»). Ora le prepara prima e guarda dieci momenti. Il braccio `__CPM_NO_G1879` lì non separava più,
  perché quei valori erano presi sui visi provvisori: il ritiro si giudica col suo rosso (`__CPM_NO_G2344`), nelle altre quattro scene il braccio del 1879 resta uguale. Cinque momenti invece di tre nelle altre scene. Soglie invariate.
- `vesti-1521`: contava i corpi troppo presto su una macchina carica e confrontava l'autista del pullman, che dal giro 3017 ha la maglia a 512 solo nel percorso a pezzi (scelta voluta).
  Ora aspetta che il numero di corpi resti fermo 20 s (al massimo 90) e lascia fuori l'autista. Soglie invariate, braccio rosso provato.
