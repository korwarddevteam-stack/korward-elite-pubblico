# Rapporto giro 1039 · PO-1236 — la difesa delle teste non rilegge la tela

Ramo `claude/project-thread-q57dxg`, commit ff9c216 (gioco + guardiano) e 245e20c (laboratorio delle teste).
Gioco: solo `src/16-scene-3d-cerimonie.jsx` (+ HTML ricomposto). Nessun bump di GAME_VERSION, niente docs/governo.

## Causa misurata
Dopo il giro 1035 la prima lettura sincrona di ogni giro di `difesa520` era `getImageData` in `_campione520`
(campione 8x8 di 3 tele a giro + l'atlante ogni 4 giri): paga l'attesa di tutta la coda della scheda.
Sul runner: 3,9-4,9 s ogni 120 s. Il banco (SwiftShader) non la vede.

## Correzione
- La cottura (`_cuoci470g`) lascia sulla tela la riga di mezzo dell'ImageData che ha appena scritto
  (`_rif1039`): zero letture. Le tele venute dal disco e l'atlante la prendono con UNA lettura, la prima volta (`_rigaTela1039`).
- Il confronto asincrono scheda↔tela (giro 1035, `raccogli1035`) usa quella riga: una tela svuotata e ricaricata
  sulla scheda risulta «persa» e segue la strada di sempre (ricarica, poi testa nativa e ricottura).
- `_campione520` si salta su una tela che ha la riga ed e' gia' stata vista piena, quando il confronto asincrono e' attivo.
  Senza WebGL2 (percorso sincrono) non cambia niente.
- Rosso: `__CPM_NO_G1039` (percorso del giro 1035).

## Misure (runner Actions, run 49932371446 e 49943198024)
| | prima (rosso) | dopo |
|---|---|---|
| `_campione520` → getImageData, 120 s | 3.779 ms | 4 ms |
| getImageData totale, 120 s | 8.289 ms | 4.402 ms |
| letture della tela, 10 giri (difesa-1035) | 28 | 2 (saltati 23) |

Il resto di getImageData (4.390 ms) e' la lettura dei ritratti (`im.onload` di `_img470`): voce diversa, vedi sotto.

## Guardiani
- difesa-1035 (ora giudica anche il 1039): verde + rosso atteso, runner e banco.
- volti-difesa-520: PASS [MT] + rossi visti [M] [T] (runner e banco).
- volti-gpu-590: PASS + rosso visto. memoria-938: 321 MB (budget 400).
- teste-1035: 10/10 figurine identiche bit per bit (runner); stesse impronte di prima del giro anche sul banco.
- teste-470: braccio verde 0 prove fallite, bracci rossi rossi; volto-478 NON GIUDICATO per numpy mancante (ambiente, noto).

## Riparazione del laboratorio (245e20c)
Il giro 1029 ha messo in `_fette502` `_veloAttivo1029`/`_g1029w`, definiti fuori dal pezzo TESTE470 che
`teste-470.html` carica: sul laboratorio la lettura del ritratto si fermava in silenzio (impronte e teste-470
appesi fino al tetto di 60 min). Il laboratorio ora definisce i due (velo assente). Codice del velo non toccato.

## Voce nuova
La lettura del ritratto (`getImageData` in `im.onload` di `_img470`) paga ~4,4 s ogni 120 s sul runner.
`willReadFrequently` su `_img470` e' vietato (cambia la scala dei ritratti, giro 1035): serve un'altra strada
(es. decodifica con createImageBitmap + lettura una sola volta per figurina, o ritratti letti prima della partita).
