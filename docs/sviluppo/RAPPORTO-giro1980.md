# Giro 1980 (PO-2207): bilancio-310, il braccio rosso A torna a cadere

Il braccio «A rosso» (`__CPM_NO_G310A`, lo stampo delle giornate passate) dava la stessa misura del verde: 30 punteggi diversi e una striscia media di 3,92 nei due bracci. Era rosso anche sulla punta di prima, quindi non dipende dal giro 1968.

Causa: la sonda chiama `legaDopoTrasferimento212` senza club di partenza. Così la lega del club nuovo risulta «un'altra». In quel caso le giornate passate le prende dal mondo il ramo dei giri 633/927, che torna prima del ramo del 310, e i due bracci passano per lo stesso codice.

Il gioco va bene: il ramo del 310 serve per i trasferimenti nella stessa lega e lì funziona.

Correzione, solo nella sonda: il giocatore parte da un altro club della stessa lega, così il calcolo passa per il ramo del 310. Misurato:
- verde: 25 punteggi, striscia 3,42, nessun risultato al rovescio;
- rosso: 5 punteggi, striscia 8,42, 48 risultati al rovescio, 11 classifiche incoerenti.

Il bilancio-310 intero ha dato esito atteso su tutti i bracci: «bilancio-310: 13/13 bracci con l'esito atteso». Nessuna soglia cambiata.
