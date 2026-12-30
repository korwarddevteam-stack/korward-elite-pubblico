# Giri 3927-3930 · PO-4154-4157 · la cura dei dettagli, primo gruppo di scene

Antonio, 30/12: «cura nei dettagli tutte tutte le scene!».

## Cosa vede il giocatore
- **Colloquio col mental coach** (3927): libreria, finestra sul giardino con le tende, poltrone imbottite, tappeto, lampada, caraffa e bicchieri, taccuino sulle ginocchia. Tre stanze diverse per i tre livelli (stanzino, studio, studio moderno).
- **Sala dei test** (3928, preparatore e nutrizionista): tappeto con pedane, tasti, cordino d'emergenza, borraccia e asciugamano; orologio, manifesti, elastici, manubri, kettlebell, condotta dell'aria, bilancia, laboratorio del terzo livello.
- **Riunione tecnica** (3929): doghe di legno o liste di luce, foto, casse, controsoffitto, veneziane, borracce e borsoni; in albergo stucchi, quadri, tende e lampadario.
- **Salotto dell'investimento** (3930): divano coi cuscini e il plaid, tavolino vissuto, tende, piante, libreria, lampade accese; tre case diverse.

## Le persone (seconda nota)
- Mental coach: dodici secondi che girano. Parla lui (mano sinistra, bocca) e l'eroe annuisce; risponde l'eroe e lui ascolta, poi scrive sul taccuino con la penna in mano.
- Salotto: l'eroe sta seduto sul divano, piegato verso il portatile. Se guadagna: due pugni stretti e due scosse, o un pugno tirato indietro, poi si rilassa. Se perde: mani alla testa, o la mano sul viso e poi scuote il capo.
- Riunione: sei posture diverse. Uno prende appunti, uno sta coi gomiti sulle ginocchia, due si girano e si dicono qualcosa, uno pensa col mento sul pugno, l'eroe si piega in avanti ogni tanto.
- `_pose3927` (pose di chi sta seduto: busto e mani, con `scrive` per la penna), `_miste3927` (pesi), `K3927` (le pose), `PUGNO3927` (dita chiuse): riusabili in ogni scena con `A.salva`. Le mani sono state guardate da vicino da piu' lati.

## Come e' fatto (src/16)
- `_dett3927` = arredi riusabili da ogni scena che ha la lista `F` (pezzi fusi in una maglia sola); una tela dipinta di 16 caselle (`_carta3927`) per quadri, poster, riviste, orologi; ombre a terra in una maglia; `luce` scrive la luce nei punti di muri, soffitto e pavimento.
- Nessuna luce vera in piu': la pelle delle persone non cambia, niente da ritarare. Le tute della riunione restano uguali per tutti.
- `colloquio3927`, `salaTest3928`, `salaRiunione3929`, `salotto3930`. Rosso unico `__CPM_NO_G3927` = le quattro scene di prima.

## Misure sul banco (bracci alternati V-R-R-V due volte, pagina nuova, velo alzato)
| scena | prima | dopo | chiamate | triangoli |
|---|---|---|---|---|
| colloquio 2 | 6,8 s | 6,8 s | 29 -> 31 | 34k -> 61k |
| sala dei test 1 | 7,9 s | 8,8 s | 34 -> 40 | 31k -> 46k |
| salotto 2 | 5,5 s | 5,3 s | 20 -> 23 | 18k -> 35k |

Riunione: 96 -> 99 chiamate, 168k -> 184k triangoli. Fotogrammi al secondo del banco: differenza dentro la variazione fra due prove (8,0 contro 7,1 in media sulle tre scene, col disegno fatto dal processore). Telefono vero non misurato.

## Controllo
`npm run dettagli-3927` (verde 12 scene: carte, ombre, luce, nessun arredo davanti alle teste, limiti di costo, mani che si muovono almeno 8 cm, almeno quattro posture diverse in riunione · rosso 4 scene spoglie). Nella MAPPA alla riga di src/16. Foto: `node foto-dettagli.mjs scena[,scena]` (ogni scena 3D fuori dalla partita, a velo alzato, tre schermi).
Nota: nel laboratorio (prep 3) il tecnico al banco sta dietro la macchina anche col braccio rosso.
Video a tempo fermo: `node film-dettagli.mjs uscita.mp4 '{"tipo":"mental","liv":2}' 10`.
