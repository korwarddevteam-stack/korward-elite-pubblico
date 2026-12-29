# Giro 3705 / PO-3932 — perche' le scene 3D restavano bloccate

Antonio, 29/12: «Tutte le scene 3d sono bloccate! Errore grave» · «Ma gli highlights non vengono caricati».

## Causa
1. Mentre la partita si monta, la luce dello stadio (`luce1676`, src/11) disegna due piccole scene di servizio in una mappa fuori schermo, con lo stesso disegnatore della partita.
2. Il velo delle scene (`_velo1029`, src/16) le scambiava per scene da coprire. Se in quel momento un'altra scena stava preparando i suoi corpi (`_TIENI1521` > 0) o aveva appena chiesto i volti (`_VP1343`, 5 s), copriva la tela: nera, con «Ci siamo quasi».
3. A togliere il velo sono i disegni della scena coperta, ma quella di servizio non si ridisegna piu' e la partita (`noVelo1029`) saltava tutto il blocco: velo per sempre, scelte dell'highlight comprese.
4. Quell'attesa restava contata in `_VELATI1029`, che ferma l'orologio delle altre scene: per questo erano ferme anche quelle fuori dalla partita.

E' piu' probabile da quando le scene si montano in anticipo dietro la schermata (giri 3441 e seguenti).

## Correzione
- Un disegno fuori schermo non fa mai cominciare il velo.
- Una scena che non si vela, se trova il velo addosso, lo toglie (e l'attesa esce dal conto).

Rosso `__CPM_NO_G3705`.

## Misure (banco, partita vera, preparazione di un'altra scena tenuta aperta durante il montaggio)
| | prima | dopo |
|---|---|---|
| tela della partita nera | si' | no |
| «Ci siamo quasi» 20 s dopo | ancora li', con le scelte a schermo | assente |
| attese dimenticate nel conto | 1 | 0 |

Il braccio rosso riproduce cio' che si vede nella foto delle 12:14:40 (scelte + «Ci siamo quasi»).

Guardiano `npm run partita-coperta-3705` (verde e rosso), nella riga src/16 della MAPPA.

## Cosa non e' provato
- La coincidenza sul banco e' provocata: due robot da 9 minuti l'uno col difetto acceso non l'hanno incontrata da soli.
- Sul telefono di Antonio non c'e' una registrazione: che sia questa la causa di quella mattina e' una deduzione da codice, foto e riproduzione.
- Le reti 3623, 3707 e 3709 restano come seconda difesa.
