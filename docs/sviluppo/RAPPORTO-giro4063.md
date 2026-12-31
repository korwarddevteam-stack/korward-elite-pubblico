# Giro 4063 · PO-4290 · Esultanza: la bachata

**Richiesta (Antonio, 31/12/2026):** «Aggiungi se puoi nuove esultanze, ad esempio l'attaccante che balla bachata […] oppure l'attaccante che si toglie la maglia, oppure l'esultanza alla Ravanelli, oppure il trenino».

**Cosa vede il giocatore.** Dopo un gol importante l'eroe balla la bachata: tre passi e tocco d'anca a destra e a sinistra, un giro su se stesso, chiusura a braccia aperte; due compagni ballano con lui.

**Come è fatto.** `src/12`, blocco `ESU4063-INIZIO…FINE` (`BACHATA4063`, `_ballo4063`, `_bracci4063`): passi scritti come impronte sul prato, gambe e mani arrivano ai punti con due ossa. Voce `bachata` in `CELEBRATIONS` (`src/11`) con `raro:1`: fuori dalla pesca normale. `esultanzaRara4063` (`src/11`) + pesca in `src/15`: solo nei gol importanti, di rado, mai la stessa due volte di fila; spenta sotto `?cpmtest=1` (si accende con `__CPM_ESU4063`).

**Regola per tutte e quattro:** `_mano4063` ferma il palmo dove l'avambraccio non puo' girare oltre (66 gradi per parte).

**Misura.** Guardiano `npm run esultanza-bachata-4063`: braccia fuori dai limiti 0% su 1.398, piede d'appoggio al massimo 1,2 centesimi di unita' di scena fra due fotogrammi (limite 2), durata 7,8 s, 2 compagni. Rosso `__CPM_NO_G4063`: 0 fotogrammi del numero.


**Secondo passaggio (Antonio, 31/12 21:28: «migliora i gesti dell'esultanza, sono poco naturali»).** Mani e piedi arrivavano ai punti giusti ma il corpo stava fermo: aggiunto a tutte e quattro lo strato `T.vivo` (bacino, anche, busto, testa e ginocchia seguono il passo). Il piede d'appoggio mancava l'impronta di 3 centesimi durante il giro perche' le ossa cambiano misura girando (larghezze diverse dalle altezze): `_gamba4063` ora si ripete tre volte.

**Terza versione (Antonio, 31/12 22:15: «Ancora non ci siamo, vanno migliorati gesti e naturalezza»).** Buttate le pose scritte a mano: il corpo viene da persone vere (archivio CMU): corsa `16_35`, frenata `142_09`, ballo di coppia `55_02`, montati da `tools/mocap-4063/bachata.py` in `bachata.glb` (solo nel repo degli asset). In gioco `_passo4063` (src/12); i due compagni suonano la stessa ripresa (`_vieni4063`: una volta a tempo non lasciano piu' il ballo). A mano: braccio sinistro piu' basso (la dama non c'e'), sguardo sui tifosi, piede d'appoggio fermo in frenata. Non c'e' piu' il giro su se stesso.
**Misura.** Guardiano verde: braccia fuori dai limiti 0% su 1.406, piede d'appoggio al massimo 1,7 centesimi fra due fotogrammi (limite 2, invariato), 2 compagni, 8,1 s. Rosso: 0 fotogrammi.
**Cambiata la misura del piede, non il limite:** prima contava anche un piede in volo (adesso l'eroe arriva di corsa); ora si giudica solo punta o tallone a terra in tutti e due i fotogrammi, e se piu' del 10% dei fotogrammi non ha un appoggio il controllo e' rosso (misurato 1,1%).
**Vecchie tabelle** (`BACHATA4063` e i passi scritti) restano come base di `_ballo4063`, non piu' suonate dalla bachata.
**Peso.** Costo del numero misurato sul banco: 0,59 ms per corpo e per fotogramma, sceso a 0,48 senza ricalcolare tutto lo scheletro a ogni osso (stesse misure dei quattro guardiani, cifra per cifra). Non provato su un telefono vero.
