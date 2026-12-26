# Giro 2923 · PO-3150 · memoria-2483 parte B: il robot non si ferma più in Home

## Il rosso

`memoria-2483` parte B (robot, 2 partite vere) usciva rossa con «partite giocate fino alla Home: 1 su 2», ma non per colpa della memoria.

| ramo | corse rosse |
|---|---|
| col giro 2921 | 3 su 5 |
| main 738, senza il giro 2921 | 1 su 2 |

La memoria era a posto in tutte le corse dei due rami: Home a 139-140 MB e 0 scene vive.

Per questo rosso il giro 2921 è stato tolto dalla 743.

## Causa (sonda)

Il robot conta quante volte ha toccato ogni tasto e non ne tocca uno più di 4 volte. Il conto valeva per tutta la corsa. Dopo qualche settimana di carriera i tasti della Home avevano finito il loro conto, per esempio «VIVI LA SETTIMANA».

A quel punto il robot toccava a giro tasti che non portano avanti («Prometto», «×», «Obiettivi…») e dopo 45 passi si fermava sulla stessa schermata.

Misurato con `elementFromPoint`: i tasti non erano coperti. Su quale schermata il robot si fermava dipendeva dal passo, quindi dalla velocità della macchina: per questo la prova a volte passava e a volte no.

## Correzione (solo la sonda)

- Il conto dei tocchi si azzera quando cambia la settimana (`Sett. N` / `G. N/M` nel testo della Home).
- Prima avevo provato ad azzerarlo a ogni schermata: il robot rimbalzava fra due schermate senza mai fermarsi né avanzare, e la corsa non arrivava mai al fischio. L'ho scartato.
- «AVANZA SETTIMANA» è fra i tasti con la priorità di «VIVI LA SETTIMANA».
- Il robot chiude il foglio «Avanti nel tempo» (`foglio2760`, Simula fino a fine stagione), se se lo apre da solo.
- Quando si ferma, il robot stampa cosa c'è sotto ogni tasto.

## Esito

Parte B col giro 2921 e 2922, sopra main 742 con «Il filo» acceso, CPU x1:
- partite giocate fino alla Home: 2 su 2;
- Home 140 MB dopo la prima partita e 175 MB dopo la seconda (tetto 260);
- 0 scene vive;
- verde.

Il gioco non cambia: la prova del rosso resta `CPM_ROSSO=1` (`__CPM_NO_G2482`), invariata.
