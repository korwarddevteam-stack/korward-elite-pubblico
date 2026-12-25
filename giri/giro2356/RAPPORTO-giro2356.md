# Giro 2356 · PO-2583 — i volti della prossima partita si cuociono già nella Home

Richiesta (coordinatore 25/12 08:00): anticipare la preparazione prima della scheda della partita (Home), a pezzi piccoli, senza scatti né
memoria in più in modo sensibile; se si simula, il lavoro si ferma e si libera. Il guadagno sul telefono **non è confermato**.

## Cosa c'era da anticipare
La scena nascosta della partita parte già sulla scheda della partita (giri 714/1251). Sono stati misurati 30 s nelle formazioni con velo
di 3 s, e 60 s con velo 0 s. È montata dentro la partita e non può partire prima.

Fuori dalla partita sopravvive una sola parte: la **cottura dei volti** (giro 470). La memoria è `S.rit`, fino a 48 volti, e c'è il disco
`cpm-teste502`, fino a 120 volti, acceso sul telefono e spento sul banco salvo `__CPM_DISCO502=1`.

Misura sul sito, con CPU x2, rete 2 MB/s e percorso vero:
- un volto costa circa 3 s di processore (profilo: 31 s per 10 volti);
- la partita chiede 25 figurine: 22 in campo, l'eroe e lo staff;
- dopo 145 s di partita ne erano pronte **5**.

Il resto cuoceva sotto il velo e durante il gioco, e intanto i corpi portavano la testa del pacchetto.

## Correzione
- `nomiPartita2356` (src/15) usa la stessa ricetta delle rose in campo di LiveMatch: `rosaInCampo914`, `contro368`, il rivale nell'undici
  e lo staff `staff553`, nello stesso ordine. Misurato: 27 nomi su 27 uguali a quelli che chiede la partita.
- La carriera (src/18) parte 3 s dopo l'arrivo sulla Home, solo se ci sono tutte queste condizioni:
  - c'è una partita di club da giocare in settimana;
  - non sei infortunato, squalificato, svincolato o chiamato in prima squadra;
  - l'**ultima partita giocata non è stata simulata**, così chi simula non paga il lavoro.

  Poi chiama `preparaTeste502(nomi,{casa:true})`.
- `preparaTeste502` (src/16) in modo casa:
  - parte **solo col disco**;
  - la testa che è già sul disco si salta senza leggerla (`_su2356`, solo la chiave);
  - ogni lavoro cede il passo a qualunque altra testa in fila (cerimonie, partita);
  - la testa cotta va sul disco, e quando la scrittura è finita (`_salva502` ora avvisa) **lascia la memoria** (`_lascia2356`). In partita
    si legge dal disco.
- Se la partita chiede una testa ancora in fila dalla Home, quella testa resta in memoria (promossa).
- «Simula» (`simulateAndAdvance`) chiama `fermaTeste2356`: le teste non ancora cominciate si annullano.
- Rosso `__CPM_NO_G2356`.

Disegno: le teste sono le stesse, perché la via del disco è quella del giro 502 che il telefono usa già.

## Misura (sito, CPU x2, rete 2 MB/s, percorso vero, disco acceso, 60 s di Home prima di «Gioca»)
| | senza (`__CPM_NO_G2356`) | con il 2356 |
|---|---|---|
| teste cotte nella Home e messe sul disco | 0 | 22 |
| memoria della Home dopo la pulizia (MB) | 23 | 25 |
| compiti lunghi nella Home in 60 s (numero · massimo · somma) | 3-5 · 221-313 ms · 0,35-0,69 s | 16-22 · 197-231 ms · 1,3-1,8 s |
| teste indossate dai corpi in partita | 6 in 150 s | 24-73 (21-68 dal disco) |
| velo d'ingresso | 26-28 s | 20-27 s (rumore) |

Le teste in partita arrivano molto prima. Con il 2356, in una corsa la ventesima era pronta 8,6 s dopo «Gioca», in un'altra 82 s. La
lettura dal disco passa dalla stessa fila delle teste, che negli highlight aspetta. Il velo non cambia, perché non aspetta tutte le
teste.

Nella Home c'è più lavoro: è lo stesso lavoro spostato prima, non lavoro in più. I compiti lunghi non superano quelli di prima.

## Guardiano `npm run casa-2356`
Banco con corpi e disco accesi, salvataggio S12:
- A: dalla Home almeno 2 teste cotte e lasciate, nessuna tenuta;
- B: in memoria al più 2 teste con la trama (quella in cottura e quella in scrittura);
- C: i nomi della Home sono uguali a quelli della partita appena aperta;
- D: in partita almeno 2 teste lette dal disco;
- E: «Simula» ferma la fila (22 annullate, nessuna nuova chiesta).

Verde 5 su 5. Rosso `CPM_ROSSO2356=1` (`__CPM_NO_G2356`): 0 su 5, boccia.

## Giro dei controlli
`node ci-runner.mjs giro casa-2356`: 17 su 18 verdi. L'unico rosso è schermate-97 D17, rosso anche su main 699.

## Fuori ambito
La Nazionale ha un'altra rosa e qui non c'è. Con il banco a disco spento (default di `cpmtest`) il 2356 non parte: i guardiani esistenti
non lo vedono.
