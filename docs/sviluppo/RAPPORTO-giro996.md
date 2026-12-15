# Rapporto giro 996 — PO-948 «sulla parata del portiere, inquadratura più vicina alla porta per qualche istante»

Ramo `claude/project-thread-qwehmb`, da main `138f1af`. GAME_VERSION non toccata, docs/governo non toccato.

## Il difetto, misurato

Sonda `misura-710.mjs` (giro 710): parate del compagno PROVOCATE (`CPM_PARATA=1`), corpi accesi, schermo 412×915, semi 1234 e 99,
testimone `__CPM_W710` sul fotogramma disegnato. Su main: 7 parate su 7 col portiere nel quadro ma **alto 0,063 dell'immagine**
(mediana; 0,049-0,067). Il quadro tiene l'eroe che ha servito, lontano dalla porta, e il tuffo si perde in fondo (foto «prima»).

## Cosa cambia (src/12, un blocco dopo la correzione del quadro del giro 96a/656)

Dal tuffo armato del giro 710 (il pallone lascia il piede del compagno) fino a 1,2 s di scena dopo il contatto, il **fotogramma
disegnato** stringe sulla porta: guarda il portiere (verso il pallone finché arriva, entro 14 u) e chiude l'ottica finché il portiere
è alto 0,18 dell'immagine (la taglia dell'eroe approvata sul telefono, 7.509), con portiere e pallone dentro l'80% del semiquadro;
mai più aperta della regia, mai sotto 9 gradi. Entra in 0,35 s, esce in 0,45 s, poi torna la regia. Come la correzione del giro 96a
la camera non si sposta (cambia dove guarda e quanto apre) e tutto si toglie al fotogramma dopo: nessuna retroazione sulla regia.

Due cose trovate per strada, entrambe misurate:
- **il corpo del portiere nel tuffo non sta dove sta il suo punto logico**: il busto del corpo acceso sta fino a 3 u davanti alla
  radice, e la radice la rimette sulla posizione logica il blocco 96a D5 DOPO questo punto. Inquadrando il punto logico (o il busto
  letto prima di D5) il portiere usciva dal quadro (ndc 1,2-1,9). Ora si inquadra il busto riportato sulla radice che verrà disegnata.
- dopo il contatto si resta sul portiere: seguire la respinta allargava e stringeva l'ottica a ogni rimbalzo (9°→26°→12°).
- la scossa del giro 548 si scala con l'ottica (`_sh948`), così a ottica stretta resta quella di prima a schermo (sulle parate oggi
  non scatta, quindi i numeri non cambiano: è una protezione).

Solo la parata del tiro del compagno (ramo `assist_shot` parato). Sulle conclusioni dell'eroe la storia resta l'eroe: non toccate.
Il testimone `__CPM_W710` porta in coda pallone nel quadro, apertura disegnata, peso dello stringere e busto del portiere (ndc, altezza).

## Misure

Guardiano nuovo `npm run parata-948` (misura-710, corpi accesi, semi 1234 e 99, rosso `__CPM_NO_G948`), contatto e 5 fotogrammi dopo:

| braccio | parate col contatto | altezza del portiere (mediana) | busto fuori quadro | regia tornata |
|---|---|---|---|---|
| verde | 7 | **0,18** (7 su 7) | 0 | 5/7 |
| rosso | 7 | **0,063** | 0 | 7/7 |

Soglie: verde ≥ 3 parate, mediana ≥ 0,15, busto dentro |0,9| in tutti i fotogrammi, regia tornata in almeno metà; rosso < 0,09.
Durata: circa 5 min per braccio. In `ci-runner.mjs` nella riga src/12|src/13 e fra i LENTI; `mappa-unica` verde.

Foto (corpi accesi, 412×915, entro 2 fotogrammi dal contatto): `docs/sviluppo/giro996/996-parata-prima-dopo.jpg`, tre parate prima/dopo.

## Controlli

- verdi: parata-948 (verde + rosso), test:logic 51/51, design-system, mappa-unica, save-compat 15/15, griglia-mobile (14 schermate × 5).
- career-critical: tagliato a 10 minuti (tetto della chiamata); tutti i pezzi arrivati sono verdi (recovery, persistenza, riferimento,
  doppio tap, giornata già giocata, registro, invarianti carriera). Il resto non l'ho girato.
- **parata-legibility è instabile anche su main** (riguarda il bus della parata del titolo, non il portiere): luminosità 64,8 / 64,1 /
  57,8 su main, 63,4 / 57,8 sul ramo, soglia 64. Voce nuova: «parata-legibility oscilla fra 57,8 e 64,8 sullo stesso build (soglia 64):
  rendere la misura stabile».
- Non girati (li gira il treno): gate 14/14, partita-vera, parata-710, hero-framing / hero-in-frame (nei ~2 s della parata del compagno
  l'eroe può uscire dal quadro: è voluto, ma se una di queste sonde passa dal ramo `assist_shot` parato può contarlo).

## Resta aperto

- Nel tuffo il busto del portiere arriva fino a 3 u davanti alla linea di porta (si vede bene ora, nelle foto «dopo»): voce nuova
  «nel tuffo sul tiro del compagno il portiere esce dalla porta di 2-3 u, si tuffa davanti al palo invece che sulla linea».
- La taglia 0,18 e la durata (1,2 s dopo il contatto) sono una scelta: da collaudare sul telefono.
