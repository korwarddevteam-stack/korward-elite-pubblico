# Giro 3548 · PO-3775 — Chi salta la firma trova visite e arrivo già pronti

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Difetto misurato
Robot `censo-3559` su un inizio stagione (processore a un quarto): firma saltata dopo 3 s, visite mediche fredde in 4,15 s, arrivo al club trovato a metà in 4,69 s. Col giro 3544 le visite si montavano solo a firma aperta e l'arrivo a visite aperte: chi guarda le scene non aspetta, chi le salta sì.

## Correzione (src/16, src/18)
Da 6 GB in su: le visite si preparano mentre si legge l'offerta, appena la firma è pronta; l'arrivo si prepara durante la firma, appena lo sono le visite. Offerta rifiutata = visite smontate. Sotto i 6 GB resta il giro 3544. Rosso `window.__CPM_NO_G3548`.

## Misure (`pronta-3548`, processore a metà, scene saltate dopo 4 s)
| | con | senza |
|---|---|---|
| dal salto della firma alle visite | 0,37 s | 2,82 s |
| dal salto delle visite all'arrivo | 0,42 s | 1,69 s |
| memoria massima | 227 MB | 222 MB |
| tele insieme | 3 | 2 |

Verdi: pronta-3548 (verde e rosso), pronta-3544, pronta-3489, fila-3559, mappa-unica.

## Robot
`censo-3559` ora passa l'apertura di stagione (`CPM_COMPLETA=1` sceglie il percorso passo per passo) e non si ferma se la pagina si ricarica.

## Non fatto
Telefono vero non misurato. Gate completo, partita-vera e mappa intera non girati. Chi accetta l'offerta entro pochi secondi trova le visite ancora in preparazione.
