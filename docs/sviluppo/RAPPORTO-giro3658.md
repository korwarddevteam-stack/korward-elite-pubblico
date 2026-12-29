# Giro 3658 · PO-3885 — Anche i telefoni con poca memoria preparano le scene

Richiesta di Antonio, 28/12: «Mi raccomando, all'ottimizzazione 3D, altrimenti i player si annoiano. È fondamentale, le prestazioni del gioco devono essere davvero importanti.»

## Causa
Dal giro 3441 le scene 3D si montano nascoste dietro la Home. Un telefono che dichiara meno di 4 GB non preparava niente: era una prudenza, mai misurata. Proprio i telefoni più lenti aprivano ogni scena fredda.

## Misura della memoria (banco, scena dell'ospedale, browser intero)
| Stato | MB |
|---|---|
| Home | 646 |
| scena pronta dietro la Home | 889, poi 853 |
| scena buttata | 790, poi 756 |
| la stessa scena guardata | 864 |

Una scena pronta occupa quanto la stessa scena guardata. Il picco non cresce se ne resta viva una sola.

## Correzione (src/16, src/15)
Fra 2 e 4 GB dichiarati:
- si prepara una scena alla volta; quando se ne apre un'altra, quella in attesa si smonta e riparte a scena chiusa;
- niente seguito montato sotto una scena aperta (giro 3656) e niente in partita: all'ingresso si butta ciò che aspettava;
- con l'app dietro si libera tutto, al ritorno riparte.
Sotto i 2 GB resta spento. Da 4 GB in su non cambia niente. Rosso `window.__CPM_NO_G3658`.

## Prima e dopo (memoria dichiarata 2 GB, processore x2)
Ufficio del mister: 4,72 s -> 0,43 s dal colloquio che si apre alla scena.

## Memoria nel tempo
Due carriere del robot con 2 GB dichiarati, con e senza il giro. Prima della partita il massimo è 1115 MB con il giro e 1068 senza nella parte uguale (inizio stagione). Poi le due carriere prendono strade diverse
(il picco, 1932 e 1747 MB, è dentro la partita, e quella con il giro ne ha giocata di più), quindi i totali non si confrontano. Costo certo: la Home tiene in memoria una scena in più, circa 100-200 MB sul banco.

## Guardiano
`npm run poca-memoria-3658` (verde + rosso): A tempo · B una sola viva · C app dietro · D partita · E sotto i 2 GB.

## Non verificato
Nessun telefono vero da 2-3 GB: la memoria dichiarata è finta e il banco ne ha 15 GB. Gate, partita-vera, sentinelle e career-critical li gira il treno.

## Provato e scartato
- Fermare l'ufficio del mister mentre se ne apre un'altra fredda: circa 1 s alla prima apertura, 0,2 s dopo, solo durante «Vai al prossimo momento».
- File scaricati all'apertura: in due carriere nessun modello 3D, solo volti da circa 75 KB.
