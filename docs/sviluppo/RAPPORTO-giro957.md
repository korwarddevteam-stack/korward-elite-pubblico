# Rapporto — giro 957 (numero da confermare col treno): ali sulla tuta (PO-1163) e puntini sul numero nello spot (PO-1164)

**Voci:** PO-1163 «Ali sulla tuta del mister (difetto residuo)», PO-1164 «Puntini chiari sul numero della maglia nello spot» (residui
dichiarati dal giro del vestito dell'eroe, 7.999.317). **Base:** main 4e19b0a · **ramo:** `claude/project-thread-9ficcn` · Modello: Opus.
Misure sul banco (Chromium headless, grafica software, corpi accesi), non sul telefono. GAME_VERSION non toccata (la mette il treno).

## Cause misurate
- **Ali (PO-1163).** Il pantalone largo del giro 581 (`_pantaloni581`, pensato per l'abito) porta la cima della coscia a 0,10 del file
  anche nella tuta: due «ali» sui fianchi sotto la giacca. Raggio massimo della gamba vestita fra 0,78 e 0,88: **0,1231** (testimone
  nuovo `stato.ali` della scena a bordo campo). Era gia' stato tolto all'eroe negli impegni (giro 863), non al mister.
- **Puntini (PO-1164).** Nel palleggio dello spot la cima della coscia (pelle, fino a 0,88) passava fra i triangoli dei calzoncini.
  Prova: tingendo le gambe di magenta i puntini diventano magenta. Uno shader che scarta la pelle non basta: la pelle della figurina
  (`_pelle225`) rifa' i materiali dopo e lo perde (misurato: chiave del programma `pelle225L`).

## Cosa cambia
- `_pantaloni581(geom, tuta)` (src/12): nella tuta un profilo suo, `_PANT957` — pantalone dritto come il 581 fino al ginocchio, poi la
  coscia resta quella del corpo (sopra 0,62 nessun allargamento). Niente calzamaglia, niente ali. Dopo il vestito, ogni corpo in tuta
  passa da `calzoncini863(...,true)`: la fascia della vita si stringe sulla gamba. Vale per mister, vice, ritiro, eroe in tuta.
  Rosso `__CPM_NO_G957`. Raggio della gamba fra 0,78 e 0,88: 0,1231 → **0,1099**.
- `calzoncini863` (src/16): la cache parte dalla geometria del pacchetto (un corpo gia' passato non viene stretto due volte) e, se la
  gamba e' gia' quella della tuta (`tuta957`), non la rimette.
- `_pelle957` (src/16): sull'eroe in divisa degli impegni, su una COPIA della geometria, la gamba sopra 0,74 rientra fino al 22% verso
  il centro della sua sezione: sta sotto i calzoncini (orlo 0,57-0,62) e non li buca. Applicata dopo la pelle della figurina.
  Rosso `__CPM_NO_G957P`.

## Cosa NON cambia
- Calciatori in partita, la giacca (padre, serata di beneficenza), i colori della tuta, il cavallo e la fascia del giro 876.

## Controlli
- `npm run tuta-876` — quarto braccio nuovo: VERDE ali 0,1099 ≤ 0,115 ✅ · ROSSO `__CPM_NO_G957` ali 0,1231 > 0,118 ✅ (+ i tre bracci di prima ✅).
- `npm run impegni-863` — controllo H nuovo (spot: due gambe rientrate): VERDE 5 prove 0 guasti · ROSSO `__CPM_NO_G863` 5/5 · ROSSO
  `CPM_ROSSO=P` (`__CPM_NO_G957P`) solo H cade ✅.
- `mister-tuta` verde · `test:logic` 51/51 · `save-compat` 15/15 · `design-system` OK · `griglia-mobile` uscita 0 · `career-critical` PASS.
- Build `tools/build-src.mjs` + `tools/check-src.mjs` ok. Non girati: gate 14/14, partita-vera (modifica solo grafica di scene fuori partita;
  la gamba della tuta in panchina durante la partita cambia solo per il mister, che il gate non giudica).

## Foto
`/mnt/project-files/giri/giro957/ali-tuta-prima-dopo.jpg` (mister a bordo campo) e `puntini-numero-prima-dopo.jpg` (spot, ingrandita x3).

## Aperto
- Restano puntini grigi di un pixel sul bordo della maglia bianca (bordi della geometria, non pelle): visibili solo ingrandendo.
- Voce nuova: nessuna.
