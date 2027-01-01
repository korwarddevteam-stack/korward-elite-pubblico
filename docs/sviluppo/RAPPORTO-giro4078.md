# Rapporto giro 4078 · PO-4305 — interviste sempre diverse (+ TV e radio dei club grandi)

Ramo: `claude/project-thread-fygwzt`. GAME_VERSION, `main` e `docs/governo` non toccati.

Parole di Antonio (01/01 01:51): «Cerca di variare sempre le interviste pre-partita, post-partita e in generale. Sono sempre le
stesse domande e le stesse risposte. Alla lunga diventa noioso. Dai il meglio di te.»
Poi (01/01, riportate dal coordinatore): «Magari le cose più semplici mettile in campo subito, quelle che ritieni più complicate
post produzione.» · «I club più importanti e grandi hanno anche una propria TV e radio, quindi ogni tanto, sempre in maniera
armonica, fare delle interviste oppure degli eventi legati al club.»

## 1. Misura di partenza (sonda `tests/visual/interviste-varieta.mjs`, 4 stagioni da professionista, handler veri)

| tipo | interviste | domande diverse | % ripetute | ripetuta dopo (partite, mediana) |
|---|---|---|---|---|
| pre partita | 27 | 7 | 74,1% | 39 |
| post partita | 74 | 42 | 43,2% | 47 |
| settimana | 29 | 26 | 10,3% | - |
| tutte | 130 | 75 | 42,3% | - |

Cause misurate: la conferenza pre partita pescava fra 8 domande fisse; la memoria del giro 183 vale solo per la stagione, quindi
a stagione nuova tornano le stesse; nel post partita i gruppi di domande per situazione sono piccoli (3-6).

## 2. Cosa cambia (src/07, src/18)

1. **Memoria di carriera** nel salvataggio (`ivMem183.c`, ultime 500, campo additivo: un salvataggio vecchio parte vuoto, la
   migrazione lo conserva): fra le domande adatte escono prima quelle mai fatte, poi quelle fatte da più tempo (`nuove4078`).
2. **Pre partita** (`domandaPre4078`): 40 domande nuove, legate alla situazione vera — digiuno di gol, gol di fila, ultimo
   risultato, serie di vittorie/sconfitte, primi/ultimi in classifica, casa/trasferta, favoriti/sfavoriti, ex squadra, ex
   compagno nominato (`{ex}`), derby, rientro dall'infortunio, contratto in scadenza, corsa al titolo, salvezza, coppa, Europa,
   Nazionale, prima di campionato, traguardo in carriera. Due volte su tre la situazione, una la generica. Le regole già decise
   restano: niente classifica a titolo già vinto (`classificaChiusa8`), niente «oggi» prima dell'inizio (`campionatoNonIniziato1024`),
   Primavera solo domande adatte.
3. **Post partita**: 42 domande nuove (digiuno rotto, digiuno, gol di fila, goleada, batosta, serie, ex compagno, Europa, coppa,
   Nazionale, gol, assist, voto alto/basso, doppietta) coi numeri veri; scelta del gruppo con domande mai fatte.
4. **Aggancio**: metà delle domande generiche (post e settimana) si apre con il fatto del momento («4 partite di fila in gol, e in
   città non si parla d'altro. …»), mai se il tema è già nella domanda o nelle risposte.
5. **TV e radio del club** (la parte semplice): club con prestigio 88 o più, da professionista, una settimana con intervista su
   tre la fa «<club> TV» o «Radio <club>» al posto del giornale, con tono di casa e una domanda su un fatto vero (gol, assist,
   presenze, ultima partita, serie, digiuno). Non si aggiungono interviste; senza fatto vero torna il giornale. Stessa scena.
6. Effetti delle risposte: stesse tarature di oggi (morale, fiducia, popolarità, forma su tre profili già usati).
7. Inglese: 394 frasi in `tools/lingua/diz/zz-interviste-4078.json`, `assets/lingua/en.js` ricostruito.

## 3. Misura dopo

Stessa sonda, 4 stagioni: pre 41 / 37 diverse / **9,8%** ripetute (mediana 103 partite) · post 78 / 75 / **3,8%** · settimana 17 /
17 / 0% · **tutte 136 / 129 / 5,1%** · risposte ripetute 7,4% · 0 errori. Braccio rosso (`__CPM_NO_G4078`): tutte 36,3%.
Partite simulate con `Math.random`: i conteggi variano di qualche punto fra due giri.

## 4. Guardiano `npm run interviste-4078` (riga `src/0[0-8]-` della MAPPA)

3 stagioni in un club grande (prestigio 95). VERDE: ripetute ≤ 12% (tutte) e ≤ 15% (pre) · TV/radio provocate nelle settimane 4-34
fra 5 e 20 su 31 nel club grande e 0 in un club piccolo · nomi «… TV» / «Radio …» · nessun `{n}`/`{ex}` non riempito · 0 errori.
Il braccio rosso deve uscire senza TV e con ripetute ≥ 15%. Ultimo giro: verde (ripetute 1-3%, TV 9/31, piccolo 0/31); rosso TV 0,
ripetute 36,9%. `CPM_NO_G4078=1` gira solo il rosso ed esce rosso. `npm run mappa-unica` verde.

## 5. Foto (`tests/visual/foto-interviste-4078.mjs`, `__CPM_G2794=1`)

Domande più lunghe (pre con aggancio, post, TV) a 360 e 412 px, testo normale e grande (×1,15): 12/12 intere. Il varco di collaudo
`forceIv1660` accetta ora testata e momento (solo banco).

## 6. Controlli (sul banco, 01/01)

Verdi: `interviste-4078` (verde + rosso) · `interviste-183` · `interviste-211` (46/46; prima della correzione 2 ko: le domande di
coppa «passa» non dicevano «avanti», riscritte) · `domande-2850` · `nessun-passato-1024` · `prematch-3235` (rosso cade) ·
`testi-1660` · `lingua-3410` · `test:logic` 81/81 · `save-compat` 15/15 · `career-critical` · `mappa-unica`. `check-src` IDENTICO.
Non girati qui (lasciati al treno su GitHub): `validate-situations`, `replay`, `partita-vera`, `test:vision`, `typing-shortcuts`:
il giro non tocca motore, partita 3D né scene.

## 8. Resta per dopo la produzione

- Studio 3D della TV del club ed eventi del club (visite, dirette, serate): chiesto come «dopo» da Antonio.
- Risposte alternative per le domande vecchie (oggi cambiano le domande, le risposte delle vecchie restano quelle).
- Voce nuova: nessuna.
