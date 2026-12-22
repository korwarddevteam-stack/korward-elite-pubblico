# Giri 1400-1401 (PO-1627/1628) · pullman e stadio all'arrivo

Richiesta di Antonio 22/12 23:13: «Nella scena 3d Migliora il pullman e lo stadio deve essere diverso in base allo stadio del club»
(valgono anche 16/12 «scatoletta di tonno», 18/12 «stadio sempre lo stesso» e «omini neri nel pullman»).

## Misura prima
Censimento di `facciata1315` sui 252 club professionistici: la facciata «classica» toccava 48 club, fra cui 32 dei 40 ferri di cavallo,
7 stadi in collina e 4 storici italiani: tre trasferte su sei (Firenze, Brianza, Nerazzurri) davano la stessa facciata, cambiava solo il
colore della fascia. La citta' dietro lo stadio era la stessa in tutte le trasferte, mentre in partita lo sfondo segue `fondo1239`.

## Fatto
- Giro 1400 (stadio, src/16): tre facciate nuove (ferro: lamiera e controventi d'acciaio, colonne e tabellone sui tralicci; collina:
  tribuna bassa e collina alberata dietro, alberi in InstancedMesh; rampe: due torri con la rampa a spirale); tinta della struttura e della
  copertura dello stadio vero (`tinta1239`), niente pensilina se lo stadio non ha copertura, citta' di sfondo dallo stesso `fondo1239` della
  partita (montagne innevate, porto con gru e faro, duomo e campanile, grattacieli, paese). Classica 48 → 5 club; 8 stili, il piu' usato 20%.
  Rosso `__CPM_NO_G1400`.
- Giro 1401 (pullman, src/16): muso piu' inclinato, spigoli tondi, parabrezza panoramico, vetrata oscurata continua (dentro si intuiscono
  solo poggiatesta e luci di cortesia), fascia nera dei fari a LED, linea LED sotto i finestrini, livrea a onde con lo stemma, gonna scura,
  carenatura del tetto arrotondata, vernice lucida. Rosso `__CPM_NO_G1401`.

## Prove
Guardiano nuovo `npm run pullman-1401` (riga src/16 della MAPPA): verde VERDE, rosso ROSSO. Verdi: pullman-1020, pullman-1180, pullman-1315,
pullman-1361, pullman-1362, stadi-1239, test:logic (81/81), mappa-unica. Non girati: gate completo e partita-vera (la scena del pullman non
tocca motore ne' partita). Foto: project-files giri/giro1400/.
