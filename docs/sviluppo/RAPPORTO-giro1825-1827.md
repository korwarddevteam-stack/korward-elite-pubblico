# Giri 1825-1827 — testi contro fatti: trasferimento a gennaio, Lega B, Nazionale ai tornei (PO-2052-2054)

Base 7.999.676 + giri 1786-1789. Tre carriere con `misura-racconti-1480` (nuova variabile `TRASF_W`, settimana del trasferimento):
Portogallo/FC Genova (OVR 72, ceduto alla W20 della S2 all'AT Manzanares, 4 stagioni), Brasile/FC Modenese in Lega B (OVR 66, 4 stagioni),
Germania/FC Scaligero (OVR 80, 5 stagioni, convocato in Nazionale).

| Giro | Fatto contro testo | Correzione | Rosso |
|---|---|---|---|
| 1825 | AT Manzanares campione di Liga Ibérica (S4, una giornata d'anticipo): nel diario nessuna riga. La scriveva solo il tasto «Festeggia con la squadra» della card in Home | al cambio di stagione, se la festa non c'è stata (`titleCelebSeason`), `_tit1825` scrive «Campioni di <lega>!» (in seconda divisione «— promossi in …», al posto della riga 1786, che ora non si ripete neanche dopo la festa della promozione) | `__CPM_NO_G1825` |
| 1826 | «Il rivale in casa» Gabriele Rizzo a FC Genova, poi alla W30 «Duello vinto … e Hugo Salvador lo sa» all'AT Manzanares: nome mai presentato, ricalcolato dalla rosa nuova | cambiata maglia nella stagione (`seasonCarry`), il duello non ha verdetto | `__CPM_NO_G1826` |
| 1827 | Germania convocata fuori nelle qualificazioni di Europeo S2 e Mondiale S4-S5: nel diario nessun esito (il Portogallo non convocato invece aveva «qualificata all'Europeo») | `diaQual1827` (src/18): la stessa riga scritta anche da chi chiude il girone con la tua ultima gara e dalla finestra scaduta | `__CPM_NO_G1827` |

Guardiano: `npm run testi-1825` (A stagione chiusa al primo posto con `startNewSeason`; B `storyChapter` con capitoli già visti scartati;
C riga del girone + le due chiamate nel file). Verdi anche: testi-1786, cammino-440, testi-1662, testi-1668, testi-1665, storia-355,
career-invariants, save-compat, test:logic.

Visti e lasciati: «Hai detto no al FC Bracarense» dopo il trasferimento (offerta costruita dalla sonda), «la vigilia della finale» di Coppa
simulata, capocannoniere di Liga Ibérica senza i gol di Lega A della stessa stagione (regola 7.336: cambiare campionato azzera il conto).
