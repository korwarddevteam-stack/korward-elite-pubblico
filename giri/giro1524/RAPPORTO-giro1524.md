# Giro 1524 · PO-1751 — fotogrammi al secondo negli highlights: dove va il tempo (solo rapporto)

Richiesta (coordinatore 23/12 09:59): dopo le scene fuori partita, «passa ai fotogrammi al secondo durante gli highlights».

## Misura
Sonda della partita vera (`apriPartita780`, 412x915, corpi accesi, `__CPM_CINE`, `__CPM_PRESENT`, notte), scene forzate gi14 e
gi50 in `hl_choose`, coda dei volti vuota, processore x4, 6 s per scena; JavaScript per fotogramma misurato attorno alle
callback di `requestAnimationFrame`, profilo CPU di 5 s.

| | gi14 | gi50 |
|---|---|---|
| JavaScript per fotogramma, mediana | 47-53 ms | 38-42 ms |
| intervallo fra fotogrammi, mediana | 150-183 ms | 117 ms |

Profilo (5 s a x4): **65% e' disegno nativo** (la scheda grafica simulata del banco, `(program)`), 34% JavaScript. Il
JavaScript del ciclo (1,7 s su 5) si divide cosi':

| voce | ms su 5 s | per fotogramma a x4 |
|---|---|---|
| three.js render: chiamate di disegno (`renderBufferDirect`) | 312 | ~8 |
| three.js: matrici del mondo (`updateMatrixWorld`) | 251 | ~6 |
| three.js: elenco degli oggetti nel quadro | 183 | ~4,5 |
| three.js: oggetti da disegnare e `onBeforeRender` | 149 | ~3,7 |
| mixer delle clip | 154 | ~3,8 |
| postura dei corpi (`_corrPostura23`, gia' ridotta nel giro 1334) | 159 | ~4 |
| passi (`_passi469`) | 97 | ~2,4 |
| ciclo stesso, difesa520 e resto | ~220 | ~5 |
| cottura di una testa arrivata durante la scena (gi14, una sola) | 313 | fuori ciclo |

## Cosa si potrebbe ancora togliere a immagine identica
1. **Matrici dei rami nascosti**: per ogni passata 2.615 nodi su 4.723 stanno sotto un genitore nascosto (1.200 ossa, 1.097 maglie
   dei corpi di riserva). Saltarli vale 0,86 → 0,45 ms a x1, cioe' ~1,6 ms per fotogramma a x4 (3-4%). Rischio: parte della logica
   legge le posizioni dei corpi procedurali nascosti; il giro 1331 ha fatto solo i rami sicuri.
2. **Stadio**: 235 maglie ferme visibili con 74 materiali opachi; unirle per materiale toglierebbe ~100 chiamate di disegno,
   ~1,5 ms per fotogramma a x4 (3-4%), ma i pezzi fuori quadro verrebbero disegnati lo stesso: sul telefono la scheda grafica
   potrebbe pagare di piu' di quanto si risparmia.

## Conclusione
Nessuna voce supera il 10% del fotogramma: i guadagni facili li hanno gia' presi i giri 1331, 1334, 1337 e 1338. Il resto sta nel
disegno (65% sul banco) e nel numero di corpi e chiamate, che sono «disegno e movimenti dei corpi» (da non toccare). Non ho cambiato
codice. Per andare oltre serve la misura dal telefono (riquadro 📊 del giro 1250: fotogrammi e compilazione negli highlights),
perche' sul banco la scheda grafica simulata pesa piu' di tutto il JavaScript.
