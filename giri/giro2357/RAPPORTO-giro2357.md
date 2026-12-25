# Giro 2357 · PO-2584 — i quattro candidati piccoli della formazione: nessuno da cambiare

Richiesta (coordinatore 25/12 08:00): i quattro candidati della formazione, cioè calzettoni (`_socksTex061`), scritte delle maglie
(`_scr1742`), pose a terra (`_alza366x`) ed esultanze (`_esulta577` → `_sterzata570`). Si cambiano solo dove il risultato resta
identico, e si misura il tempo JS, non il velo. **Solo rapporto, nessuna modifica al gioco.** Il guadagno sul telefono non è confermato.

## Misura
Banco, corpi accesi, percorso vero (`__CPM_COMEVERO703`), CPU x2, salvataggio S12, profilo CPU nei primi 50 s dopo «Gioca». Tempo
inclusivo, due pagine:

| funzione | ms (x2) | quando si paga |
|---|---|---|
| calzettoni `_socksTex061` (di cui `_calza1745` 370-400) | 850-910 | a ogni partita (cache per montaggio, 12 trame 512) |
| scritte `_scr1742` (di cui `_scritte1742` 280) | 530-550 | a ogni partita (cache per montaggio) |
| pose a terra `_alza366x` | 540-630 | sul telefono una volta sola: traccia salvata in localStorage (giro 703); sul banco ogni pagina è nuova |
| esultanze `_esulta577` | 330-570 | solo alla prima partita della sessione: clip salvate sulla idle (`_e577`); misurato, alla seconda partita 0 chiamate |

Per confronto, nella stessa finestra: gesti `_mkGesturesG1550` 2,0-2,5 s, kit `_applyHyperKit` 2,1 s.

⚠️ **Trappola di misura:** il primo profilo contava le chiamate (`Profiler.startPreciseCoverage` con `callCount`), e così toglie le
ottimizzazioni del motore JS. I tempi venivano gonfiati di 2-4 volte: calzettoni 2,4 s invece di 0,9, esultanze 1,9 invece di 0,3-0,6.
Le chiamate si contano in una corsa e i tempi si misurano in un'altra.

## Cosa è stato provato (e tolto)
Calzettoni, a pixel identici (impronta FNV dei pixel di tutte le 12 trame, uguale nei due bracci):
- propagazione di `_calza1745` senza creare un elenco di quattro vicini per ogni punto;
- copia dei pixel a parole di 4 byte invece che byte per byte.

Risultato, due pagine per braccio:

| braccio | totale (ms) | di cui `_calza1745` (ms) |
|---|---|---|
| con | 931 · 641 | 491 · 284 |
| senza | 734 · 753 | 330 · 360 |

È rumore: il motore JS fa già da solo quello che facevo a mano. Tolto.

## Perché non c'è altro a risultato identico
L'unica via per non ripagare calzettoni e scritte a ogni partita è tenerli fra una partita e l'altra. Costa questa memoria fissa:

| cosa si tiene | memoria fissa | risparmio a partita (x2) |
|---|---|---|
| pixel dei calzettoni | ~12 MB (12 trame da 1 MB) | ~0,9 s |
| solo la geometria del calzettone (`_calza1745`, 4 MB per voce, 2 voci) | ~8 MB | ~0,4 s |
| scritte della propria squadra | ~4 MB | parte dei 0,5 s |

Va contro «senza memoria in più in modo sensibile». Il giro di memoria 938 tiene la terza partita sotto i 400 MB, e sono le trame che
il giro B (12/12) ha liberato apposta fra una partita e l'altra.

## Proposta (da decidere, non fatta)
Se si vuole il secondo di formazione, la scelta meno cara è tenere fra le partite la sola geometria del calzettone: ~8 MB fissi per
~0,4 s a partita a x2. Non consigliato finché il telefono non dice che la formazione è lenta.
