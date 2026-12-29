# Giri 3437-3439 (PO-3664, PO-3665, PO-3666): le scene della settimana si aprono già pronte, la partita finita esce dalla memoria

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

**Dipende da** `claude/project-thread-e0tr04` (822761ae, giri 3441-3443), già unito in questo ramo: usa la sua `preparaScena3441`.

## Cosa cambia per chi gioca
Dopo una scelta (trainer, preparatore, investimento, acquisti, quartiere, estate, nascita, scuola, ospedale, spot, fisioterapia) la schermata resta tua mentre la scena si monta dietro;
quando è pronta si apre già completa. Il matrimonio si prepara mentre la scelta è in Home e si apre al tocco.

## Misure (carriera-2483, 384x758, processore 2 volte più lento, banco senza scheda grafica)
Secondi di schermo coperto prima di vedere la scena:

| scena | prima | dopo |
|---|---|---|
| matrimonio, dal tocco | 8,24 | 0,67 |
| trainer | 4,33 | 0,25 |
| preparatore | 5,70 | 0,24 |
| investimento | 2,69 | 0,19 |
| nascita | 2,89 | 0,20 |
| scuola | 4,88 | 0,36 |
| ospedale | 5,24 | 0,24 |
| spot | 2,77 | 0,23 |
| fisioterapia | 5,29 | 0,25 |

La scena arriva 3-7 s dopo la scelta, con la Home libera; fermo più lungo della pagina nel frattempo 0,65-1,19 s (tetto del guardiano 1,5). Immagini uguali nei due bracci.
Il telefono vero non è stato misurato.

## Come funziona
- src/16: `SceltaScena2569`, `ImpegnoScena863`, `InfermeriaScena1018` hanno `dietro`: niente nome della scena, tempo, musica e orologio fermi. `preparaScelta3437`, `prepara3438`, `statoScelta3437(k)`.
- src/18: `apriScena2569` e `apri3438` aspettano la scena pronta (al massimo 25 s, poi si apre comunque). Una scena alla volta. Con una partita in mezzo si smonta: le scelte tornano
  nella coda della regia, impegno e infermeria si rimontano al ritorno. Durante «Vai al prossimo momento» si apre subito, come prima.
- Una scena pronta non si apre sopra una finestra che si sta leggendo: aspetta che si chiuda (prima la copriva).

## Difetti trovati e corretti, validi anche per i giri 3441-3443
- I tre puntini d'attesa di una scena che si prepara dietro si vedevano sopra la Home (`_attesa1029`).
- Una scena pronta dietro la Home era contata come scena a schermo e metteva in pausa «Vai al prossimo momento» (`_scena3dViva`).

## Guardiano
`npm run pronta-3437` (verde + rosso `__CPM_NO_G3437`; `__CPM_NO_G3438` spegne solo impegno e infermeria).
Adattati alla nuova attesa: impegni-863, infermeria-1018, pannelli-1578, regia-2596, temi-2696.
Rossi già sulla 790 pubblicata, non toccati: `rari-2594` e `regia-2596` (scritta «Un momento raro» sopra il testo), `temi-2696` («autografi» e «il rosso resta senza temi»).

## Giro 3439 (PO-3666): dopo ogni partita restavano tre scene 3D in memoria
Difetto già presente nella 790 pubblicata, trovato con `memoria-2483`. La controluce del giro 1705 scrive una funzione sui materiali dei corpi, che restano in cache fra una partita e
l'altra: la funzione nasceva dentro ThreeMatchView e si portava dietro tutta la scena (percorso letto nell'istantanea della memoria: cache dei modelli → materiale → `onBeforeCompile` → scena).
Ora nasce fuori (`_luceF3439`, src/12) e a ogni partita sostituisce quella di prima invece di avvolgerla. Lo shader è lo stesso testo. Lo stesso difetto è stato corretto in parallelo dal giro 3463 (PO-3690, `_vesteLuce3463`): nell'unione resta quella correzione e questa è stata tolta; qui restano le misure e `memoria-2483` nella riga di src/12.

| Home dopo la 1ª partita | 790 | dopo |
|---|---|---|
| scene vive | 3-4 | 0 |
| memoria | 343-417 MB | 153 MB |

Sul ramo prima della correzione: 672 MB e 6 scene dopo due partite. Dopo la correzione, due partite di fila: 141 MB e 179 MB, 0 scene. `memoria-2483` entra anche nella riga di src/12 della MAPPA: prima una modifica a src/12 non la faceva girare.

## Fuori da questo giro
Visite mediche dopo la firma: prepararle durante la firma avrebbe fermato fino a un secondo una scena che si sta guardando.
