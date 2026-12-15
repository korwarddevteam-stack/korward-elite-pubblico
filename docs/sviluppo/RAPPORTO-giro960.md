# Giro 960 — PO-884 + PO-892: il banco fedele, le scene forzate hanno il motore

Ramo `claude/project-thread-u90qzb` da main 1a7f41a (7.999.327). GAME_VERSION e docs/governo non toccati.
Tocca il gioco solo sul percorso del banco (src/15, dentro `__CPM_FORCE_SIT`, ricomposto con build-src) e l'harness.

## Il difetto
Sul banco le scene forzate non hanno il motore del possesso (giro 683, 688): i ventidue li muove lo scrittore di scena, i portieri il vecchio
ciclo. In partita vera nelle scene d'attacco li muove B3 (`scenaMuovi`) da dove li ha lasciati il gioco nei due minuti del ponte. Una sonda
che misura posizioni in scena forzata misura quindi un posizionamento che il telefono non ha.

## Cosa cambia (opt-in, il banco di prima resta il default)
1. **src/15, `__CPM_FORCE_SIT`**: con `?cpmtest=1&banco960=1` (e motore nato), prima di aprire la scena si fa il ponte con le stesse chiamate del
   battito: piazzato dell'eroe → `chiedi.piazzato` (come il ponte vero), altrimenti `chiedi.turno` verso il lato della scena; 44 passi del
   motore (2 minuti da 22); i ventidue vanno dove il motore li ha portati (stessa scrittura di `_specchi898`); `chiedi.scena()` ferma il motore.
   Rosso `__CPM_NO_G960`. Testimone `__CPM_P960` (ponti, passi, errori).
2. Il blocco di nascita del giro 683 non scatta con `banco960=1`.
3. **lib/harness.mjs**: opzione `openMatch(..., {banco960:true})`: aggiunge la query e ASPETTA l'evento «motore nato» (fino a 120 s, poi l'apertura
   fallisce) prima di LOAD_ALL. Nessun chiamante esistente cambia.
4. Sonda `misura-960.mjs`, guardiano `npm run banco-960`, riga nella MAPPA (src/15).

## Misura (gi86, gi62, gi13, gi31; corpi spenti, una pagina per braccio, 3,5 s di scena)
| braccio | motore alla 1ª forzatura | portiere ospite gi86 / gi62 | x media avversari gi86 |
|---|---|---|---|
| vecchio (banco di prima) | no | 57,9 / 55,1 | 94,1 |
| **fedele (banco960)** | **sì, 4 ponti su 4** | **53,4 / 51,3** (52,8 in una prova prima) | 83,3 |
| rosso (fedele + `__CPM_NO_G960`) | sì, 0 ponti | 53,5 / 53,2 | 78,0 |
Partita vera (giro 688): portiere 49-52. Il banco fedele ci va a 1-2 u; quello di prima a 4-6.

## Cosa NON cambia
Il gioco vero (nessun `banco960`), tutti i guardiani esistenti (nessuno passa `banco960`: lo adotta chi vuole), le soglie, GAME_VERSION.

## Esiti
- `npm run banco-960` ✅ verde: fedele ✓, vecchio ✓ (motore non nato, 0 ponti), rosso ✓ (0 ponti).
- `npm run mappa-unica` ✅. `node tools/check-src.mjs`: sorgente e ricomposto identici dopo build-src.
- `banco-683` ✅ verde (verde + normale + rosso): il banco di prima non cambia.
- Non girati: catena completa, validate-situations, partita-vera (il percorso nuovo vive solo sotto `banco960`, che nessuno usa ancora; li fa il treno).

## Onestà / cosa resta aperto
- Il banco fedele NON riproduce tutto del gioco vero: il motore non riceve la posizione dell'eroe durante i 44 passi, gli eventi del ponte
  (tiri, occasioni) non si narrano e il tabellino del motore può contarli. Misura le POSIZIONI, non la cronaca.
- La variabilità fra prove è ~0,6 u sul portiere (52,8 vs 53,4): la soglia del guardiano è [47,55], non un valore secco.
- Non ho convertito i guardiani tarati sul banco (`tiri-367`, `portiere-688`, `deviazione-628`…): ognuno va ritarato col suo braccio fedele,
  un giro per guardiano. Voce nuova: «portare i guardiani di posizione al banco fedele, a partire da tiri-367 e portiere-688».
- Prova nel gioco vero e sul telefono: non necessaria (nessun cambiamento fuori dal banco).
