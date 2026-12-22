# Giro 1226 · PO-1453 — tunnel-304 «non giudicato»: era la sonda

> Numero assegnato dal treno il 22/12: **giro 1227 · PO-1454** (il 1226/PO-1453 era già dell'avviso toast, 7.999.539). Nomi di file, script e rosso `CPM_NO_M1226` restano col numero provvisorio.

**Rosso del treno grande del 22/12:** `tunnel-304`, «non giudicato: 3 uscite intere su 8 (minimo 4)».

## Misura
- Sulla 7.999.535 il rosso si ripete. Le uscite 0-2 sono buone; dalla 3 alla 7 partono tutte da [27,69 -11,95] con velocità 0, sempre in `hl_move`.
- Lo stato in quel momento: scena «📐 Punizione a 26 metri: CARR sistema la barriera!» (intent `freekick`), unico tasto «Scegli».
- La punizione la batte il compagno: l'eroe è messo al suo posto dalla scena a ogni fotogramma, quindi l'uscita forzata non lo sposta.
- La sonda non preme mai «Scegli», quindi la partita resta ferma in quella punizione e le cinque uscite seguenti cadono tutte lì.
- Bisezione sulla linea di main fra 7.999.452 (verde) e 7.999.535: il primo commit rosso è c9bae9a2, l'unione di PO-416 (2c6aa637, «gerarchia dei tiratori: primo e secondo rigorista e punizioni»). Da lì le punizioni non le batte più sempre l'eroe.
- Nel gioco una sostituzione non cade mai dentro un piazzato: l'uscita vera parte in gioco fluido. **Non è un difetto del gioco.**

## Correzione (solo `tests/visual/misura-304.mjs`)
Prima di ogni uscita, se l'highlight è un piazzato (`freekick`/`penalty`/`corner`), la sonda:
1. preme «Scegli»;
2. risolve la scelta con `__CPM_RESOLVE(0)`, chiamata fuori dalla valutazione: dentro, l'attesa restava appesa fino alla chiusura del browser e rompeva l'uscita del processo;
3. aspetta l'highlight successivo, al massimo 4 volte.

Il riepilogo conta «piazzati saltati». Rosso `CPM_NO_M1226=1` = com'era.

## Misure (banco, 7.999.535 + 1223/1224)
| braccio | uscite giudicate | eroe dentro un oggetto | esito |
|---|---|---|---|
| verde | 6 su 8 (2 piazzati saltati) | 0 | VERDE, rc 0 |
| rosso del 304 (`__CPM_NO_G304`) | 6 | 5 | ROSSO VISTO |
| rosso del 1226 (`CPM_NO_M1226`) | 3 | 0 | non giudicato, rc 1 |

## Guardiano
`npm run tunnel-1226` (braccio rosso della correzione: deve dire «non giudicato»). Sta nella riga della MAPPA accanto a `tunnel-304`; `mappa-unica` è verde. `tunnel-304` resta com'è, verde e rosso.
