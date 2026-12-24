# Giri 1905-1906 (PO-2132, PO-2133) — scene del ritiro pre-stagione

Richiesta di Antonio, 24/12 10:19: «migliora anche le scene del ritiro pre stagione».

## Come ho guardato
Sonda `tests/visual/giro-1905-giro.mjs`: ritiro aperto dal percorso vero (wizard → «Parti per il ritiro»), telefono 384×758, corpi accesi,
tutte le pagine una per una, di giorno e al tramonto. Nove scene viste: arrivo, mister, tifosi, tiri, partitella, scatti, stretching, foto, riposo.
La sonda segnala ogni corpo alto più del 22% del quadro che esce dal bordo per più del 12% della sagoma.

## Difetti trovati
1. Foto di squadra: la prima fila sedeva su un blocco marrone pieno (sembrava terra); davanti cinque palloni sparsi, la cassa blu delle borracce
   e la sacca a rete mezza fuori dal bordo.
2. Corpi tagliati dal bordo in primo piano: mister (il preparatore a sinistra), test atletici (il preparatore a 4 m dalla camera, poi chi torna
   al passo sulla corsia di destra), riposo (i due che arrivano e la coppia che parla).
3. Mister: il gruppo in due archi perfetti, «soldatini».
4. Arrivo: la pagina dice «Il pullman della squadra arriva…» e in campo non c'era un pullman.
5. Non corretti (restano): partitella con tutti nella stessa maglia (una pettorina richiede di sapere la mappa della maglia, che contiene anche le
   braccia: rischio di colorare la pelle); test atletici poco leggibili come «corsie»; camera del mister sempre alle spalle del mister (provata
   una vista di tre quarti: il mister si perdeva nel gruppo, tolta).

## Correzioni
- 1905: `_panca1905` (panca a doghe con gambe e traversi di metallo); nella foto spariscono palloni sparsi, cassa e sacca (`sparsa1905`);
  preparatore e camere spostati (mister, scatti, riposo); arco del gruppo con piccole differenze di raggio, angolo e sguardo.
- 1906: `_bus1906`, granturismo del club (12,4 m, profilo estruso, parabrezza inclinato, livrea col nome, vetrata scura, porta, ruote, fari,
  ombra) parcheggiato oltre l'angolo del campo, solo nella scena «arrivo». Testimone `__CPM_R518.bus1906`.

## Guardiano
`npm run ritiro-1905`: (A) nessun corpo tagliato in 8 scene × 3 momenti, (B) panca vera e 0 oggetti sparsi nella foto, (C) pullman visibile e
nel quadro dell'arrivo. Rosso `__CPM_NO_G1905` + `__CPM_NO_G1906`: corpi tagliati (arrivo, scatti), panca a blocco, 14 oggetti sparsi, niente pullman.

## Altri controlli
Verdi: ritiro-518, ritiro-489, ritiro-1774, ritiro-1029, ritiro-1182 (rifatto da solo: in coppia era rosso per i fotogrammi), ritiro-968,
ritiro-971, ritiro-1514, test:logic. **ritiro-701 rosso**: il braccio rosso non trova più i «passi sul posto» (P); è rosso uguale anche con le
mie modifiche spente (`__CPM_NO_G1905`), quindi c'era già (probabilmente dal giro 1029, che ha fermato le gambe della clip idle).
Non girati: gate completo e partita-vera (nessun file di partita toccato).

Foto: `giri/ritiro-1905/ritiro-prima-dopo-384.jpg`, `giri/ritiro-1905/pullman-da-vicino.jpg` (cartella del progetto).

## Secondo giro (1907-1909)
Prima: unione del giro 1875 (braccia fuori partita, c8c1571f), così le foto sono fatte coi gesti nuovi.
- 1907 / PO-2134: test atletici leggibili (`_test1907`, src/16). Corsie dipinte da x -6 a 6, linea di partenza, fotocellule a 0 e 20 m
  (palo, piede, scatola, luci), tabellone «SPRINT 18 M» col tempo della batteria, quattro per batteria che partono insieme, preparatore
  col cronometro accanto al traguardo, camera di fianco più vicina. Rosso `__CPM_NO_G1907`.
- 1908 / PO-2135: pettorine nella partitella (`_pettMat1908`/`_pettorina1908`). Copia del materiale della maglia con un pezzo di shader
  (stesso schema di `_stemma1838`): colora solo il busto nelle coordinate di riposo (|x| < 0,19, y 0,97-1,43, scollo), braccia e maniche
  restano della maglia. Metà della squadra, solo in questa scena; alla fine della scena materiali rimessi e copie liberate. Staff e mete
  dei giocatori spostati dal lato della camera (il mister passava a 3 m dall'obiettivo). Rosso `__CPM_NO_G1908`.
- 1909 / PO-2136: ritiro-701 chiuso. Il braccio rosso non riproduceva più i passi sul posto perché dal giro 1029 (`_idleCalmo1029`) e dal
  giro 1821 (gambe composte da fermi) il gioco li toglie anche col vecchio interruttore spento: era il controllo, non il gioco. Ora il braccio
  rosso spegne anche `__CPM_NO_G1029P` e `__CPM_NO_G1821`; verde 0 difetti, rosso cade su P, W, S, T. ritiro-1905: A su 5 momenti per scena.

Guardiano `npm run ritiro-1905` con (D) test atletici: tabellone e almeno 25 pezzi (verde 34, rosso 17) ed (E) pettorine: 4 corpi, lime nel
primo piano 5,2% (rosso 0,6%, il prato). Verdi: ritiro-1905, ritiro-701, ritiro-518, ritiro-489, ritiro-1774, corsa-ritiro-1824, test:logic.
braccia-1875: verde ok, rosso NON confermato su questo ramo (flessione 76 contro >90); sulla punta del suo ramo passa. Segnalato.
Non girati: gate completo, partita-vera (nessun file di partita toccato), ritiro-1182/1029/968/971/1514 in questo giro.
Foto: `giri/ritiro-1905/test-atletici-pettorine-prima-dopo-384.jpg`, `giri/ritiro-1905/pettorine-da-vicino.jpg`.
