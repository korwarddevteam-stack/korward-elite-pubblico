# Giro 2198 · PO-2425 — nel gioco fluido il campo 2D non misura più la tela a ogni disegno

**Dove va il tempo nel gioco fluido** (partita vera senza `?cpmtest=1`, corpi spenti come prova-vera-1949, CPU x4, 15 s):
~312 ms di JS al secondo. La riga più cara del campo 2D era la prima: `cv.clientWidth`/`cv.clientHeight` letti a ogni disegno
(30 al secondo) mentre React cambia il DOM della partita, quindi un layout sincrono in più a ogni disegno: 22,6 ms al secondo.
Nello stesso giro di disegno il testimone `__CPM_CAMPO19` (due getBoundingClientRect e una ricerca nel DOM) girava anche nel gioco vero.

**Correzione (src/15, `Campo2D`).** Le due misure si leggono nel ResizeObserver della tela (a layout già fatto) e restano in `_wh2198`;
quando cambiano il campo si ridisegna subito, nello stesso fotogramma. Prima del primo avviso, o senza ResizeObserver, si legge come
prima. Il testimone si scrive solo sul banco (`_CPM_TEST`) o con `__CPM_REC`. Rosso `__CPM_NO_G2198` = tutto come prima.

**Misure** (stessa pagina, finestre alternate da 2 s, solo gioco fluido, CPU x4, tre corse): costo di un disegno del campo 3,72 contro
4,12 · 4,68 contro 5,29 ms (−10/−12 %); letture della tela per disegno 0 contro 4. Il JS totale della pagina e il tempo di layout
ballano più del guadagno: è un guadagno piccolo (~1 % del filo a CPU x4), dichiarato come tale.

**Guardiano** `npm run campo2d-2198` (verde e rosso nella stessa corsa): A letture per disegno < 0,05 e testimone assente col verde,
≥ 0,9 e testimone presente col rosso; B tre cambi di finestra, due fotogrammi dopo la tela ha le misure nuove. Verdi anche
`campo-striscia` e `rimbalzo-189` (leggono `__CPM_CAMPO19` sul banco).

**Voce nuova (non toccata, da decidere):** nel gioco fluido `LiveMatch` si ridisegna ~16 volte al secondo, con tutto ciò che contiene
(campo 2D, vista 3D, pannello, nomi delle squadre): ogni sotto-passo del motore (22 al minuto, 13 al secondo) chiama
`setMatchPlayers` e `setPPos` in `_specchi898`. Il lavoro di React vale ~90 ms al secondo a CPU x4 (~10 % del filo). Toglierlo vuol
dire spostare i ventidue e l'eroe da stato React a riferimenti letti dai disegni: è un cambio di struttura, non un ritocco.
Nota: sul banco il filo principale spende ~390 ms al secondo in «Commit» (tela 2D copiata dal compositore software); sul telefono la
tela è sulla scheda grafica e il banco non dice quanto costa.
