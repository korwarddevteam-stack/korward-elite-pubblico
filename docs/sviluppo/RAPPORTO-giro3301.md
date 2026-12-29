# Giro 3301 · PO-3528: nel rigore e nella punizione il tabellone aspetta il pallone

**Sintomo** (filmato del trailer, 28/12): nel rigore il tabellone passa a 1-0 appena si preme il tasto, prima che il pallone entri.

**Causa.** Il gol da fermo dell'eroe non passa dall'ingresso del pallone in rete: punteggio, cronaca, boato e pannello uscivano 1,45 s dopo la scelta. Con le rincorse dei giri 3211 e 3213 il pallone in quel momento e' ancora sul dischetto. Lo stesso valeva per «PARATA!», «PALO!» e «Fuori!» (1,0 e 1,45 s).

**Misura** (passo fisso, pulsante vero, secondi di scena dalla scelta)

| scena | calcio | pallone in rete | punteggio prima | punteggio ora |
|---|---|---|---|---|
| rigore (gi5) | 2,21 | 2,71 | 1,42 | 2,71 |
| punizione (gi13) | 1,68 | 2,34 | 1,42 | 2,34 |

Errori: pannello a 2,67 (parata) e 2,71 (fuori) nel rigore, 2,31 nella punizione parata, cioe' all'arrivo del pallone.

**Correzione** (src/15, rosso `__CPM_NO_G3301`): il gol esce con `onGoalInNet`, insieme alla festa; il ripiego aspetta finche' il 3D mostra il tiro. L'errore usa `onOutcomeShown`, come il tiro su azione. «Continua» toccato prima segna subito il gol. Niente velo bianco ne' stacco nero nell'istante del gol. Il punteggio logico (`scoreRef`) resta immediato: probabilita', risultato e supplementari non cambiano.

**Guardiano**: `npm run tabellone-piazzato-3301` (verde 5 scene, rosso 2).

## Altri controlli
| controllo | che cosa era | che cosa ho fatto |
|---|---|---|
| rigori-296 | gioco: «Pau» uguale alla sigla | nome corto «Béarn Pau» |
| rigorista-257 | prova: in 1 partita su 20 l'eroe e' gia' espulso | la partita non conta |
| ball-jump-census | prova: sotto i 6 fotogrammi al secondo il pallone va al suo posto sotto il velo (giro 2372) | il gioco firma il caso, la prova lo conta a parte |
| corpo-tiro-2314 | prova: scene dove nessun difensore e' piu' in ritardo | aggiunta la scena 1, soglie piu' strette |
| esito-rete-301 | prova: tre scene non mostravano piu' il difetto | scene sostituite |
| tiro-addosso-2031 | prova: il braccio rosso era coperto dal giro 2762 | spento anche quello |
| gol-diversi-1977 | prova: misurava la camera mentre arriva | si misura da 1,35 s |
| rigore-verso-2035 | prova: 60 s reali non bastano a macchina carica | tetto a 150 s, stesse soglie |
| rete-2112 | prova: soglia fissa del rosso sul filo (0,121 contro 0,12) | il verde deve mostrare 1,5 volte i fili del rosso (0,204 contro 0,121) |

Controllo completo sulla versione unita con la 781: PASS, impronta 00001505, 191 scene.
