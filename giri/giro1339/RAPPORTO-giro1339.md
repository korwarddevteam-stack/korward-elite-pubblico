# Giro 1339 · PO-1566 — chiusura del blocco 1330-1339 «rendere il gioco più rapido»: misura d'insieme

Solo rapporto, nessun codice. Riepiloga i nove pezzi e misura gli highlight a CPU x4 con TUTTI i rossi del blocco accesi
(`__CPM_NO_G1331`, `__CPM_NO_G1331S`, `__CPM_NO_G1334`, `__CPM_NO_G1337`, `__CPM_NO_G1338`) contro il verde.

## Highlight a CPU x4 (telefono 412 px, corpi accesi, notte; JS per fotogramma, mediana · 90° percentile, ms)
| scena | verde giro 1 | rosso giro 1 | verde giro 2 | rosso giro 2 |
|---|---|---|---|---|
| gi14 | 55 · 90 | 99 · 119 | 75 · 134 | 79 · 95 |
| gi50 | 60 · 83 | 93 · 137 | 71 · 100 | 67 · 82 |
| gi0  | 49 · 79 | 78 · 110 | 63 · 89  | 68 · 91 |
Media delle mediane: verde 62 ms, rosso 81 ms. **Il secondo giro non separa i bracci**: sul banco il fotogramma lo comanda la
scheda grafica simulata (intervallo fra fotogrammi 133-300 ms) e il rumore fra due pagine vale quanto l'effetto. Le misure che
reggono sono quelle dei singoli pezzi, prese nella stessa pagina a bracci alterni (sotto). Il giudice vero resta il telefono
(scheda «📊 Misura» del giro 1250).

## I pezzi (numeri dei rispettivi rapporti)
- 1330 apertura app: TBT 10 s dopo la Home 1295 → 138 ms (teste decodificate fuori dal filo principale).
- 1331 highlight: matrici dei rami nascosti 4,0 → 1,8 ms a fotogramma.
- 1332 Avanza settimana: misura, 85 % è la partita simulata (lavoro vero).
- 1333 scheda Nazionale S.12 a x4: 1149 → 180 ms.
- 1334 postura delle spalle: 3,34 → 1,23 ms a fotogramma, ossa identiche.
- 1335 apertura con giornate da recuperare: 28 → 7 partite simulate (x4: 9,2 + 3,9 + 3,8 s → un blocco di ~3 s), stesso salvataggio.
- 1336 partita simulata: −28 % sul banco, risultati identici; nel gioco a x4 la partita della settimana 478/796 → 390-522 ms.
- 1337 autodifesa delle teste: 3,5 ms → ~0 ogni 1,5 s.
- 1338 giro delle trame: 6,0 → 2,3 ms ogni 250 ms.

## Cosa resta (misurato, non toccato)
- Highlight: il disegno di three.js (262 chiamate a fotogramma, 130 corpi con scheletro) e i mixer delle animazioni (già con
  cadenza per distanza): ridurli cambia l'aspetto, da decidere con foto.
- La cottura delle teste in coda continua durante i primi highlight (`_msg534`): lavoro vero, già a fette.
- Il recupero delle giornate all'apertura è ancora un compito unico di ~3 s a x4 (una volta per salvataggio).
- Primo corpo della formazione a cache fredde 1-1,6 s (dal giro 1252).
