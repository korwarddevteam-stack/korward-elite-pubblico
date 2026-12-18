# Giro 1060 · PO-1262 — «Vai al prossimo momento» si ferma solo quando serve

Richiesta di Antonio (18/12 07:32): «il vai al prossimo momento si interrompe in continuazione anche per impulsi "stupidi" puoi verificare bene la logica?»

## Tutti i motivi per cui la corsa si ferma oggi (src/18, effetto della corsa `salta163`)
fermato da te · nessun progresso · tasto spento · fuori dalla Primavera / cambio di stato · rinnovo (contratto scaduto, in scadenza, richiamo del presidente, svincolo) · hai cambiato schermata · apertura di stagione · mercato (offerta, trattativa, primo incontro col procuratore; saga di mercato e controllo del procuratore sulla home; impulsi col procuratore o con «offerta/cessione/trasferimento/mercato» nel testo) · chiamata (Nazionale, Coppa delle Nazioni/Euro/Mondiale, prima squadra) · intervista non settimanale · momento importante (traguardo, presentazione, ritiro; impulsi del primo anno da pro e della stagione d'addio; qualunque altra finestra col velo) · infortunio · scelta da fare (impulsi «di storia»: procuratore, mister, offerte, interviste) · partita chiave (posta165) · fine stagione · errore.

## Misura (sonda `misura-1060.mjs`, solo tasto, da professionista)
Prima della correzione, 4 stagioni: 72 fermate. Superflue misurate:
- 5 impulsi del primo anno da pro in 13 settimane (armadietto, battesimo, regola del veterano, maglia allo store, penna della firma): colore, nessuna scelta vera.
- `wi_compagno_prestito` (compagno che chiede un prestito personale) fermava come «offerta» solo per la parola «prestito» nell'id: 2 volte su 2 stagioni.
- `wi_intervista_sorpresa` fermava come scelta, mentre le interviste settimanali passano da sole dal giro 194.
- saga di mercato / controllo del procuratore: una fermata A SETTIMANA finche' la card resta in home (W20, 21, 22, 23 di fila).
- card informativa del Giocatore del mese (solo «Grande!») fermava come finestra col velo (dal codice; non comparsa nelle 4 stagioni).

Dopo la correzione, stesse partenze: primo anno da pro 25 → 15 fermate (impulsi 5 → 0, mercato 5 → 1); FC Alanya 2 stagioni 28 → 30 (varianza delle partite: le fermate ora sono quasi solo partite chiave).

## Cosa cambia
Interruttore `_g1060` (rosso `__CPM_NO_G1060` = com'era):
- impulsi `primopro` e `addio` (tranne quelli col procuratore), `wi_compagno_prestito`, `wi_intervista_sorpresa`: li sceglie la corsa con l'estrazione seedata di sempre e vanno fra le «Scelte fatte da solo»;
- saga e controllo del procuratore: una fermata per saga/controllo, non una a settimana; la fermata dice quale (`chi`);
- Giocatore del mese: la card si chiude da sola (visto) e va nel riepilogo.

## Cosa NON cambia
Offerte, trattative, rinnovo, chiamate, procuratore, mister, intervista scomoda, infortunio, momenti importanti (traguardi, presentazione, ritiro), partite chiave.

## Pezzo 2 — partite chiave (scelta di Antonio 18/12 08:45, scheda: «Solo quelle decisive»)
Le partite chiave erano l'80% delle fermate (12-15 a stagione). In `posta165` (src/08) non hanno piu' posta la «Sfida a una delle prime tre / alla capolista» (resta lo «Scontro al vertice», entrambe fra le prime tre) e lo «Scontro diretto in classifica». Restano: coppe, Nazionale, derby, ex club, rivale, rientro dall'infortunio, traguardi, contratto in bilico, corsa al titolo e salvezza decisive (giro 185), finale di stagione. La Primavera (`partitaChiave163`) non cambia. Rosso `__CPM_NO_G1060B` = com'era.
Misura (misura-1060, FC Alanya, 2 stagioni): 28-30 → 14 fermate in tutto (partite chiave 25 → 9).
`momento-165` riallineato alla scelta: lo scontro diretto a meta' classifica non ha piu' posta, almeno 3 fermate (erano 8) sulla stagione del club basso; verde, braccio rosso CPM_ROSSO165 ancora bocciato. Con la regola vecchia il controllo riallineato e' rosso (misurato prima della modifica alle attese). `bug-ovunque`, `momento-185`, `verdetto-deciso` verdi.

## Aperto
- Una fermata «finestra finestra-corpo» (finestra col velo senza nome) vista una volta a W20 e non riprodotta: non posso dire quale finestra fosse.

## Controlli
- `salto-1060` (nuovo): verde 6/6, rosso bocciato 4/4.
- `salto-660` verde, `momento-165b` verde 22/22, `salta-163` verde 19/19 in 3 corse su 4 (la prima, con 3 controlli in parallelo, 3 rossi non riprodotti: instabile sotto carico).
- Non girati qui: gate completo, catena carriera (al treno su GitHub Actions).
