# Giro 3562 · PO-3789 — Con un'offerta aperta la firma passa davanti alla scelta della settimana

Richiesta (Antonio, 28/12): «il caricamento è molto lento, a volte diversi secondi.»

## Difetto misurato
Robot `censo-3559` (processore a un quarto): si rientra nel gioco con un'offerta di trasferimento, si accetta quasi subito. Firma fredda in 10,1 s, visite in 5,9 s. Il posto di preparazione era occupato dalla scena della scelta della settimana, che con un'offerta sullo schermo non può aprirsi. Continuava a montarsi anche sotto la firma aperta.

## Correzione (src/16)
- Firma e visite passano davanti alla scelta, che torna in fila e riprende dopo.
- La scelta non si monta più sotto la firma o le visite aperte.
- Con l'offerta sullo schermo la firma si prepara dopo 0,3 s, non dopo 3,6.

Rosso `window.__CPM_NO_G3562`.

## Misure
| | con | senza |
|---|---|---|
| `pronta-3562`, processore a metà, offerta letta 9 s (2 giri) | 1,6 · 1,9 s | 6,0 · 5,7 s |
| stesso, offerta letta 6 s (1 giro) | 2,6 s | 8,1 s |
| robot, processore a un quarto: firma | 3,1 s | 10,1 s |
| robot: visite | 3,8 s | 5,9 s |

Costo: nel robot la scena della scelta, dopo la presentazione al club, si apre in 2,6 s invece di 1,5 (un giro per parte).

## Prove riparate
- `pronta-3489` K: contava come visibili i puntini di una scena pronta e nascosta (`visibility:hidden`) e pretendeva che l'intervista si preparasse solo dopo. Dal 3561 può essere già pronta accanto. Il rosso visto nel giro 3561 e lì attribuito al banco carico veniva da qui. I due bracci rossi cadono ancora.
- `pronta-3437` D: non conta più l'intervista che riparte dopo una scelta.

Verdi: pronta-3562 (verde e rosso), 3489 (tutti i casi, uno per volta), 3548, 3544, 3561, fila-3559, mappa-unica. pronta-3437: nel giro intero rossi ospedale B (blocco di 1,97 s, tetto 1,5) e matrimonio D; rifatti da soli verdi (1,12 s). Trainer, nascita, preparatore e investimento verdi.
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non misurato.
