> Numero assegnato dal treno: giro 1156, PO-1382 (nel ramo provvisorio 1148, PO-1374: il 1148 è il cognome del vivaio coreano). Solo sonda, nessuna nuova versione.

# Giro 1148 (PO-1374, numeri provvisori: li conferma il treno) · lunge-845 rosso sul runner: strumento

Fonte: giro 1133 sez. D, runner: «contatto riuscito 0,668 u» (soglia 0,6) con 22 fotogrammi a scena (banco: 0,20 con 50-300).
Causa: misura-650.mjs (scene650) dopo aver risolto la scena aspettava al massimo 9 s di orologio e passava alla scena dopo.
Il gioco tiene aperta hl_result finche' la scena ha da mostrare (scena col suo tempo, tetto 30 s di parete): sul runner lento
(2-3 fotogrammi al secondo) i 9 s finivano prima che l'allungo arrivasse al pallone, e il contatto misurato era un fotogramma
di avvicinamento. Il gioco non sbaglia: col banco 12 volte piu' lento e l'attesa vera il piede arriva a 0,20 come a velocita' normale.
Correzione (solo sonda): scene650 prende `attesa` (default 9 s, invariato per interventi-650 e contatto-842); lunge-845 aspetta fino a 45 s
la fine vera di hl_result. CPM_NO_ATTESA1148=1 = com'era.
Misure:
- CPU x12, com'era: 0,80 e 0,88 u (ROSSO, riprodotto il runner). Dopo: 0,204 u, VERDE (verde + rosso).
- velocita' normale: 0,201 u in 3 corse su 3, VERDE (verde + rosso).
- interventi-650 VERDE, contatto-842 VERDE (stessa sonda, attesa 9 s).
- Provato e scartato: dt alterno __CPM_DTALT503 (con passi da 0,1 s il contatto cade fra due fotogrammi: 0,65 a velocita' normale).
