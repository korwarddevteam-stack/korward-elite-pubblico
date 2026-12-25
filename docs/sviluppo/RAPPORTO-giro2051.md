# Giro 2051 · PO-2278 · Il ritmo delle scene 3D fuori dal campo

Antonio, 24/12 20:47: «Troppo tempo perso a zoomare sull'eroe ad ogni highlights e sul tiratore. Quasi preferivo com'era prima» · «Una via di mezzo».
Parlava degli highlights; il coordinatore ha chiesto di applicare lo stesso principio alle scene fuori dal campo, togliendo solo le attese vuote.

## Misura (`ritmo-2051.mjs`: orologio finto, scena come nel gioco, dal velo alzato alla chiusura)

| Scena | Prima | Dopo | Cosa si e' tolto |
|---|---|---|---|
| Spogliatoio prima della partita | 14,3 s | 12,6 s | 1,7 s di panoramica iniziale senza scritte (vale anche per le varianti cerchio e capitano) |
| Pullman in trasferta | 9,1 s | 6,9 s | piazzale vuoto all'inizio, pullman gia' fermo alla fine |
| Aereo | 9,2 s | 6,9 s | come il pullman |
| Sorteggio | 9,8 s | 8,1 s | tabellone lontano all'inizio, coda finale |
| Firma del contratto | 11,6 s | 9,9 s | coda della foto ufficiale (i tre lampi restano) |
| Autografi | 9,5 s | 8,0 s | attesa prima dello scatto e coda |
| Visite mediche e fisioterapia | 7,4 s | 6,1 s | coda (sotto i 6 s la frase del medico non si legge) |
| Spot, ospedale, scuola calcio, beneficenza | 8,4 s | 6,5 s circa | coda a camera gia' arrivata |

Le battute, i gesti e le rivelazioni restano agli stessi istanti della cronologia: la scena comincia piu' avanti e finisce prima.
Ospedale, scuola e fisioterapia usano la stessa durata di spot e visite mediche: non hanno una riga propria nel guardiano.

## «Salta» e caricamento
- Le scene a tempo hanno tutte «Salta», toccabile appena la scena si vede. Spot e ospedale compresi, sotto il velo compare entro circa mezzo secondo
  (sonda apertura-1343, processore del banco). Pullman e aereo: 0,6-0,9 s.
- Serata di presentazione, gala', ritiro, parata, ufficio, zona mista: nessun conto a tempo, si va avanti col tasto.
- Velo prima di vedere la scena, sul banco (scheda grafica simulata, due prove insieme: NON e' il tempo del telefono): 2,3-7 s a caldo,
  5-12 s alla prima apertura. Il piu' lungo e' la parata (8,7 s a caldo). Il giro non lo tocca.

## Non toccati, perche' il taglio cambia la scena
- Spogliatoio dopo la sconfitta (2,4 s di silenzio) e consegna della fascia (2,2 s): il silenzio iniziale e' la scena.
- Camminata dell'eroe verso il tunnel (3,6 s, chiesta nel PO-975): toglierla porterebbe lo spogliatoio a circa 9 s.
- Varianti lunghe dello spogliatoio: cerchio 14,4 s, capitano 15,9 s dopo il taglio. Accorciarle vuol dire togliere una battuta.
- Le due scene di fila: firma + visite mediche (ora 16 s, erano 19); pullman + spogliatoio in un derby fuori casa (19,5 s, erano 23,4).
- Filmato d'avvio: circa 24 s, di cui 5,5 per leggere le istruzioni. Si vede una volta e si salta.
- Alzata della coppa: sta nella partita, non misurata qui.

## Guardiani
- Nuovo: `npm run ritmo-2051` (verde e rosso `__CPM_NO_G2051`, letto al caricamento).
- Verdi: spogliatoio-854, firma-1019, firma-1754, infermeria-1018, autografi-883, sorteggio-1021, pullman-1020, aereo-1348, mappa-unica, check-src.
- Limiti di durata aggiornati in impegni-863, infermeria-1018, autografi-883, pullman-1020, sorteggio-1021. In pullman-1020 anche il punto di partenza
  del pullman (30 invece di 40) e l'attesa prima del tocco su «Salta» (1 s invece di 2,5).
- impegni-863: braccio verde senza guasti in tutte e quattro le scene, ma il guardiano esce ROSSO perche' nel suo braccio rosso (`__CPM_NO_G1234`)
  cadono anche altre misure. Girato intero su main: stessi guasti, scena per scena. Non viene da questo giro e il gioco e' giusto; va riparato il controllo.
- Non girati: gate completo, partita-vera, career-critical.
