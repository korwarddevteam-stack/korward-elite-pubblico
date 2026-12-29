# Giro 3551 · PO-3778 — niente scatti appena la scena si apre

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D […] i player si annoiano».

## Cause (profilo dei primi secondi a scena aperta, banco, processore pieno)
1. La passata anti-sfarfallio (`_antiZ1241`, fino a 8 per scena, la prima 0,8 s dopo l'apertura) stava tutta in un fotogramma: 45-57 ms in ritiro, parata e presentazione.
2. I bambini fra i tifosi della parata si montavano tutti insieme subito dopo l'ingresso della folla: 144 ms.

## Correzione (src/16, rosso `__CPM_NO_G3551`)
1. La passata lavora al massimo circa 4 ms a fotogramma e riprende a quello dopo. Le posizioni si fotografano all'inizio: coppie e strati sono gli stessi anche se la scena scorre.
2. I bambini si montano uno alla volta insieme alla folla, prima che entri. Se il loro modello non e' ancora arrivato resta la strada di prima.

## Misure
| | prima | dopo |
|---|---|---|
| ritiro, pezzo piu' lungo della passata | 70,2 ms | 9,5 ms |
| parata, pezzo piu' lungo della passata | 52,3 ms | 16,5 ms |
| ritiro, blocco di codice piu' lungo dopo l'apertura | 112 ms | 35 ms |
| presentazione, idem | 69 ms | 16 ms |
| parata, idem | 180 ms | 51 ms, piu' 84 ms di programma grafico |
Restano nella parata circa 84 ms di preparazione di un programma grafico (scheda simulata del banco). Telefono vero: non misurato.

## Controlli
Nuovo guardiano `npm run scatti-apertura-3551` (riga src/16, ~1 minuto): stesso risultato 7 su 7 in ritiro e parata, pezzo piu' lungo ≤ 0,6 della passata intera, bambini montati con la folla.
Verdi: antiz-2201 (misura la passata intera: ora la chiede con l'interruttore), parata-1163, parata-1193, parata-1755, pronta-3441, apertura-1343, lampeggi-1241, ombre-1895, design-system, test:logic, mappa-unica.
antiz-1344: rosso una volta (firma, «strati diversi»), poi verde 10 volte su 10 col giro acceso e 6 su 6 col giro spento. Causa di quella volta non trovata: i due bracci avevano fatto un numero diverso di passate.
Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, career-critical (al treno).
