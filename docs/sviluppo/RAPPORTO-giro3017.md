# Giro 3017 · PO-3244 — volti pronti: carriera nuova, prima partita, parata su un telefono lento

Richiesta di Antonio (26/12): «Nelle scene 3D i volti devono essere già caricati!». Terzo pezzo dopo i giri 3013-3016.

## Causa (misurata)
- **Carriera nuova**: nessuno preparava i volti prima del primo provino. All'ingresso 1 testa pronta su 26, 22 facce provvisorie viste.
- **Prima partita della stagione e chi simula**: la Home preparava la partita solo se l'ultima era stata giocata.
- **Parata a processore x4**: prima dei volti si vestivano l'autista (giacca a 1024, circa 4 s di fila) e la folla; il velo si alzava al tetto con 17 corpi su 18 senza la loro testa.

## Correzione
- `creazione3017` / `scaldaProvino3017` / `scaldaOfferte3017` (src/16, chiamate da src/17): le teste del provino si preparano mentre si crea il giocatore, quelle del provino dopo e delle offerte prima di aprirle.
- `_davanti3017`: all'apertura di una partita la fila delle teste mette prima l'eroe, poi l'ordine dell'elenco della partita.
- src/18: la Home prepara anche la prima partita della stagione e, più tardi (8 s), quella dopo una partita simulata.
- Parata: squadra, poi autista (giacca a pezzi, trama a 512: sta dietro al vetro), poi folla. Pronta la squadra, il resto trattiene il velo al massimo altri 3,5 s; se la folla non è pronta restano i pannelli e i corpi entrano a scena aperta. Il tetto del velo parte dal primo disegno che trova i corpi.
- Rosso unico `__CPM_NO_G3017`.

## Misure (banco)
| | prima | dopo |
|---|---|---|
| primo provino, facce provvisorie viste | 22 (fino a 33 px) | 6 (fino a 12 px) |
| teste pronte all'ingresso / alla prima scelta | 1 / 8 | 18 / 24 |
| parata x4, squadra senza la sua testa | 17 su 18 | 0 (tutte e 6 le corse finali) |
| parata x4, attesa | 20,0-22,6 s | 18,3-22,8 s |
| parata a velocità piena, attesa | 12,9 s | 12,1-13,6 s |

Prova del primo provino a x4 (22 s in creazione): 20 facce provvisorie contro 23, guadagno piccolo. Una testa costa diversi secondi: chi resta poco nella creazione ne vede ancora.

## Controlli
Verdi: volti-nuova-3017 (nuovo, verde e rosso), volti-parata-2716, volti-casa-3013, casa-2356, autista-2450, abiti-2975, pullman-gente-2535, parata-gente-2534, parata-705/1074/1163, parata-rosa-2452, parata-figurine-2155, parata-pulita-2757, volti-1029, volti-ritiro-2228, riunione-2789, velo-2668, attesa-2055, primi-passi-3000, guida-corta-3004, mappa-unica, check-src.
- velo-nero-2372 e apertura-1343: rossi con tre prove insieme, verdi da soli.
- pullman-204 sezione M (colore maglie): rosso già noto prima di questo giro.
- Non girati qui (al treno): gate, partita-vera, sentinelle, memoria-275/2483.

Foto: giro3017-prima-dopo.jpg, parata a processore x4 mezzo secondo dopo l'apertura (scattata prima dell'ultimo ritocco, che ha solo anticipato l'autista).
- parata-gente-2534: una volta non giudicato con tre prove insieme, verde da solo.
