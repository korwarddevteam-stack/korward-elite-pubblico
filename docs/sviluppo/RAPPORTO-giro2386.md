# Giro 2386 · PO-2613 — il rosso di rinnovo-238

**Domanda:** sbaglia il gioco o il controllo? **Tutti e due.**

## Difetto del gioco (corretto)
`rinnovo-238` gioca una stagione col solo «Vai al prossimo momento», contratto all'ultimo anno e rinnovo già rifiutato. In 3 stagioni su 9 lette a fondo
prima della correzione la corsa ha risposto da sola «Firmo» al momento «L'Offerta della Notte» (stipendio da 6.000 a 12.000, contratto da 1 a 3
anni) e il presidente non richiamava più. Il giocatore si trovava un contratto firmato
senza averlo deciso. Stessa classe: «mettimi in lista» di un momento o dell'impulso del procuratore.
Decisioni di riferimento: rinnovi e trasferimenti fermano la corsa (19/12), «Richiamo sì, corsa no» (PO 16/11).

Ora (`src/18`, `_firma2386`, `_libere2386`):
- momento con una firma dentro: la corsa si ferma e la proposta resta aperta;
- se in quella stagione il rinnovo è già stato rifiutato non si ferma e risponde senza firmare;
- le risposte che mettono o tolgono dalla lista dei trasferimenti non sono mai scelte dalla corsa.

Due momenti hanno una firma («L'Offerta della Notte», «Il Contratto Simbolo»), ognuno esce una volta in carriera: le fermate in più sono al massimo due in tutta la carriera.

## Difetto del controllo (corretto)
Dal giro 1457, se la partita di questa settimana è chiave, il tasto è spento apposta («giocala qui sotto»). Il guardiano si arrendeva lì (stagione
ferma alla settimana 27 o 37). Ora vive la settimana, simula la partita dalla Home e riprende. Nessuna soglia toccata: chiede ancora due richiami,
due finestre viste, nessuna fermata «rinnovo», stagione finita, nessun errore; se la partita non si riesce a simulare è rosso.

## Misure
- rinnovo-238 braccio verde: 12 stagioni verdi su 12; giro completo col rosso `__CPM_NO_G238` visto (fermate alla 19 e alla 33).
- firma-2386 (nuovo): quattro casi, quattro nomi ciascuno, verde e rosso `__CPM_NO_G2386`.
- Verdi: salto-660, salto-1060, salto-1100, salto-1101, salta-163, momento-165b, rinnovo-354, vita-2384, panchina-2385, mappa-unica, test:logic.
- Non girati: gate 14/14, partita-vera, mappa intera.
