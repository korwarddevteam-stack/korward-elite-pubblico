# Giro 3444 · PO-3671 · lo spogliatoio è pronto quando si apre

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
1. Prima di derby, finali e gare della Nazionale lo spogliatoio cominciava a montarsi al tocco su «Ingresso in campo».
2. Montarlo prima da solo non bastava: i corpi erano pronti in 6 s, ma tre volti restavano indietro. La fila dei volti guardava con la camera dello spogliatoio anche i corpi della partita (altra scena, stesse coordinate): 12 teste cotte prima delle sue.

## Cosa cambia
- src/15: lo spogliatoio si prepara di nascosto (macchina del giro 3441) mentre si leggono pre-partita e formazioni; si butta se la partita comincia senza passarci.
- src/16: l'orologio della scena resta all'inizio finché non si apre; `_ordina3014` conta solo i corpi della scena che sta guardando.
- Rosso `__CPM_NO_G3444`.

## Misure (banco, scheda grafica simulata, processore 2 volte più lento, partita vera di un derby, volti mai cotti prima)
| caso | prima | dopo |
|---|---|---|
| pre-partita 8 s + formazioni 20 s | 5,3-5,7 s | 0,46 s |
| pre-partita 4 s + formazioni 5 s | 12,8-13,3 s, 3 volti provvisori | 10,9 s, 1 volto provvisorio |

Mentre si prepara, il fermo più lungo della schermata davanti è 0,8 s. L'attesa «Si entra in campo» dopo «Salta»: 1,9 s nei due bracci con lettura lunga; 2,9-4,6 s dopo e 2,9-4,2 s prima con lettura breve.

## Limiti
- Chi tocca in fretta aspetta ancora: i volti si cuociono circa 2 s l'uno. Il caso coi volti già pronti dalla Home non è stato misurato.
- Telefono vero non misurato.

## Controlli
- `pronta-3444` verde e rosso, `spogliatoio-854` verde coi suoi tre bracci rossi, `mappa-unica` verde, `chi-conta-3228` verde e rosso (ordine dei volti).
- memoria-2483 parte A verde sul codice dei giri 3441-3443; non rifatta col 3444.
