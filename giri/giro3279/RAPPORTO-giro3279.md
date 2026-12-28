# Giro 3279 · PO-3506 — la tela 3D che cambia formato non si vede nera

## Richiesta
Il coordinatore (27/12 21:00), dal thread che prova le versioni: sulla 7.999.778 online il guardiano `nero-3219` era rosso
anche sul braccio verde in due giri su due (buio 0,32/0,37 s e 0,40/0,45 s, soglia 0,3 s, pagine arrivate al tetto di 25 s).
«Accerta con fotogrammi fitti se quel nero residuo si vede davvero nel gioco. Se sì, correggilo; se è il banco, spiega da
dove viene prima di toccare la soglia.»

## Cosa ho misurato
Sonda: copia di `nero-3219.mjs --una` (partita dal provino, processore x8) con due registri in piu': i fotogrammi dello
schermo da 3 s prima a 6 s dopo l'ingresso nella scena 3D, e un registro dentro la pagina, fotogramma per fotogramma, di
che cosa sta al centro dello schermo e di che formato e' la tela 3D.

1. **Il nero c'e' davvero, ed e' uno solo.** Entrando nel primo highlight, il campo 2D lascia il posto alla scena 3D e la
   fascia della telecronaca sotto il campo se ne va: il contenitore della scena cresce da 382x617 a 382x656 px. Il
   ResizeObserver chiama `renderer.setSize`, e **ridimensionare una tela WebGL la svuota**: fino al disegno successivo lo
   schermo compone una tela nera. Al processore x8 e' un fotogramma nero di 0,18-0,21 s, subito dopo l'ingresso
   (+0,18/+0,30 s). A x1 e x2 sul banco non l'ho mai filmato: li' il disegno dopo arriva in pochi millisecondi.
2. **I 0,32-0,45 s del thread che prova le versioni** vengono da pagine arrivate al tetto finale di 25 s del giro 3219: li'
   si entra anche se la scena non ha ancora disegnato i suoi fotogrammi stabili, ed e' il costo dichiarato del 3219.
   Sommati al fotogramma nero del ridimensionamento superano la soglia di 0,3 s. Non e' il banco che sbaglia, e la soglia
   non va toccata: il fotogramma del ridimensionamento si toglie.

## Correzione (src/12, `ThreeMatchView`)
Nel ResizeObserver (`onR`) il nuovo formato non si applica subito: si segna (`_rs3279`) e si applica nel ciclo, **subito
prima del disegno principale** (`_applica3279` prima di `_leggeri2232`/`_disegna1525`). Tela svuotata e ridisegnata stanno
cosi' nello stesso fotogramma e lo schermo non vede mai la tela vuota. Se il ciclo e' fermo (pausa, smontaggio), il formato
si applica comunque dopo 300 ms. Interruttore di ritirata: `window.__CPM_NO_G3279` (comportamento di prima).
Testimone solo banco (`_CPM_TEST`): `window.__CPM_T3279`, i millisecondi fra un `setSize` fatto fuori dal disegno e il
disegno successivo, cioe' il tempo di tela vuota sullo schermo.

Niente cambia nell'immagine: stessa definizione, stessa camera, stesso formato finale (solo un fotogramma prima).

## Misure (banco, processore x8, partita dal provino)
| braccio | tela | tela vuota all'ingresso | fotogrammi neri filmati |
|---|---|---|---|
| verde | 617 → 656 | 0 ms | nessuno |
| rosso `__CPM_NO_G3279` | 617 → 656 | 222 ms | +0,30 s |
| verde | 617 → 656 | 0 ms | nessuno |
| rosso `__CPM_NO_G3279` | 617 → 656 | 101 ms | +0,19 s |

Prima stesura del guardiano: giudicava solo il filmato, e in un giro su due il rosso non mostrava nero perche' nessuno
scatto della sonda cadeva dentro un buco di 0,1-0,2 s. Per questo il guardiano ora giudica anche il testimone in pagina.

## Guardiano
`npm run tela-3279` (riga src/12-13 della mappa): quattro partite dal provino insieme a x8 (due verdi, due rosse).
Verde: nessun millisecondo di tela vuota e nessun fotogramma nero filmato da 0,3 s prima a 1 s dopo l'ingresso. Rosso:
almeno uno dei due. Una pagina in cui la tela non cambia formato non e' giudicata, e senza almeno una pagina giudicata per
braccio il guardiano e' rosso. `nero-3219.mjs` stampa ora anche le righe TL/DOM/T3279 (non cambia il suo giudizio).

## Non confermato sul telefono
Sul telefono il buco dura un fotogramma 3D: di solito breve, piu' lungo quando il telefono e' carico. Non misurato sul
dispositivo.

## Catena
`node ci-runner.mjs giro tela-3279` sul ramo allineato a main 7.999.778: vedi riga in fondo.

Catena `giro tela-3279` sul ramo allineato a main 7.999.778 (merge e50f19f7): **18/18 verdi**.
