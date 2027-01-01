# Giro 4042 · PO-4269 — deviato-dritto-2956 di nuovo giudicabile (solo prova)

Nella partita 895 azione 5 il tiro non viene più deviato: il difensore scelto dal motore è troppo lontano (testimone 628 «lontano», piede a circa 4 u dal punto). Succede uguale con e senza la correzione del 4040.
Partite vere provate: 880-898. Deviazioni trovate: 891 (due azioni) e 896 (due). 891 azione 7 ha un braccio rosso che balla (16 gradi, poi 12 su un limite di 14): il primo commit di questo giro (9ad0dc269) la usava ed è stato corretto.
896 azione 5: tiro lento (11 u/s) dritto fino a 0,07 s dal tocco; negli ultimi fotogrammi si accorda al piede di 6 cm e la prova legge 18 gradi nel verde. Non è un difetto visibile.
Scelta: deviazione provocata, scena 0 dal punto 76,32, tiro fallito, `__CPM_DEV642_LARGO=9`. Quattro misure per braccio: verde 6-7 gradi, rosso 16-20. Limiti invariati.

Misura corretta: la curva non si legge più sull'ultimo passo quando è parziale (il pallone si ferma sul piede a metà fotogramma, 0,28 u contro 0,82): lì 5 cm valgono 11-15 gradi e il verde di 893 azione 2 passava il limite una volta su sette. Senza quel passo: verde 6-9 gradi, rosso 16-43. Limite di 14 gradi e limite di velocità invariati.
