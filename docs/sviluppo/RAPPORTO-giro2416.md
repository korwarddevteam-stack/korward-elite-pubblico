# Giro 2416 · PO-2643 · gli uffici cambiano col club

Seguito di 2413-2415 (idea nostra, dopo «spingi più che puoi!» di Antonio, 25/12).

## Cosa vede il giocatore
- **Piccolo e Primavera.** Mister: scrivania in laminato, schedario di metallo, lavagna bianca coi pennarelli, una coppa sola. Firma: legno chiaro, linoleum, mobile quasi vuoto, poltrona bassa. Dalla finestra il campetto con la rete, le case e gli alberi.
- **Medio.** Le stanze di prima.
- **Grande.** Noce scuro, pareti grigio ardesia, schermo con l'analisi dell'avversario, striscia luminosa nel colore del club, marmo e moquette, mobile pieno di coppe. Dalla finestra uno stadio a due anelli.
- **Firma:** accanto al mobile del presidente la vetrina coi trofei vinti con quel club (quindi soprattutto nei rinnovi).

Rosso `__CPM_NO_G2413`, lo stesso del blocco. Nessuna luce cambiata: la pelle resta quella tarata. Corpi e gesti non toccati.

## Misure (`ufficio-2416`, 384x318 e 384x461, stesso istante)
| | chiamate | triangoli | un disegno |
|---|---|---|---|
| mister, prima | 69 | 21.064 | 25,3 ms |
| mister, piccolo | 61 | 18.988 | 25,8 ms |
| mister, grande | 69 | 20.932 | 26,9 ms |
| firma, prima | 95 | 32.995 | 77,1 ms |
| firma, piccolo | 73 | 32.079 | 76,9 ms |
| firma, grande | 81 | 32.659 | 71,8 ms |

Il disegno del mister nel grande è a +6%, dentro l'oscillazione del banco (chiamate uguali, triangoli meno).

## Controlli
Verdi: ufficio-2416 (nuovo), carriera-2413, ufficio-862, ufficio-1771, firma-1019, firma-1178, firma-1754, revisione-1775, design-system, mappa-unica.
`revisione-1775` era rosso anche sulla 7.999.708: cercava il nome sull'aereo nel cartello piatto tolto dal giro 2054. Ora legge quello che segue la fusoliera (4,06 m contro finestrini fino a 3,9).
