# Giro 3214 · PO-3441 — L'abbraccio dopo il gol: la mano arriva e nessuno cambia posto in un lampo

## Nota di versione
Festa dopo il gol: tutti i compagni che abbracciano il tuo giocatore lo toccano davvero, e due compagni che si incrociano non si scambiano più di posto in un lampo. Sul gol subito la telecamera arriva in tempo per far vedere il pallone che entra in rete.

## Misura e causa
- **Mano nel vuoto** (banco, gi78 seme 51): il compagno dall'altro lato si ferma a 0,74 u e la sua mano puntava a metà schiena, oltre la portata del braccio. Il giro 3008 in quel caso lascia il braccio alla clip: teso in avanti nel vuoto, mano a 0,45-0,47 u dall'eroe.
- **Scambio di posto** (partita vera, seme 605, terzo saliente): andando ai loro posti due compagni si incrociano a 0,15 u. La regola che tiene staccati i corpi li spinge a 0,62 u lungo la linea che li unisce; quando la linea si ribalta i due corpi passano ognuno dalla parte dell'altro in un solo fotogramma (0,56 e 0,68 u). C'era già prima di questo giro.
- **Gol subito fuori quadro** (scena difensiva 44): la velocità della camera era decisa alla partenza del tiro, quando il pallone va a 10 u/s; poi accelera a 33 e la porta entrava nel quadro 0,3 s dopo il pallone (pallone visibile nell'82% dei fotogrammi, pali nel 78%).

## Correzione (rosso `__CPM_NO_G3214`, src/12)
- La mano va sulla spalla vicina, dove il braccio arriva: 0,15 u. Il posto resta a 0,74 u: a 0,70 i piedi si toccavano.
- La direzione fra due compagni della festa parte da quella disegnata nel fotogramma prima e gira al massimo a 6 radianti al secondo: si sfilano di fianco. Scatto massimo 0,14 u (prima 0,67).
- La velocità del giro di camera si ricalcola mentre il pallone vola, con lo stesso tetto di prima (5,6 rad/s): pallone 98%, pali 96%, spostamento massimo 1,96 u per fotogramma (soglia 2,8).
- Esiti, tempi e probabilità non cambiano.

## Guardiani
`abbraccio-2676` (mano; braccio rosso nuovo 3214) e `abbraccio-2376` (scatto; braccio rosso nuovo 3214), `gol-subito-1708` (camera, scena 44).

## Prove riparate, non il gioco
- `duello-motore-2147`, `anticipo-2319`, `arriva-col-pallone-2320`, `passaggio-1893`, `abbraccio-fianco-2377`: azioni o semi in cui il caso capita ancora.
- `gol-diversi-1977`: filmava 5 s, il quarto gol non finiva il giro di camera; ora 6,5 s. Il braccio rosso chiede una ripresa sola, mai bassa e mai che arretra (il rientro dopo lo stacco nero è coperto da un'altra regola).
- `tiro-lontano-2492`: senza la correzione l'eroe resta comunque nel quadro, ma il 22% più piccolo; il braccio rosso misura la taglia.
- `gol-subito-1708`: scena 132 al posto della 133, dove nel rosso il pallone restava nel quadro per caso.
- `cross-piazzato-2137`: dal giro 2708 la camera resta sul compagno servito, non sull'eroe. La prova ora controlla il difetto vero (solo prato con l'eroe piccolo in cima).
- `cross-basso-2144`: il pallone oggi va giocato al volo e in 33 cross provati il caso non capita più; la regola si prova da sola, con quelle venute dopo spente in entrambi i bracci (rosso 0,41 u, verde 0).
