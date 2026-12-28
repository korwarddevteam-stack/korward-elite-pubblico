# Giro 3310 · PO-3537 — i capelli del pubblico in primo piano

**Difetto.** Alla serata di beneficenza la camera sta dietro il pubblico e una nuca occupa il primo piano: sembrava un casco, col contorno a spigoli, righe tutte uguali come il velluto a coste, attaccatura a denti e un ciuffo triangolare davanti all'orecchio. Le stesse forme servono alla sala stampa.

**Causa.** La testa del pubblico è alleggerita a un punto ogni 12 mm; il bordo dei capelli teneva o scartava il triangolo intero, e la linea saltava di 10 cm davanti all'orecchio; le ciocche della trama avevano un passo fisso (61,7 su 1024) che ricadeva su se stesso.

**Correzione** (`_chioma3310`, src/16): la calotta si infittisce una volta e si leviga senza rimpicciolire; l'attaccatura è una linea continua che taglia i triangoli e gira tonda attorno all'orecchio; ciocche a passo irregolare; la chioma lunga cade sulla nuca senza punte ai lati. Si calcola una volta sola, nella cache del pacchetto; gli stessi disegni di prima. Interruttore `__CPM_NO_G3310`.

| | prima | dopo |
|---|---|---|
| lati a spigolo sulla nuca | 18% e 32% | sotto 8% |
| denti sull'attaccatura | 36% e 52% | 2% |
| trama che si ripete | 0,42 | 0,14 |
| punti di sfondo fra capelli e testa | 31 e 122 | 0 e 1 |
| triangoli di una chioma | 389 e 429 | 1584 e 1586 |
| preparazione del pubblico | 60 ms | 88 ms, una volta |

Il peso in più vale per le sole persone inquadrate: circa 1.200 triangoli a testa (nello stretto del telefono 3-5 persone).

**Guardiano** `npm run capelli-pubblico-3310` (riga src/16 della MAPPA), rosso con `CPM_ROSSO=1`.

**Controlli verdi:** capelli-pubblico-3310, dettagli-2053, conferenza-192, sala-1187, sala-1360, sala-1751, conferenza-1577, sala-pelle-2505, saluto-1881, volti-appunti-3083, programmi-3037, copie-1952, gara-2397, mappa-unica.

**Rosso non di questo giro:** palco-microfono-2624 punto D (mano del saluto 3 cm sopra la spalla), uguale sulla base 7.999.760.

**Non girati:** gate, partita-vera, sentinelle (al treno).
