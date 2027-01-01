# Giro 4042 · PO-4269 — deviato-dritto-2956 di nuovo giudicabile (solo prova)

Nella partita 895 azione 5 il tiro non viene più deviato: il difensore scelto dal motore è troppo lontano (testimone 628 «lontano», piede a circa 4 u dal punto). Succede uguale con e senza la correzione del 4040.
Partite vere provate: 880-898. Deviazioni trovate: 891 (due azioni) e 896 (due). 891 azione 7 ha un braccio rosso che balla (16 gradi, poi 12 su un limite di 14): il primo commit di questo giro (9ad0dc269) la usava ed è stato corretto.
896 azione 5: tiro lento (11 u/s) dritto fino a 0,07 s dal tocco; negli ultimi fotogrammi si accorda al piede di 6 cm e la prova legge 18 gradi nel verde. Non è un difetto visibile.
Scelta: deviazione provocata, scena 0 dal punto 76,32, tiro fallito, `__CPM_DEV642_LARGO=9`. Quattro misure per braccio: verde 6-7 gradi, rosso 16-20. Limiti invariati.

Misura corretta: la curva non si legge più sull'ultimo passo quando è parziale (il pallone si ferma sul piede a metà fotogramma, 0,28 u contro 0,82): lì 5 cm valgono 11-15 gradi e il verde di 893 azione 2 passava il limite una volta su sette. Senza quel passo: verde 6-9 gradi, rosso 16-43. Limite di 14 gradi e limite di velocità invariati.

## Altre due prove rosse su GitHub (corsa 53053028740), solo il braccio del difetto

- **parata-figurine-2155**: dal giro 3227 un corpo montato senza figurina la riceve appena arriva l'elenco, quindi il braccio rosso si guariva. Ora il rosso spegne anche il 3227 e l'elenco parte quando i 18 corpi ci sono (o dopo 30 s se la scena lo aspetta). Verde 66 su 66, rosso 0 su 18, anche con attesa di 45 s.
- **parata-cross-2658**: il braccio rosso aspettava in partita vera una parata su cross con la camera del compagno, che su GitHub può non capitare. Ora due cross provocati (scena 46 da 92,20 e 84,85): portiere al centro del primo piano nel verde, di lato nel rosso (0,34-0,50 del mezzo quadro). La partita vera resta per il verde.
