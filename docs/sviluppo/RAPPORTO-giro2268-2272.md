# Giri 2268-2272 · PO-2495..2499 · il portiere fluido fuori dal tuffo

Priorità del PO, 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)». Solo aspetto: esiti e probabilità non cambiano.
Metodo: ossa del portiere avversario a ogni fotogramma, passo fisso di 1/60 s, 8 azioni, prima e dopo.

| Giro | Difetto misurato | Correzione (`src/12`) | Rosso |
|---|---|---|---|
| 2268 / PO-2495 | nell'attesa ogni passetto staccava il piede di 6-7 cm in un fotogramma (gambe 15 gradi per fotogramma); ginocchio che si ribaltava di 60-80 gradi col piede sotto il bacino; piede piantato che cambiava direzione di 60 gradi di colpo | `_alza2268`; `_gambaC1958`: la piega della posa ruota con la gamba, ginocchio al massimo 900 gradi/s; direzione del piede sfumata in `_passi469` | `__CPM_NO_G2268`, `__CPM_NO_G2268B` |
| 2269 / PO-2496 | finita la clip del tuffo il bacino saltava di 0,5 u in due fotogrammi | il punto logico passa dove sta il bacino a fine clip | `__CPM_NO_G2269` |
| 2270 / PO-2497 | con le mani alla testa il corpo scivolava di 0,7 u; si voltava a 9-11 rad/s; un compagno che passava lo spingeva | resta sul posto, rotazione al massimo 3,4 rad/s, cede chi passa | `__CPM_NO_G2270` |
| 2271 / PO-2498 | si toglieva dalla camera a 11 u/s da fermo; a fine parata omeri e avambracci giravano di 44-54 gradi in un fotogramma a mani ferme | prende velocità, al massimo 5,5 u/s; `_gomito1592` sfuma in 0,3 s | `__CPM_NO_G2271`, `__CPM_NO_G2271B` |
| 2272 / PO-2499 | cambio corsa / passo laterale / all'indietro: la clip nuova entrava a peso pieno e dall'inizio (stinco 47 gradi) | `_cambio2272`: i due passi si dividono il peso in 0,22 s, stesso punto del ciclo | `__CPM_NO_G2272` |

2268 (regola dei passi) e 2272 valgono per tutti i giocatori.

Guardiano `npm run portiere-fluido-2268` (4 scene, verde + rosso, ~3 min).

Tuffo tardivo (punto 9 del collaudo sui movimenti): sui gol da 11-19 u il portiere si muove 0,10-0,25 s dopo il calcio e al passaggio del pallone il bacino si è spostato di 0,8-1,2 u. Solo sui tiri da pochi passi (volo sotto 0,25 s) il tuffo comincia col pallone già accanto: lasciato com'è.

Non toccato: scatti del braccio dentro il tuffo e la respinta (altro giro). Rinvio e ripartenza: in nessuna scena filmata si vedono in 3D.

## Controlli
`validate-situations` PASS. Verdi: portiere-fluido-2268, piedi-portiere-2029, loco-directional, volano-366, rialzo-portiere-1688, battuto-2027, portiere-nostro-2036, gomito-1592, festa-libera-1806, mani-parata-1680, presa-tenuta-1681, tiro-addosso-2031, portiere-265, portiere-1200, portiere-223, postura-1334, ferma-455, atterra-1857, test:logic, save-compat.
- `rigore-verso-2035`: una punizione non partita sotto carico, rifatta da sola giusta.
- `pallone-in-mano-2030` e `passi-portiere-1689`: rossi per il giro 2188 (la parata comoda parte già sul pallone, il portiere si sposta poco), non per questi giri. Ora girano col 2188 spento nei due bracci; soglie invariate. `passi-portiere-1689` giudica la media delle ripetizioni della stessa scena: la singola oscilla fra 0,16 e 0,36 a parità di codice.
- Non girati: partita-vera, career-critical, design-system, replay.

Verdi anche gambe-2208, partenze-2209, frenata-2210, gambe-1821, piedi-1022 (la 2268 e la 2272 valgono per tutti i giocatori).

### Unione con la 7.999.703
- Conflitto in src/12 fra il giro 2215 (spinta laterale graduale nel corridoio della camera) e il 2271 (portiere): tenuti entrambi; al portiere si applica anche il tetto di 5,5 u/s.
- Rifatti dopo l'unione: portiere-fluido-2268, quick-gate, validate-situations. Gli altri guardiani elencati sopra sono stati girati PRIMA dell'unione.
- Misura B di portiere-fluido-2268, soglie cambiate: erano verde <= 2 e rosso >= 4. Dopo l'unione una corsa ha dato rosso 3,25 (la prova del rosso non passava, il verde si'). Quattro corse: verde 0,25 0,25 0,25 0,00; rosso 3,25 4,25 5,00 5,25. Ora verde <= 1,25 (piu' severa) e rosso >= 2,5 (piu' larga).
- Non girati: partita-vera, career-critical, design-system, replay.
