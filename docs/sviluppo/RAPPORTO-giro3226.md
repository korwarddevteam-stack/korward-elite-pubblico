# Giro 3226 · PO-3453 — Notte dei Premi: niente blocchi mentre si preparano i presentatori

**Misura** (GalaStage3D, processore x4, banco con scheda grafica simulata): figura e abiti dei due presentatori si calcolavano in
compiti unici a scena aperta: lo schermo stava fermo 2051, 1069 e 716 ms (in altre corse fino a 3322), e a ogni apertura.

**Correzione** (src/16, rosso `__CPM_NO_G3226`): gli stessi calcoli sono generatori che cedono ogni poche righe della trama
(`_fette3226`: pezzi da 24 a 160 ms secondo quanto e' durato il resto), un presentatore dopo l'altro; le trame salgono sulla scheda
grafica una alla volta prima di mostrarsi, e i due corpi fanno il primo disegno in due fotogrammi diversi, ancora trasparenti. Due conti resi piu' svelti senza interruttore: la mediana della pelle si conta invece di
ordinare, i colori dello smoking non creano liste inutili.

| | prima | dopo |
|---|---|---|
| fermo piu' lungo dopo l'apertura | 1334-2051 ms | 298-329 ms |
| presentatori in scena dopo l'apertura | 2,6-3,7 s | 6,2-6,9 s |

Il prezzo e' dichiarato: a processore x4 i presentatori entrano in luce piu' tardi, ma nel frattempo la scena si muove e «Salta» risponde.
Trame e forme dei due corpi identiche fra i due bracci e identiche alla base main 771 (impronte confrontate).

**Guardiano** `npm run presentatori-3226` (~45 s): fermo <= 700 ms nel verde; nel rosso >= 1000 e almeno 2,5 volte il verde; stesse impronte. I primi quattro disegni
(montaggio, sotto la schermata d'attesa) non sono giudicati: li' restano compiti da circa 1,0 e 1,6 s, uguali a prima.

## Controlli
Verdi: presentatrice-2896, smoking-2897, capelli-serata-2898, gala-1029, gala-1175, gala-1757, gala-presentatori-516, nozze-2922,
mappa-unica, check-src. viso-3098 riparato: contava come «presentatore» anche l'eroe premiato, che ora puo' essere sul palco prima di
loro; adesso guarda solo i due presentatori (2 su 2 gia' vestiti, rosso 0 su 2).
Non girati: gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
