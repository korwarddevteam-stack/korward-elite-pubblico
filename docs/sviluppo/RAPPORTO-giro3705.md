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

## Succede solo in Nazionale? (Antonio, 29/12 15:20, dopo il ritorno del difetto con Italia-Portogallo)
Quasi. Lo spogliatoio 3D prima della partita c'e' solo in Nazionale (una volta per raduno), nei derby, nelle finali e al debutto (`contaSpogliatoio854`). E' lui che prepara i corpi mentre, sotto il pre-partita, si monta il campo: i due montaggi partono a circa un secondo l'uno dall'altro. In una normale partita di campionato lo spogliatoio non c'e'; dove arriva il pullman il campo si monta dopo.

Percorso vero, tocchi veri, niente provocato (Home, pre-partita, formazioni, spogliatoio, ingresso; salvataggio con una qualificazione europea; processore rallentato dal pre-partita in poi, rete 3623 spenta):

| processore | correzione | spogliatoio in preparazione al disegno di servizio | partita coperta |
|---|---|---|---|
| pieno | spenta | no (parte 1 s dopo) | no |
| x4 | spenta | si' | **si'**, ancora coperta a partita cominciata (fine della prova) |
| x8 | spenta | si' | **si'**, per 56 s, fino a dopo l'ingresso (campo rimontato) |
| x4 | accesa | no | no |
| x8 | accesa | si' | no |

Spogliatoio a x8, dal tocco a quando si vede: 8,5 -> 2,8 s (una prova sola).

## Derby, finale ed esordio (percorsi veri, processore x8 dal pre-partita, due prove insieme, rete 3623 spenta)
Lo spogliatoio stava preparando i corpi al disegno di servizio in tutte le prove a x8.

| percorso | senza correzione | con la correzione |
|---|---|---|
| derby in casa | partita coperta | libera |
| finale di Coppa | partita coperta (a x4 una prova passata per poco) | libera |
| esordio | partita coperta | libera |
| derby in trasferta | non provato | libera |

Dal tocco allo spogliatoio visibile: derby 10,4 -> 3,3 s, finale 33 -> 1,5 s, esordio 31 -> 12 s. I 12 s dell'esordio sono il banco carico (due prove insieme a x8): da solo a x4 0,6 · 0,9 · 3,7 s (l'ultima leggendo 3 s per schermata). Nessun'altra correzione necessaria. Salvataggi ricavati da quelli di prova (derby: avversario scambiato; esordio: partite giocate azzerate).

## Cosa non e' provato
- Sul telefono di Antonio non c'e' una registrazione: che sia questa la causa e' una deduzione da codice, foto e percorso rifatto sul banco.
- Le reti 3623, 3707 e 3709 restano come seconda difesa.
