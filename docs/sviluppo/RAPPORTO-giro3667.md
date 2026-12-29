# Giro 3667 · PO-3894 — L'intervista rimasta in sospeso si prepara dal menu

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Difetto
Chi chiude il gioco davanti alla domanda di un giornalista la ritrova appena tocca «Continua» (giro 201). Prima della domanda non c'è nessuna Home, quindi nessun momento per preparare la scena: la sala partiva da zero.
L'ha trovato il robot `censo-3559`.

## Che cosa cambia
`sospesa3667` (src/17): dal menu iniziale, appena caricato il corpo dei calciatori (giro 3627), si legge la domanda scritta nel salvataggio e si monta di nascosto la sua sala (zona mista o sala stampa), con le stesse chiavi
e la stessa firma della carriera. Lo stesso per la verifica trimestrale e il colloquio col mister rimasti in sospeso (ufficio). Se si esce dal menu verso un'altra carriera, dopo 8 s si butta. Stesse soglie di memoria delle altre preparazioni. Rosso `window.__CPM_NO_G3667`.

## Misure (banco, processore a metà, 384x758, secondo avvio, dalla finestra alla scena)
| | prima | dopo |
|---|---|---|
| zona mista, 12 s nel menu | 6,2 s | 0,3 s |
| sala stampa, 12 s nel menu | 6,8 s | subito |
| ufficio del mister, 12 s nel menu | 6,1 s | 0,3 s |
| zona mista, 3 s nel menu | 6,1 s | 3,4 s |

Controllo `pronta-3667` (verde e rosso). Telefono vero non misurato.

## Intervista e ufficio in sospeso insieme
Capita davvero (salvataggio 2729). La prima stesura preparava solo l'ufficio, ma a schermo va prima l'intervista. Ora si preparano in quell'ordine, e l'ufficio aspetta la fine dell'intervista (al massimo 90 s): 0,4 s e 0,6 s. Con meno di 6 GB se ne tiene pronta una sola, la prima.
