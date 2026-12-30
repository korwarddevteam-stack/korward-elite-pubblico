# Giro 3841 · PO-4068 · L'ingresso in campo parte senza fermo

**Richiesta (coordinatore, dopo «Puoi fare di più sull'ingresso in campo», 29/12):** togliere il fermo appena si scopre l'ingresso, perché rovina le colonne di fuoco.

## Causa misurata
Il primo fotogramma dell'ingresso durava 1,6-1,8 s (banco, percorso vero, save-1541). Di JavaScript c'erano solo ~90 ms: il resto era il primo
disegno dei **bambini per mano ai calciatori** (pelle, capelli, divisa). Nella preparazione sono nascosti, quindi dal giro 2920 venivano rimandati.

## Correzione (src/12)
- La radice di ogni bambino porta `userData.entra3841`. Finita la prova dei materiali, una seconda passata disegna un bambino intero e ogni
  combinazione nuova degli altri, prima di dichiarare la scena pronta (`_vai74`).
- Chi salta l'ingresso non la aspetta: la passata non parte, o si interrompe.
- Regola: chi aggiunge qualcosa che si accende al primo fotogramma dell'ingresso mette `userData.entra3841` sulla sua radice.
- Rosso `__CPM_NO_G3841`.

## Misure
| CPU ×1, 5 coppie alternate | senza | con |
|---|---|---|
| primo fotogramma dell'ingresso | 1,63-1,77 s | 0,48-0,57 s |
| formazioni → ingresso scoperto | 13,0-13,3 s | 13,2-14,8 s |

La scena si scopre in media 0,8 s dopo, ma parte già fluida: il primo fotogramma libero arriva allo stesso momento (~14,5-15 s).
CPU ×4 (una coppia completa e una spaiata): attesa 26,9 e 29,2 s con, 27,9 s senza: nessuna differenza leggibile; il fermo lì non compariva neppure senza
la correzione. Causa di questa differenza non cercata.
Le colonne di fuoco (3807) partono 1,0-1,4 s dopo la scoperta, quindi dopo il fermo, e non aggiungono scatti loro.

## Guardiano
`npm run bimbi-prova-3841` (verde + rosso, ~55 s): conta, non cronometra. Materiali mai disegnati prima al primo fotogramma dell'ingresso: 0 con la
correzione, 4 senza (Eye_1, Body_2, Body_1, Buzz_Cut). Aggiunto alla riga di src/12-13 della MAPPA.
