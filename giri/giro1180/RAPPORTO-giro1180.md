# Giro 1180 · PO-1406 · Pullman in arrivo: più dettagli, credibili

Richiesta di Antonio (21/12 14:27): «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici».
Ordine del coordinatore (17:43): scene fuori partita una alla volta, stesso metodo e costo entro circa il 15% dei fotogrammi.

## Cosa cambia (src/16, `_pullman1180`, chiamata in `Pullman1020` prima di girare il pullman)
- **Marciapiede in primo piano** (metà del quadro): prima era una griglia di quadrotti tutti uguali. Ora ci sono masselli 30x15 a corsi sfalsati,
  con tinte diverse, smusso, giunto, macchie e un bordo in granito accanto al cordolo.
- **Strada**:
  - strisce pedonali a sinistra della sosta;
  - caditoie lungo i due cordoli e due tombini;
  - qualche pozzanghera lucida.
- **Arredi bassi** (non coprono mai il pullman: ognuno sta sotto la linea della sua base vista dalla camera):
  - cestini;
  - panchine con lo schienale verso la camera;
  - fioriere con la siepe;
  - una rastrelliera.
- **Pullman**:
  - luci di ingombro arancioni sulle fiancate;
  - sportelli del bagagliaio con i maniglioni;
  - tergicristalli e targhe;
  - botole sul tetto e luci d'angolo;
  - paraspruzzi.
  - I pezzi sono uniti per finitura dentro il gruppo del pullman.
- **Cielo**:
  - nuvole basse schiarite dal basso dalla città;
  - skyline all'orizzonte con le finestre accese e qualche torre con la luce rossa, che spunta oltre la facciata quando è bassa (stile «mattoni»).
- **Costo**: i pezzi piccoli fermi del piazzale (paletti, lampioni, tornelli, strisce, arredi) sono uniti per finitura, in Standard con i colori nei vertici, così il metallo resta metallo. In tutto 261 pezzi diventano 18 chiamate.

Il rosso `window.__CPM_NO_G1180` riporta la scena di prima. Il testimone è `window.__CPM_PULL1180`.

## Misura (guardiano `npm run pullman-1180`, 412x915, cronologia ferma a 4 s)

| | verde | rosso |
|---|---|---|
| dettaglio marciapiede (gradiente, righe 70-86%) | 12,95 | 3,10 (x4,2) |
| cielo sopra la facciata (righe 26-38%, colonne 45-100%) | 6,81 | 3,56 (x1,9) |
| chiamate di disegno | 132 | 137 |
| fotogrammi/s (migliore di 4 finestre) | 17,7-18,3 | 19,0-19,3 (−5/−7%) |
| texture | 2,33 Mpx | 1,49 Mpx |
| heap | 23 MB | 22 MB |

## Controlli
- pullman-1180 VERDE.
- Vicini VERDE: pullman-1020, pullman-1029, pullman-204, pullman-1315, aereo-1348.
- test:logic 81/81; mappa-unica uscita 0.

Foto: `docs/sviluppo/giro1180/pullman-prima-dopo.jpg` (prima a sinistra, dopo a destra, censimento a 6 s).
