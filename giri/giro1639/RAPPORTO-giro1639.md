# Giro 1639 — dove va il velo prima del fischio (7.999.678)

**Voce:** coordinatore 24/12 10:21, «riparti dal velo di 10-12 s prima del fischio: modelli, teste, compilazione dei programmi;
accorcialo senza toccare la resa». Solo rapporto: nessun codice di gioco cambiato.

## Misura (banco v2 412x915, percorso vero con __CPM_COMEVERO703, CPU x2, Chromium del banco)
Pezzi della preparazione (`__CPM_W720.log`), in secondi dall'apertura del pre-partita, con 40 s di formazioni (il velo non c'è):

| pezzo | da | a | tempo sul filo |
|---|---|---|---|
| modelli (prima dei corpi) | 0 | 3,4 | — |
| corpi della formazione | 3,4 | 6,7 | 2,5 s (31 pezzi) |
| panchina | 6,9 | 8,3 | 1,1 s |
| compilazione dei programmi | 8,3 | 10,5 | 1,2 s |
| texture | 8,7 | 10,6 | 0,2 s |
| prova del primo fotogramma | 9,3-10,3 | 21-22 | **0,75 s** |

- Velo tolto dopo il tocco: 3 s di formazioni → 10-12 s; 30 s → 0,4 s; 60 s → 0,3 s. Il velo è il resto della preparazione,
  non un lavoro che parte al tocco.
- La prova (92 rappresentanti + 2.453 oggetti agganciati a disegno vuoto) dura ~11 s ma tiene il filo 0,75 s: il resto è
  attesa della barriera della scheda grafica. I rappresentanti costano 200-500 ms ciascuno anche quando non nasce nessun
  programma nuovo (i programmi arrivano a 70 già alla 4ª fetta), mentre le fette da 256 oggetti agganciati costano 35 ms.
  È il costo del primo disegno di ogni combinazione sulla grafica simulata del banco (SwiftShader), che non dice cosa fa il telefono.
- Durante le formazioni nessun disegno a schermo (solo le 48 fette della prova sul bersaglio 4x4): non c'è lavoro doppio da togliere.
- L'ombra della fetta è già limitata alla fetta (`renderObject` di three r128 prova i livelli con la camera principale, che la
  prova mette sul livello 31).

## Conclusione
Sul banco non c'è un pezzo accorciabile a immagine identica: il filo principale lavora ~5,8 s su ~21, il resto è la scheda grafica
simulata. Quanto dura la prova sul telefono non è confermato (niente numeri dal telefono, decisione di Antonio del 23/12).
Idee non provate perché non misurabili qui: compilazione con `KHR_parallel_shader_compile` (lascia lavorare il driver in parallelo
prima di `getUniforms`), meno combinazioni distinte di materiale fra i corpi.

Sonda: `/tmp/sonde/tl1639.mjs` (copia di attesa-vera-1528 con linea del tempo dei pezzi, fette della prova e disegni per fase;
non committata).
