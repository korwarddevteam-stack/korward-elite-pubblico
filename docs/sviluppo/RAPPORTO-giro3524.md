# Giro 3524 · PO-3751 — L'intervista della settimana è pronta quando si apre

Richiesta: Antonio, 28/12, «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Causa
L'intervista della settimana si decideva a caso nel momento in cui si tocca «Vivi la Settimana», e la zona mista (`ZonaMista2048`) cominciava a montarsi quando era già davanti. Montava i due corpi tutti insieme.

## Che cosa cambia
- Il sorteggio si fa quando la settimana comincia, con le stesse probabilità (15 su 100 da professionista, 4 in Primavera) insieme a chi farà la domanda. Domanda e risposte si scelgono al tocco come prima.
- Se l'intervista esce, la zona mista si monta di nascosto mentre si guarda la Home (macchina del giro 3441, chiave `zona`). I corpi si vestono a pezzi.
- La regia della scena parte da zero quando la si vede. Se la settimana prende un'altra strada (evento di vita, spogliatoio) la stanza si smonta dopo 6 s.

Rosso: `window.__CPM_NO_G3524`.

## Misure (banco, processore ×2, dall'intervista che compare alla scena senza velo)
Prima 4,8 s, dopo 0,3 s. La stanza è pronta in 7 s di Home, che intanto si ferma al massimo 0,7 s. Telefono vero non misurato.

## Che cosa resta come prima
- «Vai al prossimo momento» che si ferma sull'intervista: la settimana passa in mezzo secondo, non c'è tempo di preparare.
- Se nella Home aspetta già un'altra scena (una alla volta), e sui telefoni sotto 4 GB.

## Controllo
`npm run pronta-3524` (S settimana con intervista, N senza, P le probabilità su 6000 estrazioni), `CPM_ROSSO=1` boccia solo «S tempo». In `ci-runner.mjs`, riga di `src/16`. Solo banco: `__CPM_SORTE3524` decide il sorteggio.

## Controlli vicini
Verdi: zona-mista-2048 (verde e rosso), zona-mista-2041, orlo-2049, giubbotto-cucitura-2854, sequenza-483, intervista, intervista-pc-416, career-sim, pronta-3492, design-system, test:logic, mappa-unica.
- testa-scatti-3148: il braccio rosso era diventato cieco nella zona mista perché l'eroe cominciava a muoversi prima del giornalista. Corretto nel gioco (i due partono insieme, a scena montata); la zona mista ora si guarda 15 s invece di 12, soglie uguali. Verde.
- Rossi che non dipendono da questo giro: mani-macchie-2855 (macchie 6,3-7,9 col giro, 6,7-8,6 senza), mano-scatti-3147 (braccio rosso cieco sulla scena del fisioterapista, già nel blocco del treno grande), carriera-2413 punto E (71 chiamate nella sala stampa grande, tetto 70; la zona mista ne fa 51 su 60).
- Non girati: intervista-231 (oltre 700 s), gate, partita-vera, catena.

## Nota sul giro 3523
La stessa preparazione per l'intervista dopo la partita era già nel giro 3506 di un altro lavoro: il 3523 è stato ritirato dal ramo.
