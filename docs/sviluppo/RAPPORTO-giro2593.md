# Giri 2593-2597 (PO-2820-2824): la regia delle sorprese

Richiesta di Antonio, 25/12: «I player non devono stufarsi mai di giocare, deve essere una sorpresa continua».

## Misura prima (`misura-2593.mjs`, 10 stagioni, gare simulate, un seme per club, `CPM_ROSSO=1`)
| | club piccolo | club grande |
|---|---|---|
| scene 3D | 35, di cui 17 in infermeria | 23, di cui 7 in infermeria |
| coppie di scene nella stessa settimana | 5 | 1 |
| scelte con finestra, diverse | 160 su 230 | 157 su 243 |
| settimane senza niente a schermo (su 380) | 85 | 106 |
| settimane con 4 o più finestre | 12 | 9 |

- I testi si ripetono poco: lo stesso al massimo 3 volte in 10 stagioni.
- Difetto trovato: una scelta che alza la popolarità (la visita in ospedale) apriva gli autografi SOPRA la scena della visita, due scene 3D insieme.
- La prima misura era sbagliata (il contratto della prova scadeva alla settima stagione): numeri buttati e rifatti.

## 2593 — il registro (`src/03`, «LA REGIA»)
`p.regia2593`, pigro: un salvataggio vecchio non lo ha e va bene, nessun cambio di SAVE_VERSION. `puo2593` decide, `segna2593` ricorda, `nota2593` per le scene dentro la partita.
Le scene dopo una scelta passano da `apriScena2569`, che chiede alla regia: opzioni nuove `ogni` e `rimanda` (coda salvata, al massimo 6 settimane).
Cambia nel gioco:
- infermeria: gli acciacchi sotto le 4 settimane mostrano la scena una volta ogni 30 settimane; gli infortuni più lunghi sempre;
- autografi: aspettano se c'è stata una scena da meno di 3 settimane, mai a cavallo del galà;
- impegni fuori dal campo: lo stesso una volta a stagione;
- arrivo in pullman o aereo: lo stesso stadio una volta a stagione, mai due in 4 settimane, le finali sempre;
- spogliatoio della Nazionale: una volta ogni 8 settimane, le finali sempre.
Rosso `__CPM_NO_G2593`, guardiano `regia-2593`.

## 2594 — 32 eventi rari (`RARI_2594`)
Una volta sola in carriera, dalla terza stagione, uno ogni 16 settimane al massimo (8 se nasce dalla partita, 24 con «Vai al prossimo momento»). Ognuno esce solo se c'è il fatto nel salvataggio. Quattro riaprono una scena 3D che c'è già. Prendono il posto della scelta della settimana, non aggiungono finestre. Rosso `__CPM_NO_G2594`, guardiano `rari-2594`.

## Misura dopo (24 eventi rari, distanza 8; prima dell'allungamento a 16 e degli ultimi 8 eventi)
Club piccolo: 27 scene (7 in infermeria), stessa settimana 2, scelte diverse 191 su 244, vuote 82, piene 8. Club grande: 25 scene (6), stessa settimana 1, diverse 164 su 230, vuote 124, piene 10.
Le due carriere divergono dopo il primo evento diverso: le differenze piccole (vuote, piene) non dimostrano nulla con un seme solo.

## Controlli
Verdi sul banco: regia-2593, rari-2594 (due bracci), scelte-2569, save-compat, mappa-unica, pullman-1020, spogliatoio-854, impegni-863, infermeria-1018, autografi-883, momenti-2457, memoria-2393. Le sentinelle e la riga di `src/03` e `src/18` le gioca il trenino del giro su GitHub.

## Aperto
- Le gare della misura sono simulate: pullman, aereo e spogliatoio provati solo dai loro guardiani.
- Le settimane vuote restano circa una su quattro: non riempite apposta, per non rallentare il ritmo.
- Non provato sul telefono.
