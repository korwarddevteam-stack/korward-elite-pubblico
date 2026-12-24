# Giro 2098 (PO-2325) — convocazioni dalla forza

Scelta di Antonio 24/12 17:50 Roma, scheda «Una riserva debole in un grande club deve giocare meno partite?» → «Sì, convocazioni dalla forza».

## Causa misurata
`calcCoachDecision` (src/08) confronta OVR e prestigio del club, ma il malus si fermava a -12 da 17 punti sotto in giù: una punta da 48,
una da 60 e una da 70 in un club da 95 avevano le stesse percentuali (sonda `misura-convocazioni-2098.mjs`). La tribuna nasceva solo con
fiducia sotto 12. E la Simula senza il prompt aperto (Home, «Vai al prossimo momento», banco) faceva giocare sempre in campionato.
Carriera vera Torino Athletic, punta da 48, fiducia 15: 33 presenze su 34 nella prima stagione.

## Correzione
- Fino a 15 punti sotto la rosa resta tutto com'era (le quattro fasi di difficolta-156 stanno tutte lì). Oltre, 1,2 punti di punteggio
  a punto di distanza, fino a -45.
- Tribuna: almeno 15 punti sotto e punteggio sotto 35, probabilità da 0 a 0,8, estratta da un hash di stagione/settimana/nome (stessa
  gara, stessa scelta nel prompt, nella Simula e nel banco).
- La Simula in campionato senza prompt usa la stessa scelta: in tribuna niente presenza, voce «non convocato» (come il prompt, PO-222).
Rosso `__CPM_NO_G2098`.

## Misure (fiducia 60, riserva, 114 settimane)
| profilo | prima tit/panc/trib | dopo |
|---|---|---|
| 48 in club 95 | 46/54/0 | 2/40/58 |
| 60 in club 95 | 46/54/0 | 4/66/30 |
| 70 in club 95 | 46/54/0 | 25/75/0 |
| 80 in club 95 | 47/53/0 | invariato |
Carriera vera punta da 48 al Torino Athletic: presenze prima stagione 33 → 10; seconda stagione 37 perché la fiducia arriva a 100 (la sonda
sceglie sempre la prima risposta). Punta da 70: 33 presenze e 12 gol, titolare dalla metà della prima stagione.

## Controlli
convocazioni-2098 (nuovo, verde e rosso), convocazione-190 (caso «panchina» riallineato: OVR 55 in club 88 ora va spesso in tribuna, il
caso usa una riserva da 72), neutro-287, squalifica-222, career-critical, test:logic, save-compat verdi. difficolta-156: 19/20, fuori
declino.tit 77,7 (bersaglio 67): rosso già dichiarato in ROSSI-DICHIARATI, e il declino (OVR 82 in club da 78) non tocca la regola nuova.

## Voce nuova
La fiducia del mister sale da 15 a 100 in due stagioni anche con 1 gol: con la fiducia piena la riserva da 48 torna a giocare. Da misurare
con risposte miste prima di proporre qualcosa.
