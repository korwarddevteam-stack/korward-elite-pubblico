# Giro 3502 · PO-3729 — L'intervista della settimana non passa più davanti al pullman del ritiro

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Difetto misurato
Trovato unendo il 3501 col 3561. L'intervista della settimana si prepara 0,3 s dopo «Continua» e occupa il posto di preparazione. Con la stagione da cominciare il tasto in Home è «Avvia Stagione»: l'intervista non può aprirsi, ma la piazza col pullman aspettava lei e partiva dopo 5,9 s invece di 1,3. L'intervista esce a caso, quindi succedeva solo in certe settimane.

## Correzione (src/18)
Finché il ritiro è da fare l'intervista non si prepara. Riprende da sola quando il ritiro è finito o saltato. Rosso `__CPM_NO_G3502`.

## Misure (banco, processore x2, secondo avvio, intervista forzata, tocco dopo 6 s; telefono vero non misurato)
| | con | senza |
|---|---|---|
| la piazza comincia a prepararsi | 1,3-1,4 s | 5,9 s |
| dal tocco al pullman visibile | 1,9-2,1 s | 4,2-4,4 s |

## Provato e scartato
- Presidente, festa: cominciare dopo 0,3 s invece di 3,6. Primo avvio in assoluto: nessun guadagno chiaro (15-17 s contro 6-14, molto variabile), perché la scena aspetta otto volti veri, 1-2 s l'uno. Dal secondo avvio: 0,5 s contro 0,7.
- Sala stampa: già 0,1 s nei due bracci. Infermeria: già fatta dal 3563.

## Controlli
`npm run pronta-3501` ha un controllo in più (D) e un terzo braccio, `CPM_ROSSO=3502`; ora forza l'intervista (`__CPM_SORTE3524`). Verde 3 su 3, rosso 3502 3 su 3, rosso 3501 verde.
`pronta-3561`: al primo giro fermata da un avviso casuale («Il Sorpasso») sopra il tasto della sonda; rifatta, verde.
