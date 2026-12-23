# Giro 1415 · PO-1642 — il primo giocatore della formazione a telefono vuoto

**Voce:** il primo corpo della formazione, alla prima partita di un giocatore nuovo (cache vuote), blocca la pagina 1-1,6 s.

**Misura (sonda pre-partita, banco, CPU x2, percorso vero `__CPM_COMEVERO703`, localStorage vuoto):**
- pezzo «formazione» del primo corpo: 1005-1110 ms (gli altri pezzi 41-166 ms);
- profilo CPU: 682 ms dentro `_alza366`, cioè le misure «a terra» delle clip (giri 366/381/703): 8 misure (5 scivolate col corpo
  intero, 2 pose ferme, 1 a vuoto), e di queste 418 ms nel giro sui vertici di `_suola366(c,true)` (1500 vertici per maglia,
  ~80 istanti per clip) e 87 ms nella suola dei piedi. Il clone del corpo pesa 14 ms, il mixer ~60 ms.

**Correzione (src/12, `_pezzi1415` + ramo `pota` in `_suola366`):** serve solo il vertice più basso. Una volta per geometria i vertici
di una maglia si dividono in pezzi vicini da 48 (centro, raggio, ossa, somma dei pesi minima e massima); a ogni istante si calcola per
ogni pezzo una quota minima garantita (quota dell'osso peggiore sulla sfera del pezzo per la somma dei pesi; un pezzo con pesi negativi
si valuta sempre), si valuta prima il pezzo più basso e poi solo i pezzi che possono stare sotto il minimo trovato. Ogni vertice
valutato fa lo stesso conto di prima nello stesso ordine: il minimo è lo stesso numero. Vale solo per le misure delle clip
(`_alza366x`), non per i testimoni. Disegno e movimenti: niente di cambiato.

**Risultato:** misure a terra 594-742 ms → 396-486 ms (rapporto 0,64 su due coppie di pagine nuove), pezzi valutati ~12%
(17.829 su 141.503). Le 7 tracce riparate hanno le stesse impronte bit per bit (`__CPM_C703.calc`) col rosso e col verde.
Il primo pezzo della formazione scende di ~100-150 ms (1005-1110 → 887-995 ms): il resto del primo corpo è il mixer delle
misure, i gesti derivati (`_sterzata570` & co.), `_applyHyperKit`, `_makeVariant`, già separati in altre voci.

**Guardiano:** `npm run suola-1415` (prima partita a telefono vuoto, CPU x2, 2 pagine verdi e 2 col rosso alternate): verde se le
impronte delle tracce riparate sono uguali, il rapporto dei ms di misura è <= 0,8 e ci sono pezzi saltati. Braccio rosso
`CPM_ROSSO1415=1` (spegne la potatura anche nel verde): rapporto 1,03, rosso. Rosso nel gioco: `__CPM_NO_G1415`.

**Altri controlli:** test:logic verde; scivolate-381 braccio verde tutto in ordine (scivolate a terra, mediane −0,06/−0,09 u),
il braccio rosso è caduto a metà per «browser closed» con due prove in parallelo sul banco (non dipende da qui: la misura del rosso
non passa dal ramo nuovo). mappa-unica verde (riga src/12).

**Resta:** il primo corpo resta sui ~0,9 s a CPU x2 col telefono vuoto; alla seconda partita le tracce si rileggono dal telefono (703).
