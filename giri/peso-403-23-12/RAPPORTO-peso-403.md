# peso-403 rosso: 16,03 MiB contro 16 (23/12 sera)

Numero di giro: da assegnare (voce nuova dai controlli, via coordinatore).

## Misura
`peso-403`, braccio B: modelli 3D scaricati da una partita al telefono (412x915, corpi accesi) fino alla prima scena.

| | file | MiB |
|---|---|---|
| prima del giro 1109 (dd8717b6~1) | 29 | 15,61 |
| ramo, prima della correzione | 31 | 16,03 |
| ramo, dopo | 29 | 15,24 |

I due file in più dal 20/12 sono `bimbo-renderhub/bimbo-lod.glb` (0,29 MiB, mascotte dell'ingresso, giro 1109, serve)
e `teste470/testa-lod1.glb` (0,14 MiB, teste a media distanza, chiesta solo se la camera la vuole: c'è in alcuni giri e non in altri).
Entrambi servono in partita: non li ho toccati.

## Causa e correzione
`actor-presenter.glb` (0,65 MiB) lo scaricava solo il riscaldamento del giro 219 (src/12), che prepara il mister della cerimonia,
e il fotogramma di prova lo aspettava fino a 2,5 s. Dal giro 553 il mister della premiazione è il corpo del pacchetto dei giocatori
con la sua figurina (`_misterCg553`): nel modo CGTrader l'attore non si vede. Ora il riscaldamento si salta nel modo CGTrader
(`_salta403p`); se la figurina mancasse, l'attore si scarica al momento come prima del giro 219. Fuori dal modo CGTrader nulla cambia.
Nessun disegno cambia, il tetto resta 16.

## Guardiano
`npm run peso-403` ha un terzo braccio: D (l'attore non è chiesto prima della prima scena) e rosso `CPM_ROSSO403P=1`
(= `__CPM_NO_G403P`, riscaldamento sempre): attore chiesto, 15,90 MiB. Verde 15,24 MiB, prova del rosso A/C verde.

## Altri controlli
- `mister-553` verde: in premiazione il volto del mister di casa (pacchetto, figurina 687).
- `tocco3d-219` verde 9/9, rosso bocciato 6/6.
- `test:logic` verde.
- Non girati: catena completa, validate-situations, partita-vera.
