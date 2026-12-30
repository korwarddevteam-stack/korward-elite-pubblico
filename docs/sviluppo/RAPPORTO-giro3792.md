# Giro 3792 · PO-4019 · Le maniche lunghe non fermano piu' la Home

**Richiesta** (Antonio, 29/12): «ora spingi sul gioco!». Pezzo: velocita' dei menu fuori dalle scene.

**Difetto misurato.** Gioco del sito (`dist-web`), salvataggio S12, CPU rallentata x4, prima apertura (forme non ancora salvate sul telefono).
Dopo «Continua» la Home era ferma due volte, a ~5 s e a ~9 s, mentre dietro si preparava una scena. Il profilo allineato (marcatori) accusa
`_maniche2014` (tubo di stoffa delle maniche lunghe): 787 ms in un passo solo. Presente anche nella 813, non e' una regressione recente.

**Correzione** (`src/12`, `_manicheG3792`).
1. I quattro punti piu' vicini si cercavano ordinando tutta la manica, tre volte per punto: ora una passata, una volta per punto.
2. I segmenti del taglio si riproiettavano per ogni angolo: ora una volta per taglio.
3. Il conto e' un generatore: cede fra un tratto e l'altro, e `_vesti573g` lo percorre con `yield*`.
Le operazioni sui numeri sono le stesse: geometria identica (impronta di punti, normali, disegno, pesi, triangoli).

**Prima e dopo** (dist-web x4, ordine rosso verde verde rosso, 6 aperture per parte, 20 s osservati):

| | prima | dopo |
|---|---|---|
| fermo della prima manica (compito lungo) | 748-982 ms | non piu' fra i primi |
| fermo della seconda manica | 607-732 ms | non piu' fra i primi |
| passo piu' lungo del conto | 676-883 ms | 114-186 ms |
| conto intero, prima manica | 676-883 ms | 448-645 ms |
| fine della prima manica dopo il tocco | 4,9-5,9 s | 6,2-9,0 s |

Costo dichiarato: dietro la Home la manica finisce 1-3 s piu' tardi, perche' lascia passare il resto.
Il numero «Home visibile» non cambia (0,7-1,05 s in tutti e due i bracci).
Chi ha gia' le forme salvate le ricalcola una volta: la firma del conto e' cambiata.

**Resta.** Un fermo di 0,6-0,9 s fra 12 e 20 s dall'apertura, in tutti e due i bracci: non e' delle maniche, non ancora attribuito.
I tempi sono del banco, non del telefono.

**Guardiano** `npm run maniche-3792` (P passi, T passo piu' lungo <= 1/4 di prima, I forme identiche); rosso `__CPM_NO_G3792` (`CPM_ROSSO=1`).

**Controlli.** Catena `giro` 30 verdi su 30 sulla 816 (il suo guardiano, le maniche 2014/3307/3313/3385/3425, forme-3639, dietro-3736, prep-3740, veste-3791, mani-3789, corpi-3575, staff-2576 e le sentinelle). Dopo l unione con la 817 rifatti solo maniche-3792, dietro-3736 e mappa-unica: verdi.
