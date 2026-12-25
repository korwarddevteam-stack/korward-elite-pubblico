# Giro 2454 · PO-2681 · Righe della maglia pulite anche di fianco

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Dal giro 2109 le righe stanno a distanza fissa dal centro: dritte sul petto, ma sul fianco la stoffa corre quasi parallela a quella
distanza e ogni gobba spostava il bordo. Di lato le righe erano larghe, ondulate e seghettate, con una punta sotto il braccio.

**Correzione** (`src/12`, `_FIANCO2454` dentro `_RIGHE2109`): fino a 10 cm dal centro e sopra l'ascella tutto com'era; oltre, la riga gira attorno a
un perno dentro il fianco e alla cucitura laterale cade a un numero intero di righe, cosi' davanti e dietro si incontrano. Vale per strisce larghe e
sottili. Nessun programma in piu'. Interruttore `__CPM_NO_G2454`.

**Guardiano** `npm run fianco-2454` (1 min): larghezza delle righe viste di lato; irregolarita' verde 12,0 e 13,3 % (soglia 18), rosso 30,5 e 28,1 %
(soglia 23).

**Prove verdi**: fianco-2454, righe-2109, maglia-1615, maglia-scene-2451, cerchi-2026, manica-1843, colletto-2088, dentino-2162, mappa-unica.
**Rossi gia' prima**: strisce-1433 (il braccio rosso non separa, noto dal 2109); tuta-2091 (braccio rosso 2153 cieco: 0,057 anche sul commit 49db15fd).
**Non girati**: gate completo, partita-vera, sentinelle.
