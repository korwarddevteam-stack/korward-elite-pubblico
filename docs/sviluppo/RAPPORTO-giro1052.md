# Giro 1052 · PO-1255 — quattro rossi di logica della mappa 7.999.421

| Guardiano | Riprodotto in locale | Verdetto | Cosa e' cambiato |
|---|---|---|---|
| stile-unico-75 | si', 16 casi su 16 «la seconda migrazione cambia ancora» | **difetto vero** della migrazione | src/17: i nomi dei compagni si riallineano anche al primo caricamento |
| neutro-287 | si', 18 casi su 18, stessa frase | stessa causa | nessuna modifica al guardiano |
| nazionale-155 | si', B: svincolato con 4 presenze | **difetto vero** della carriera | src/18: niente Coppa delle Nazioni d'estate da svincolato |
| passaggio-795 | no: verde 3 su 3 (una da sola, due in parallelo) | non riprodotto | nessuna modifica (regola: niente cambi senza difetto riprodotto) |

## 1. Migrazione in due passi (stile-unico-75, neutro-287)
Misura (sonda sulla fixture save-190): fra la prima e la seconda migrazione cambiava SOLO `teammates`: 3 nomi su 3 diversi, archetipi
e legame uguali; la terza migrazione era ferma. Causa: un salvataggio senza `legameTen` entrava nel ramo della tantum del legame, e il
riallineamento dei nomi alla rosa (`syncTeammateNames`) stava nell'`else` di quel ramo: al primo caricamento niente nomi, al secondo si'.
Correzione: il riallineamento gira anche dopo la tantum. Rosso `__CPM_NO_G1052` = comportamento di prima
(`CPM_NO_G1052=1 node stile-unico-75.mjs` esce rosso con le stesse 16 frasi).

## 2. Svincolato in Coppa delle Nazioni (nazionale-155)
Misura: profilo B svincolato tutta la S5, il CT rifiuta le 4 finestre (9/19/28/35), poi alla W.39 `natHistory` ha 4 gare di
Coppa delle Nazioni simulate con l'eroe in campo (2 gol, 1 assist, voti 6,7-7,4). Dal giro 723 (PO-961) la Coppa delle Nazioni parte
all'arrivo dell'estate e la sua chiamata non guardava il contratto, mentre la regola PO-155 dice «da svincolato niente Nazionale».
Correzione: la chiamata della Coppa delle Nazioni salta se `contractExpired`. Rosso `__CPM_NO_G1052` (`CPM_ROSSO=g1052 node
nazionale-155.mjs` → B fallisce, atteso). Europeo/Mondiale non toccati: li' le gare gia' segnano «svincolato: non schierato».

## 3. passaggio-795
Verde 3 volte su 3 sul banco, lato uguale 4/4, ripiego uguale, compagno servito sul punto. Nel confronto del giro 1033 era fra i
«guariti da soli»: e' probabilmente un instabile del runner sotto carico. Da riguardare solo se la prossima mappa lo ridà rosso, col
log della parte.

## Prove girate (banco locale)
stile-unico-75 verde + rosso · neutro-287 verde · nazionale-155 verde + rosso g1052 · passaggio-795 verde x3 · save-compat 15/15 ·
career-critical verde · build-src + check-src. Non girati: gate completo e partita-vera (motore non toccato).
