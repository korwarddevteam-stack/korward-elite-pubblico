# Rapporto del giro 1005 · PO-1129 — strumento di prova delle punizioni sul percorso programmato

**Richiesta (dal giro 932):** un modo per portare la punizione dell'eroe sul percorso della scena programmata e così esercitare, in partite
vere, il ramo «già calciato» (src/15, giri 191/932), che nel giro 932 era rimasto «non esercitato». Ramo: `claude/project-thread-b3rz8y`.

## Causa misurata (perché il ramo non si presentava)
- Nel gioco la punizione dell'eroe entra come scena **in più** subito (src/15, inserimento brain-origine) e il motore la **aspetta** (`attendiPiazzato`):
  il ramo «già calciato» non può nascere. Con la sola prova del giro 204 (`__CPM_PROVA_GIACALCIATO204`, niente ponte) la scena trovava ancora
  il piazzato «in attesa» (misura: `attesa: true`, ultimo tiro del motore di tutt'altro tipo) perché la scena si apriva prima che il motore calciasse.

## Cosa cambia (solo strumento, solo `?cpmtest=1`)
- **src/15:** gancio `__CPM_PROVA_PUN1129` (si legge solo con `_CPM_TEST`): (1) la punizione dell'eroe non entra come scena in più e resta il fatto
  corrente; (2) la scena programmata aspetta, al massimo 8 minuti, che il motore abbia calciato (fermo non più in attesa). Testimoni
  `__CPM_PUN1129M` (punizioni deviate) e `__CPM_ST1129` (cosa trova la scena quando chiede lo stato al motore). Rosso `__CPM_NO_G1129` = strumento spento.
- **tests/visual:** `sonda-rigore-139.mjs` accetta `CPM_PROVA1129=1` / `CPM_ROSSO1129=1` e restituisce `pun1129`/`st1129`; guardiano `npm run punizione-1129`
  (3 partite vere, riga src/15 della MAPPA).

## Cosa NON cambia
Il gioco: il gancio non esiste fuori da `?cpmtest=1`. Motore, calcio di punizione, ponte del giro 191, tetti delle scene: invariati. Salvataggio: nessun campo. GAME_VERSION non toccata.

## Esiti (in sessione)
- `punizione-1129` **verde**: 3 partite (q2,q3,q4), 6 punizioni deviate, **3 trovate già calciate e tutte aperte** in scena di sola visione (giro 932), 0 errori in pagina.
  **Rosso** `__CPM_NO_G1129`: 0 deviate, 0 trovate già calciate (strumento spento → non esercitato).
- `mappa-unica` verde · `build-src` + `check-src` ok.
- **Non girati qui:** gate, `partita-vera`, catena completa, `punizione-932`/`punizione-926`: li gira il treno su Actions. Non posso confermare che siano verdi finché non girano.

## Aperto / limiti
- In tutte e 3 le punizioni trovate già calciate il battitore del motore era un **compagno** (`eroe: false`): il ramo è esercitato, ma la variante «l'eroe è il battitore» (`_v.eroe932`) resta coperta solo dal banco (A) del giro 932. Non posso confermare perché il motore scelga il compagno qui (il premio `piaz` è dato dalla sonda).
- Le partite non sono identiche fra due esecuzioni (minuti diversi per la stessa partita): il guardiano giudica sui conteggi (≥1 deviata, ≥1 già calciata), non su minuti fissi.
- In 2 delle 3 partite le punizioni deviate non sono arrivate al ramo (fermo già vuoto senza calcio dell'eroe): dichiarato, non giudicato.
