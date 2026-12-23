# Giro 1336 · PO-1563 — la partita simulata costa il 28 % in meno, stessi risultati

Voce: tempo di «Avanza settimana» e dei recuperi in una carriera lunga (coordinatore 22/12, blocco 1330-1339).
La partita simulata (simulaPartitaMotore, src/14) è l'85 % di Avanza settimana (giro 1332) e tutto il recupero dell'apertura (giro 1335).

## Misura (profilo CPU del motore, 60 partite)
- `attivo` (chi è in campo) e `Math.hypot` sono le prime due voci: 0,76 s e 0,65 s su 5,0 s.
- Leggere un interruttore di prova che non c'è da `window` costa **64 ns** (da un oggetto qualunque 1,3 ns).
  Il motore ne legge un centinaio nei giri sui ventidue, a ogni sotto-tick (22 al minuto). Una prova grezza (letture copiate
  all'avvio) dà 5,0 → 3,8 s con lo stesso risultato.

## Correzione (src/14)
1. `_interruttori1336(cfg)`: nella partita simulata (chiamata sincrona, nessuno può cambiare un interruttore a metà) gli
   interruttori si copiano una volta all'inizio, solo quelli accesi. I nomi si ricavano dal testo di `creaMotorePossesso`.
   La partita vissuta legge ancora `window` dal vivo. In node (senza `window`) valgono undefined: i confronti di prima
   (`!=null`, `!==undefined`, `>0`) danno lo stesso esito.
   Con cento chiavi vuote nell'oggetto il guadagno spariva (misurato): si tengono solo le accese.
2. Separazione dei compagni (231 coppie a sotto-tick): chi è in campo si chiede una volta per giocatore, e due compagni lontani
   più di 2,3 su un asse si saltano senza `Math.hypot` (non possono essere sotto 2,2). Stesse coppie spinte, stessi numeri.
`Math.hypot` non è stato sostituito con `Math.sqrt`: può cambiare l'ultima cifra e quindi le partite.
Rosso `__CPM_NO_G1336` = com'era.

## Dopo
- banco, 90 partite (3 coppie): verde 5,85 / 5,61 / 4,65 s · rosso 7,34 / 8,11 / 7,03 s → **−28 %**, risultato identico (stessa impronta).
- profilo del primo accesso al sito col salvataggio S.12 a x4: `muoviTutti` 1,44 → 0,97 s. Il blocco del recupero passa
  da 3,0 a 2,9 s in una sola corsa: nel gioco a x4 l'effetto è piccolo, dentro il rumore di una misura.

## Guardiano
`npm run motore-1336`: 40 partite, blocchi alterni verde/rosso nella stessa pagina, JSON completo (tabellino, pagelle, scelte)
identico e verde ≤ 0,85 del rosso (migliore di 3). Misurato: verde 0,76 · 0,70 · 0,68; braccio `CPM_ROSSO1336=1` 0,88 · 0,92 · 1,19 (rosso).
Righe MAPPA `src/14-` e file.

## Altri controlli
Verdi: gol-347, catene-possesso (node), replay, career-critical, save-compat, test:logic, mappa-unica.
Non girati: validate-situations, partita-vera, e gli altri guardiani della riga src/14 (li gira il treno).

## Aggiunta (dopo il giro 1337): Avanza settimana nel gioco, CPU x4
Salvataggio S.12 sett. 38 → 39, una partita simulata, pagina nuova per ogni corsa (sonda «Avanza settimana» con le attese lunghe):
- verde: partita simulata 446 · 390 · 522 ms (settimana occupata 571 · 492 · 1017 ms);
- rosso `__CPM_NO_G1336`: 478 · 796 ms (settimana occupata 565 · 921 ms).
Nel gioco la partita simulata costa ~20-35 % in meno; la settimana intera ne risente meno (resto del lavoro di settimana).
Il recupero all'apertura (7 partite in un compito) era stato misurato una volta sola: 3,0 → 2,9 s, dentro il rumore.
