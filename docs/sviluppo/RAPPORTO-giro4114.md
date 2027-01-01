# Giro 4114 · PO-4341 — a pari merito il premio si divide

Richiesta di Antonio (1/1/2027): «Se a fine stagione divento capocannoniere con un altro, oppure qualsiasi altro problema a pari
merito, non ha senso che viene premiato l'uno o l'altro a caso, ma piuttosto premiare entrambi.»

## Causa misurata
Le classifiche marcatori (`generateLeagueScorers`, `generateCupScorers`, classifica europea in `generateSeasonAwards`) mettevano
l'eroe in lista **per ultimo** e ordinavano per gol con un ordinamento stabile: a pari gol l'eroe restava dietro, e il premio
guardava solo chi era primo in lista. Sonda `tests/visual/misura-pari.mjs` (3 leghe × 5 stagioni, eroe con gli stessi gol del
primo): **prima 15 su 15 premio all'altro** (eroe 2° o 3°), **dopo 15 su 15 premio all'eroe, diviso con l'altro**.

## Cosa cambia
- Funzioni comuni in src/17: `ordina4114` (a pari valore l'eroe non finisce dietro), `posto4114` (posto da competizione: a pari
  gol stesso posto), `primi4114` / `con4114` (tutti i primi a pari merito), `nomi4114` («A, B e C»).
- **Capocannoniere di campionato** (tutte le divisioni, Lega B compresa) e **Re dei Bomber** (Europa): a pari gol vince anche
  l'eroe, e il premio porta `pari` con gli altri primi.
- **Miglior assistman** (premio a sorpresa): a pari assist il premio è diviso.
- Testi «a pari merito con …» in: riepilogo premi (I tuoi premi, riga Re dei Bomber), galà (busta, classifiche, «Il premio è tuo,
  a pari merito»), titolo nel foglio di fine stagione «Capocannoniere (a pari merito)», Bacheca, diario, notizie, albo (leghe e
  coppe: «Capocannonieri a pari merito: A e B», anche fra due non-eroi), classifica marcatori, Coppa ed Europa, duello col primo
  («Sei in testa a pari merito con X»), Corsa ai premi.
- Medaglie e posti nelle classifiche marcatori: a pari gol stesso posto.
- Inglese: 23 testi nuovi in `tools/lingua/diz/zz-pari-4114.json` («shared with», «Joint top scorers»), `assets/lingua/en.js` ricostruito.
- Salvataggio: due campi facoltativi nuovi in `player.awards` (`pariCapo4114`, `pariScarpa4114`: stagione → nomi), solo per le
  stagioni che finiscono da ora; nessun bump di SAVE_VERSION.

## Cosa NON cambia
- Classifiche di squadra: intatte.
- Premi a voto o punteggio con decimali (MVP, Trofeo d'Oro): non sono parità, lasciati come sono.
- Premi a soglia senza classifica (Capocannoniere Primavera, Giovane dell'anno): nessuna parità possibile. La Squadra dell'anno
  beneficia da sola, perché legge `playerWins` del capocannoniere.
- Nessuna scena 3D nuova: il galà mostra l'eroe come prima.
- Classifica storica dei marcatori di sempre (hofPos): fuori ambito.
- Il premio personale del rivale (src/18, rivale con gol ≥ dell'eroe e almeno 13 quando l'eroe non vince): invariato.

## Censimento (dove un pari è possibile)
- Tornei della Nazionale: nessun premio individuale di capocannoniere trovato nel codice.
- Bonus di contratto o sponsor legati al capocannoniere: nessuno trovato; morale e popolarità seguono `playerWins` da soli.
- Duello col capocannoniere: il pari era già gestito (7.462), ora il testo lo dice.

## Carriere già in corso (proposta, nessuna riscrittura)
L'unico dato certo è `player.lastAwards.aw` (solo l'ultima stagione: top3 della classifica marcatori coi gol e `isPlayer`).
L'albo conserva solo il nome del primo e lo storico ha i gol di tutte le competizioni: per le stagioni più vecchie un pari non
si può riconoscere con certezza. Proposta per Antonio: se vuole, al caricamento si può riconoscere un pari SOLO sull'ultima
stagione (eroe con gli stessi gol del primo in `lastAwards`) e aggiungere il titolo in Bacheca con la scritta «a pari merito».
Come indicato dal treno, **non l'ho fatto**: niente ri-assegnazione di premi già dati.

## Guardiano
`npm run pari-4114` (premi veri 3 leghe × 2 stagioni · classifiche fra due non-eroi · schermata vera dei premi in italiano e
inglese, l'inglese letto dal registro del motore della lingua). Rosso `CPM_ROSSO=1 node pari-4114.mjs` → `__CPM_NO_G4114`:
premio all'altro su 6 su 6, un solo primo, nessun «a pari merito» (esce 1). Riga nella MAPPA su src/18 e src/16.
`premio-sorpresa-388` (C) ora accetta il pari dichiarato.

## Esiti
Verdi: pari-4114 (verde + rosso) · career-critical · save-compat (15/15) · test:logic · lingua-build --check · lingua-3410 ·
premio-sorpresa-388 · stagione-1504 · albo-340 · marcatori-1961 · duello-2247 · premi-1533 · gala-2246 · mappa-unica.
Non girati: gate completo e partita-vera (la partita non è toccata), premio-3521 (suoni, vuole dist-web: non toccato).
