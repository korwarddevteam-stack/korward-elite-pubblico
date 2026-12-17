# Giro 1049 · PO-1251 — l'infermiera (medico della visita) «luccica in alcuni punti»

Richiesta di Antonio, 17/12 06:57, con foto (scena Infermeria › Visite mediche): «L'infermiera migliorarla. Luccica in alcuni punti».

## Cosa ho misurato

Riprodotto su main (7.999.427) con la visita vera (trasferimento), corpi accesi, telefono 390x844 a densità 3
(sonda `tests/visual/misura-1049.mjs`).

- **Non sono riflessi.** I materiali del medico sono tutti opachi (MeshStandard, roughness 0,82-1, metalness 0, nessuna
  mappa d'ambiente). Le «parti che luccicano» sono quattro difetti del vestito in tuta (`_vesti573`, `_trama573`,
  `_pantaloni581` in src/12), quindi valgono per chiunque va in tuta (medico, fisioterapista, mister, vice, ritiro).
- **1 · Ginocchio a chiazze scure «a lettere».** Allargando la gamba a pantalone dritto (giro 581/957) i triangoli dell'incavo
  del ginocchio si ribaltano. Il materiale delle gambe è a due facce: si vedevano dal rovescio, scuri. Misura (foto a tinte
  piene col rovescio in giallo): 2,32% dei pixel delle gambe visti dal rovescio prima, 0,00% dopo.
- **2 · Pezzi del ginocchio color scarpa.** La scarpa era «le ultime righe della trama» (sotto 0,80-0,87), ma lì la trama tiene
  anche pezzetti dell'incavo del ginocchio (provato marcandoli in verde: finivano dietro il ginocchio).
- **3 · Macchia arancio sotto la manica.** Le zone fisse della mano (riquadro in basso a destra e striscia in fondo alla trama)
  lasciavano pelle su un pezzetto del braccio. Misura: 10-14 px arancio nella parte alta del braccio prima, 0 dopo.
- **4 · Fascia dei calzoncini sulla coscia.** Dal giro 876 la fascia scende a 0,78 e si dava il cambio coi pantaloni sulla
  coscia (pieghe illuminate diversamente). Ora è disegnata un poco dietro: 0,3-0,5% → 0,2% (detto, non giudicato: è piccolo).

## Cosa cambia (src/12, tutto sotto il rosso `__CPM_NO_G1049`)

- Gambe della tuta/abito: materiale solo dal dritto quando la gamba è allargata; normali piegate verso il fuori quanto il vertice
  è stato spostato (le copie sulle cuciture prendono la stessa normale, la trama non si apre).
- Scarpa = triangoli guidati dalle ossa del piede (come le mani nude del 12/12); senza ossa resta la regola delle righe.
- Braccia: con le mani prese dalle ossa, le zone fisse non si usano più.
- Fascia dei calzoncini in tuta: `polygonOffset` (disegnata dietro i pantaloni).

## Cosa NON cambia

- Viso del medico: non toccato (giri 1046 pelle e 1047 guance lavorano sugli stessi file dei volti).
- I puntini scuri sulle cuciture della maglia chiara e i due anelli sotto il ginocchio (trama del calzettone): visibili solo
  ingranditi, non toccati.
- Calciatori in maglia e calzoncini: nessun cambio (le correzioni stanno solo nel vestito `_vesti573`).
- GAME_VERSION, docs/governo: non toccati.

## Controlli

- **Nuovo guardiano `npm run infermiera-1049`** (in mappa, riga src/12): verde (rovescio 0,00%, arancio 0, rimedi presenti) e
  rosso con `__CPM_NO_G1049` che cade (rovescio 2,32% > 0,2%; pelle sul braccio 10 px > 3).
- `infermeria-1018` verde (anche i suoi tre rossi cadono) · `pelle-1043` verde · `tuta-876` verde · `mister-tuta` verde ·
  `abito-573` verde · `abito-581` verde · `guanti-1022` verde.
- `memoria-938`: **non girato fino in fondo qui** (supera i 10 minuti di una chiamata della sessione); va al treno su Actions.
  Peso atteso: due trame 512² in più per corpo in tuta (gamba sinistra e destra non condividono più la trama), non posso
  confermarlo senza la misura.
- Mani e dita: integre nella foto (mano intera color pelle, nessun guanto) e `guanti-1022` verde.

## Foto

`docs/sviluppo/giro1049/medico-prima-dopo.jpg` (ingrandimento sullo schermo, densità 3) e `scena-412-prima-dopo.jpg`.
