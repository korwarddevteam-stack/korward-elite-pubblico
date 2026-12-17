# Rapporto giro 1041 · PO-1243 — lettura dei ritratti: misurata, nessuna modifica al gioco

Ramo `claude/project-thread-q57dxg`: aa3101c (prova) + 15a3878 (prova tolta). Il gioco resta identico a main (8424cd7).

## Ipotesi provata e bocciata
`_img470` fa drawImage + getImageData sulla stessa tela 2D accelerata. Ipotesi: getImageData aspetta la coda della scheda.
Prova: disegno, un fotogramma di attesa, poi lettura (stessi pixel: teste-1035 10/10 identiche bit per bit, banco e runner).
Runner (run 49945393969, 120 s, provino): getImageData dei ritratti 6.188 ms contro 6.904 ms col rosso = rumore;
difesa-1035 sul runner: 27 ritratti, 4.773 ms dopo il fotogramma contro 3.517 ms subito. Il costo e' la LETTURA (~150-230 ms
a ritratto 512x512 sulla scheda simulata del runner), non l'attesa. Prova tolta.

## Quando succede davvero
Sonda sul banco (getImageData >= 512x512 con la fase): le letture dei ritratti cadono tutte in `playing`, in un blocco
all'inizio. Ma le sonde entrano dal PROVINO (openMatch), che va dritto in gioco. In una partita di campionato la
pre-cottura `preparaTeste502` (src/15 r.~3679) le mette in fila sulla scheda del prepartita, sulle formazioni e
sull'ingresso in campo, a gioco fermo; poi la cache su disco (`_disco502`, 120 teste) evita di rileggere le stesse figurine.
Il conto del runner (4,4-6 s/120 s) e' quindi quello del provino, non di una partita qualunque.

## Strade rimaste (non prese)
- Decodifica su CPU (willReadFrequently o ImageDecoder): niente attesa, ma pixel diversi dal percorso attuale sul runner
  (giro 1035): viola la regola «volti identici bit per bit», serve una decisione.
- Pre-cottura anche prima del provino (una volta per carriera): guadagno piccolo.
