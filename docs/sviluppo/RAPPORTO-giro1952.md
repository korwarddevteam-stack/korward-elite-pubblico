# Giro 1952 · PO-2179 — scatti in gioco fluido: copie dei corpi scritte in testo

Thread «Rendere più fluida la partita». Ramo `claude/project-thread-f035q9`.

## Misura usata
Partita intera vera sul banco (corpi accesi, 412x915, CPU x1, 218 s, 10.203 fotogrammi, 90'). Uno «scatto» = fotogramma sopra 50 ms
e sopra 2,5 volte la mediana della sua fase; causa dal profilo CPU (1 ms) del tratto. Sonde `tests/visual/scatti-1952.mjs` (registra) e
`scatti-1952-leggi.mjs` (classifica). Banco senza scheda grafica: i tempi sono indicativi, il confronto fra bracci della stessa corsa regge.

## Gli 11 scatti della partita e la loro causa
| fase | durata | causa |
|---|---|---|
| hl_result | 550 · 300 ms | disegno/motore del browser, nessun JS del gioco sotto (da capire) |
| hl_intro | 350 · 333 · 250 ms | cottura delle teste sotto il velo (fette volute da 60-120 ms, altro thread) |
| hl_result | 183 ms | compilazione di un programma (getProgramParameter 160 ms) |
| playing | 83 · 67 ms | **copia di un corpo**: clone → toJSON → toDataURL (questo giro) |

Su tutta la partita: toDataURL 2,8 s + toJSON ~2 s di tempo proprio.

## Causa
`SkeletonUtils.clone` (passo misurato `_passoNaturale7`, a ogni clip nuova di un corpo; posa a terra 366; profili) passa da
`Object3D.copy`, che fa `JSON.stringify(userData)` di ogni nodo. Cinque dati erano proprietà normali di userData:
- `_m1693` / `_b1693` (giro 1693): la maglia con lo scheletro e le sue ossa → 330-660 KB di testo a copia, trame comprese;
- `r1875` sulla mano (giro 1875): contiene l'osso della mano stesso → stringify in tondo fino a «Maximum call stack», **la copia
  falliva** e `_passoNaturale7` tornava 0 (il passo misurato cadeva sulla formula di prima);
- `sg564` (mister e vice), `geo581` / `geoV863` (gamba della tuta): 59-251 KB, non sulla strada calda oggi ma stessa trappola.

## Correzione
`_nc1952(u,k,v)` (src/12) li scrive non enumerabili, come il giro 1200 per `b23`: non si copiano; la copia trova i suoi alla prima
chiamata (il dato copiato in testo era comunque inservibile: un oggetto senza scheletro né geometria). Rosso `__CPM_NO_G1952`.

## Numeri (70 s di partita vera, stessa macchina, bracci in parallelo)
| | copie | fallite | tempo nelle copie |
|---|---|---|---|
| rosso (prima) | 777 | 556 | 4.328 ms |
| verde | 222 | 0 | 132 ms |

Effetto collaterale voluto: la cadenza della corsa all'indietro ora usa il passo misurato (`jog-back` 1,60) invece del ripiego
(0,65 nel rosso). `passo-velocita` verde (scarto fra le fasce x1,08, soglia x1,15); `avvio-1200` verde (ferma al massimo 3,3 s, tetto 10 s).

## Guardiano
`npm run copie-1952` (riga della MAPPA di src/12-13): 60 s di partita vera; A nessuna copia fallita · B copie sotto 1,5 s ·
C nessun nodo dei corpi con userData che non si scrive o supera 20 KB. Verde: 222 copie, 0 fallite, 157 ms, 0 nodi pesanti su 11.759.
Rosso (`CPM_ROSSO1952=1`): 980 copie, 759 fallite, 5,7 s, 61 nodi pesanti → bocciato.

## Resta (prossimi giri)
- compilazione in conclusione (effetto a punti dei giri 1700-1706): precompilarla prima del fischio, d'accordo con «Rendere il gioco più rapido»;
- i due blocchi da 300-550 ms in conclusione senza JS del gioco;
- renderOrder in partita (idea del giro 1898 fuori dal campo; attenzione al prato a -0,5 del giro 1744 e alle trasparenze).
