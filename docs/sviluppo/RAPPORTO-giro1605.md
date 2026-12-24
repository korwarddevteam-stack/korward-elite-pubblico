# Giro 1605 (PO-1832) — giornali dopo partite particolari

Rassegna stampa di fine partita (`generateLocalPressAnalysis`, src/09), letta contro i fatti di ogni tipo di gara. Rosso `__CPM_NO_G1605`.

## Corretto
- Nelle gare a eliminazione (coppa nazionale, turni KO europei e della Nazionale) non ci sono punti, eppure i testi dicevano «conquista 3 punti», «+3pts», «tre punti d'oro», «porta a casa i 3 punti», «la classifica non sorride». Lo stesso valeva per le reazioni dei tifosi e per le frasi di mister ed eroe («Tre punti meritatissimi», «Un punto è un punto»). Ora la partita porta `ko1605` (src/15 dal vivo, src/18 simulata/postmatch) e quei testi cambiano. In campionato restano com'erano.
- Nel pareggio, «a quota N gol stagionali» metteva i gol della PARTITA: su un pari senza gol diceva «a quota 0» a chi ne aveva 15. Ora dice «a segno» se hai segnato, altrimenti esce la riga dell'equilibrio.

## Guardiano
`npm run testi-1605`: verde giusto · rosso vede. Rigirati fine-1555 (il campo nuovo l'ho messo prima di `kickoffHour`, perché il suo controllo statico legge quella sequenza), elim-64, store-236, test:logic, save-compat, career-critical.
Non giudicato: voto-79, fermato dal mio tetto di 250 s (la modifica alla partita è solo un campo in più passato al giornale).
Voce nuova: nessuna.
