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

## Misura dopo (9ff0f852: 32 eventi rari, distanza 16)
| | club piccolo | club grande |
|---|---|---|
| scene 3D | 32, di cui 10 in infermeria | 27 |
| coppie nella stessa settimana | 3 contate, tutte in una sola settimana (8.39) | 0 |
| scelte con finestra, diverse | 167 su 231 | 173 su 242 |
| settimane senza niente a schermo | 107 | 117 |
| settimane con 4 o più finestre | 5 | 10 |
| eventi rari usciti (stagioni 5-11) | 15 | 16 |

- Le settimane vuote non sono calate: sono salite in tutte e due le carriere. Le carriere divergono dopo il primo evento diverso, con un seme solo non si può dire quanto dipenda dalla regia.
- 8.39: un infortunio nell'ultima settimana apriva l'infermeria sotto il galà. Corretto dopo la misura (niente infermeria alla settimana 39), con la prova in `regia-2593`; la misura lunga non è stata rifatta dopo questa correzione.
- Una scena scelta dal giocatore in un evento raro non aspetta le tre settimane: può cadere vicino a un'altra.

## Controlli
Verdi sul banco, sulla versione finale: regia-2593 e rari-2594 (due bracci), scelte-2569, infermeria-1018, save-compat, test:logic, career-critical, eta-352, salta-163, design-system. Su versioni precedenti dello stesso giro: autografi-883 (9ff0f852), mappa-unica, pullman-1020, spogliatoio-854, impegni-863, momenti-2457, memoria-2393.
Il trenino del giro su 0b007963 non ha giudicato niente: «nessun posto libero», 23 non giudicati e 865 rimandati. Va rilanciato.
Da giocatore, 384x758: salvataggio creato con la versione online (faa379af, stagione 4) aperto nella nuova, una partita fino al 67', nessun errore di pagina.

## Aperto
- Le gare della misura sono simulate: pullman, aereo e spogliatoio provati solo dai loro guardiani.
- Le settimane vuote restano circa una su quattro: non riempite apposta, per non rallentare il ritmo.
- Non provato sul telefono.
