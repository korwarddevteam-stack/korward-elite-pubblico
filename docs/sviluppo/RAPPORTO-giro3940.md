# Giro 3940 · PO-4167 · Lo scambio di maglia più naturale

Antonio, 30/12/2026: «Lo scambio di maglia deve essere un po' più naturale e fluido. Poi sembra che hanno le mani e il braccio spezzato. Sistema la scena, per favore.»

## Causa misurata (ossa dei due corpi a ogni fotogramma, passo 1/60 s)
| | prima | ora |
|---|---|---|
| piega massima del polso | 117° | 29° |
| rotazione massima della mano sull'avambraccio | 96-179° | 56° |
| scarto di lato del gomito dalla cerniera | 20° | 12° |
| velocità massima della mano / del gomito | 3,8 / 5,0 u/s | 2,2 / 2,0 u/s |
| sfasamento fra i due | 0 s | 0,45 s |

La scena vecchia era fatta di clip diverse incollate (stretta, togli, scambio, indossa, mano sulla spalla) con prese aggiunte sopra: ai cambi il polso e l'avambraccio finivano fuori dai limiti di un braccio vero.

## Cosa cambia (`src/12`, interruttore `__CPM_NO_G3940`)
- Un movimento solo: tabelle di pose per mani, gomiti e palmi (`_piano3940`), curve continue, braccia risolte con la mano che segue l'avambraccio.
- Stretta, mani incrociate all'orlo, maglia che sale sopra la testa, prima uno offre e l'altro prende, poi il contrario; ognuno si infila la maglia ricevuta; stretta finale con la mano sul braccio dell'altro (gesto approvato il 29/12).
- La scena dura 11 s (era 9,4): `src/15`.
- Difetti trovati riguardando il video e corretti: l'avversario spariva per un fotogramma ogni 2,4 s (ricalcolo di chi si disegna); i piedi scivolavano di 1,6 cm col peso del corpo; in Nazionale le maglie non passavano di mano in mano (si leggevano prima che i corpi fossero vestiti).

## Controlli
- Nuovo `npm run scambio-3940` (nella mappa, riga di src/12): braccia, fluidità, sfasamento, piedi, corpi sempre disegnati, maglie, stretta. Rosso `CPM_SOLO=rosso` = scena di prima.
- `scambio-1031`, `scambio-1025`, `abbraccio-3323`, `maglia-868` giudicano la scena per cui sono nati (girano con `__CPM_NO_G3940`): restano a guardia del ritorno indietro.
- Partite vere dalla carriera, in trasferta e con la Nazionale: `vere-3912.mjs`.
- Non girati: gate completo, partita-vera, catena completa (li fa il treno).

## Trappola
Una scena senza gesto montato perde i corpi al ricalcolo di chi si disegna (`_tieni`, ogni 2,4 s): chi aggiunge una scena a due la dichiara lì.

## Seguito del 30/12: «le maglia diventano piccolissime nello scambio, rendila più credibile»
Causa misurata: fra le mani la stoffa si raccoglieva al 16% della sua altezza (`C.apri` 0,16), piatta, e la maglia addosso era tagliata da un piano orizzontale.
Ora: la maglia addosso si arrotola attorno al busto (`_rotola3940`, nello shader, seguendo le mani); sopra la testa la stoffa ha larghezza e spessore veri, con le braccia nelle maniche
(`_tiene3940`, `_appesa3940`, `C.gonfia`), mai sotto il 52% dell'altezza; la canottiera sta sotto la maglia e non sopra. Guardiano: controllo H di scambio-3940 (altezza vera della stoffa, minimo 0,45).
