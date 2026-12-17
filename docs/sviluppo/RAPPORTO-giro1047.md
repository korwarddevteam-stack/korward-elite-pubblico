# Giro 1047 · PO-1249 · chiazza grigia sulle guance al tramonto

Ramo `claude/project-thread-rpsyy6`. Tocca solo il materiale e la geometria delle **teste cotte** (src/16), solo nel **ritiro al tramonto**.

## Difetto, misurato
- `guance-627` sulla versione attuale: verde **rosso al primo colpo** (un volto all'8,19 %, soglia 5).
- `sonda-1047.mjs` (sulla stessa pagina, 6 volti per passata): con `_guance627` acceso le guance avevano ancora **2-23 %** di pixel oltre 12 L*
  sotto il ritratto, e lo stesso volto cambiava da una passata all'altra (2,4 → 7,9 %): la testa si muove e il sole basso la prende a angoli
  diversi. Per questo il verde oscillava 0-26 % fra le corse.
- Dove: accanto alle ali del naso sul lato in ombra, all'angolo della bocca, all'angolo interno/esterno dell'occhio, sul bordo del viso.
  Quasi tutto **fuori** dalla zona del giro 627 (|x| 0,03-0,095, y 1,52-1,65).
- Causa (`sonda-1047b.mjs`, posa ferma con le clip bloccate, stessa posa per ogni prova): sole del tramonto spento → 0 %; maglie del corpo
  nascoste → invariato; normali del viso tutte in avanti → 0,05 %. Sono le **normali della testa cotta** sotto il sole basso: il ritratto
  ha gia' l'ombra dipinta, la geometria la conta una seconda volta, e sui triangoli grandi esce col bordo dei poligoni.

## Correzione
- `_volto1047` (src/16): su tutto il davanti del viso (|x| < 0,09 sfumato a 0,115, y 1,50-1,70, davanti) la normale va verso l'avanti
  della testa (K 1, F 1). Prima stesura a meta' raggio/avanti (K 0,9, F 0,5): 0-0,3 % su 12 volti ma una posa di 3/4 restava al 3 %.
- **Solo col sole basso del ritiro.** La normale piegata e' un secondo attributo (`n1047`) della chioma cotta; lo shader della testa la
  usa solo se la scena e' `ritiro-dusk` (`uW1047`). Prima stesura nelle normali della geometria: rossi `pelle-240` (parata, un viso a
  13,3 contro 6,7) e `pelle-1043` (autografi, eroe 11 contro 5,6), verdi senza la modifica. Ora giorno, notte, cerimonie e partita usano
  lo stesso programma di prima e la stessa normale.
- Tinta: col viso in avanti la resa al ritiro al tramonto saliva di +4,7 L* (misura-532: dL mediano 5,3 contro 0,6). `D532['ritiro-dusk']`
  ×0,82 quando la correzione e' accesa → dL mediano **0,2-1,2**, dE mediano **4,6-4,9** (prima 5,6).
- Rosso `window.__CPM_NO_G1047`: niente attributo, niente shader, fattore di prima: identico a main.

## Guardiano `npm run guance-1047`
Ritiro al tramonto, 3 passate da 6 primi piani per braccio (ogni volto a piu' pose), stessa misura di guance-627.
VERDE: almeno 12 primi piani, ognuno ≤ 2 % · ROSSO (`__CPM_NO_G1047`): almeno 2 primi piani sopra 5 %. Riga nella MAPPA (src/16).
Esiti (corse locali dopo la versione finale e intermedie):
- verde finale: max **0,08 %** (18 primi piani); con F 1 prima del ritocco della tinta: max 0,63 · 0,79.
- rosso: 6,7 / 24,1 / 9,9 % · 5,2 / 9,7 / 10,5 % (sempre almeno 2 sopra 5).
- Foto con la stessa posa (`foto-1047.mjs`, clip ferme, peso e fattore commutati sulla stessa pagina): prima 1,9 · 15,4 · 4,2 · 6,5 · 7,8 · 2,1 %,
  dopo 0 · 0 · 0 · 0,05 · 0 · 0,06 %.

## Altri controlli (in sessione)
- `guance-627`, `naso-596`, `orbite-604`: verdi. I loro rossi ora spengono anche `__CPM_NO_G1047` (il viso in avanti copre anche quelle
  zone: col solo loro interruttore il rosso non si vedeva piu'). Soglie invariate.
- `teste-chiare-532`, `pelle-240`, `pelle-1043`: verdi.
- `test:logic`, `save-compat`, `design-system`: verdi. `mappa-unica`: verde.
- Non girati qui: `career-critical`, `griglia-mobile`, gate, catena completa (al treno su Actions).

## Cosa NON cambia
Corpi, mani e dita, capelli e riccioli, teste non cotte, trama cotta, D532 delle altre scene, `_guance627`/`_naso596`/`_orbite604`.
Partita al tramonto: invariata (con la piega i visi salivano di +3,3 L*, e li' le chiazze non sono misurate).

## Aperto
- Partita al tramonto: chiazze non misurate; se servisse, stessa via con un fattore `partita.dusk` ritarato.
- Nei primi piani resta una macchia **chiara** sulla guancia al sole (lato illuminato, bordo dei poligoni): il guardiano conta solo i
  pixel scuri, non posso dire quanto pesi.
- Sullo schermo del telefono i visi del ritiro sono di ~15 px: la differenza si vede nei primi piani, a schermo poco.

Foto: `docs/sviluppo/foto-giro1047/primo-piano-prima-dopo.jpg` (stessa posa), `schermo-prima-dopo.jpg` (schermo 412, ritaglio ×3).
