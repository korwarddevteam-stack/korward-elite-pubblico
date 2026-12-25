# Giro 2165 · PO-2392 — prova-vera-1949 coi modelli 3D accesi + censimento attese

## Il difetto (mio, giro 1949)
`INIT` di `lib/banco-g0.mjs` mette `window.__CPM_GLB=false` (serve a misurare la presentazione 2D). La partita «vera» di
`prova-vera-1949` e della sonda del censimento girava quindi SENZA i corpi 3D: niente corpi CGTrader né compilazioni dei
loro programmi, e il velo «Si entra in campo» si toglieva subito (`!glbExp` in src/15), prima che lo stadio fosse compilato.
È stato così che sulla sonda è uscito un falso «blocco di 5 s dopo Ingresso»: era il primo disegno che compilava lo
stadio a velo già tolto, una situazione che col gioco vero (modelli accesi) non capita.

## Correzione (solo guardiano)
- dopo `INIT` uno script toglie `window.__CPM_GLB`; il braccio è «non giudicato» se i modelli risultano spenti;
- coi modelli accesi esce in settimana la finestra «🥅 Resto e calcio / ⏱ Oggi ho già dato tutto»: il percorso la chiude
  (`^⏱`), e chiude un eventuale `×`;
- coi modelli il velo dura 25-45 s sul banco e il secondo highlight spesso non arriva nel tempo: basta 1 highlight
  (sopra 100 fotogrammi 3D, come prima);
- `CPM_PASSI1949=1` stampa i tocchi, `CPM_FOTO1949=<png>` fotografa se la partita non parte, `CPM_T1949` il tempo del percorso.

Esito sulla 694 (main 0aa41b37), CPU x2:
| braccio | esito |
|---|---|
| verde | ✅ 0 eccezioni intercettate in 164 fotogrammi 3D, righe `__CPM_` 1,2% del JS |
| rosso strumento (predefinito) | preso: 72 eccezioni a fotogramma, righe `__CPM_` 33% |
| rosso gioco `CPM_ROSSO1949=1957` | preso: 0,81 eccezioni a fotogramma da `_disegna1525` |

## Censimento delle attese (gioco vero, modelli accesi, CPU x2, 694)
Dalla Home alla Home dopo la partita, tocco per tocco: Continua 0,5 s · Vivi la Settimana 0,2-0,4 s · Gioca → pre-partita
0,2-1 s · Gioca la partita 0,1-0,2 s · Salta ingresso 0,2-1,2 s · dopo il fischio «Salta» 0,3 s.
L'unica attesa lunga è il **velo dopo «Ingresso in campo»** (sonda `tl1946`, percorso vero sotto banco con COMEVERO):
| tempo passato su pre-partita + formazioni | velo tolto dal tocco |
|---|---|
| 0 + 0 s | 44 s |
| 3 + 3 s | 26-33 s |
| 8 + 8 s | 22 s |
Pezzi dopo il tocco (3+3 s): fotogramma di prova 11,5-15 s, panchina 0,9-2,6 s, compilazione 1,7-2,1 s, formazione 0,3-1,7 s.
690+1957 contro 694 a bracci alternati, stessi modelli (22398c2), 4 coppie: 25,7/24,6/33,2/31,7 contro 30,5/31,9/25,9/30,1 s,
nessun peggioramento (due coppie per parte, rumore ±7 s). Il banco di stasera è più lento di quello del pomeriggio (stesso
braccio 1957b: 12,5-15,8 s alle 21, 24,6-33,2 s a mezzanotte): fra sessioni si confrontano solo bracci alternati.
Il fotogramma di prova è attesa della grafica simulata (giro 1639: filo principale 0,75 s): non confermato sul telefono.

Sonde (non committate): /mnt/project-files/misure/giro2165/ (`att2165.mjs` censimento tocco per tocco; `p2165.mjs` con
TL=1 elenco dei programmi compilati e del velo, PROF=1 profilo).
Non girati: gate, catene (nessun codice di gioco toccato).
