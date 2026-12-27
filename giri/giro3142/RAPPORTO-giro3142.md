# Giro 3142 · PO-3369 — la definizione del 3D non scende sotto 1,0 e torna su a 30 fotogrammi al secondo

Antonio, 27/12 09:19: «Sbaglio o la qualità del 3d è minore e più scattosa?». Foto delle 9:53: inno della competizione
all'ingresso di una notte europea, batteria all'8%, testi nitidi e 3D a pixel grandi.

## Causa

- **Foto**: un punto del 3D copre 4,5-5 punti dello schermo da 1220 (misura del thread volti). Il 3D è quindi disegnato a circa
  260-300 punti di larghezza su 412 punti CSS: definizione circa 0,65-0,75.
- **Codice (768)**: la definizione automatica del giro 547 scende a passi di 0,25 da 1,5 fino a 1,0. Il giro 3045 (unito
  il 26/12 17:28, versione 749) ha aggiunto un gradino a 0,75 quando il telefono sta sotto 20 al secondo e la scheda grafica è il
  collo di bottiglia, e fa ripartire la partita dopo dalla definizione dell'ultima. Per risalire, dal 547, il tempo del
  fotogramma deve stare sotto 1/45 s, quindi 45 fotogrammi al secondo.
- **Misura sul banco** (`pixel-3142`, braccio rosso = 768, tempo del fotogramma dichiarato come in `pixel-3045`):
  - con un telefono da 35 al secondo la definizione resta a 1,0;
  - dopo un tratto a 10 al secondo scende a 0,75;
  - tornato a 35 al secondo resta a 0,75;
  - la partita dopo riparte da lì.
  Un telefono un momento lento (batteria, caldo, risparmio energetico) resta sgranato per tutta la seduta.

## Correzione (src/12, nel blocco del giro 547/3045)

- Il gradino 0,75 è tolto: il pavimento è sempre 1,0, cioè un pixel di disegno per punto dello schermo.
- La soglia di «fluido» per risalire passa da 45 a 30 fotogrammi al secondo. «Lento» resta sotto 24, quindi l'isteresi è 24/30.
  L'attesa raddoppiata contro l'altalena del 547 resta, e resta anche la ripresa della definizione fra una partita e l'altra:
  adesso non sta mai sotto 1,0 e risale.
- La regola del 3045 «lento per il conto: non togliere pixel» resta.
- Rosso `__CPM_NO_G3142` = la 768.

## Misure

| | verde | rosso (768) |
|---|---|---|
| S0: telefono da 35/s, partita ripresa a 1,0 | sale a 1,5 | resta 1,0 |
| A: 10/s, collo di bottiglia la scheda grafica | minimo 1,0 | 0,75 |
| S: di nuovo 35/s | torna a 1,5 | resta 0,75 |

`pixel-3045` gira ora con `__CPM_NO_G3142`: giudica ancora il suo meccanismo («lento per il conto», ripresa fra partite), mentre
il comportamento nuovo lo giudica `pixel-3142`. `fluidita-547` verde.

Costo dichiarato: su un telefono davvero lento (sotto 20 al secondo a 1,0) il 3D non scende più a 0,75. Più nitido, forse
qualche fotogramma in meno: non misurato sul telefono.

## Gesti pigri (giro 3141, versione 767): nessun ritorno indietro

Primo avvio di un gesto, 400 gesti diversi, processore x4, scena della partita pronta:

| | mediana | 95° percentile | massimo | totale sui 400 |
|---|---|---|---|---|
| 767 | 0 ms | 0,6 ms | 1,4 / 6,4 ms | 32-36 ms |
| rosso `__CPM_NO_G3141` | 0 ms | 0 ms | 0,8-1 ms | 2,4-2,6 ms |

Il costo è distribuito su circa 400 avvii in una partita, contro fotogrammi da 30-50 ms: non spiega gli scatti.

## Guardiano

`npm run pixel-3142` (verde + rosso, circa 2 minuti), riga src/12-13 della MAPPA.

## Rituale

Elenco dei passi:
- `pixel-3142` verde e rosso, `pixel-3045` verde e rosso, `fluidita-547` verde, `mappa-unica` verde;
- catena `node ci-runner.mjs giro pixel-3142`: vedi in fondo.

Il ramo ha unito main 768 prima del lavoro (main conteneva già 3140 e 3141).

Non confermato sul telefono. I volti neri all'ingresso li segue il thread «Far trovare i volti già pronti».

**Catena `node ci-runner.mjs giro pixel-3142` su 7.999.768: 18/18 verdi.** (Durante la catena ho lanciato per errore tre
copie di gk-dive-sync/partita-vera/schermate-97 credendola morta; le ho fermate dopo un minuto, la catena le ha girate per conto suo.)

## 3142b — «sgranato solo finché serve» (scelta del coordinatore, 27/12 10:24)

Misura dopo il primo commit: highlights in partita vera a processore x4 (sonda scratch da `fluidita-547`, corpi accesi, notte,
3045 acceso, 30 s di highlights). Il minimo 1,0 costava fluidità sul banco:

| | definizione | fotogramma mediano | 90° | massimo |
|---|---|---|---|---|
| 768 (2 corse) | 0,75 | 150 / 150 ms | 183 | 333-433 |
| 3142 minimo 1,0 (2 corse) | 1,0 | 267 / 167 ms | 217-367 | 417-517 |

La scheda grafica del banco è simulata e paga i pixel più di un telefono, ma la direzione è chiara. Ho proposto ad Antonio tre
strade. Il coordinatore ha scelto la consigliata.

**Correzione 3142b:**
- il gradino 0,75 del 3045 torna a valere sotto 20 fotogrammi al secondo;
- la risalita a 30 fotogrammi al secondo del 3142 resta, quindi lo toglie appena il telefono si riprende;
- la partita dopo riparte almeno da 1,0. La ripresa del 3045 fa già `Math.max(pav, ultima)` con pavimento 1,0.

`pixel-3142`:
- verde: S0 sale a 1,5, A scende a 0,75, S torna a 1,5;
- rosso: 1 / 0,75 / 0,75.

`pixel-3045` è verde e rosso.

Banco x4, coppie alternate (stesso giro di macchina):

| | definizione | mediano | 90° | 99° | massimo |
|---|---|---|---|---|---|
| 768 | 0,75 | 233 / 217 ms | 283 / 267 | 367 / 350 | 767 / 517 |
| 3142b | 0,75 | 150 / 150 ms | 183 / 183 | 267 / 267 | 367 / 283 |

La variante non è più lenta della 768. La differenza a favore non la attribuisco a una causa: lo stesso braccio della 768 un'ora prima
dava 150 ms. Il banco è rumoroso.

Cosa vede Antonio: su un telefono in affanno il 3D può ancora diventare un po' sgranato, ma torna nitido da solo quando il telefono
si riprende, e ogni partita parte nitida. Non confermato sul telefono.

**3142b revocato (27/12 10:49).** Antonio ha risposto alla scheda: «tendi sempre alla nitidezza!». Vale quindi il 3142 così com'è
(minimo 1,0, risalita a 30). La variante non è stata committata e la sua catena è stata fermata a 11/18. La fluidità sui telefoni
lenti va recuperata altrove, senza togliere nitidezza.
