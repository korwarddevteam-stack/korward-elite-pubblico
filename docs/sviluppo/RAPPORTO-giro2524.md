# Giri 2524-2525 · PO-2751/2752 — scene della Nazionale e delle finali col testo grande

Incarico del coordinatore (25/12): guardare da giocatore le schermate nate oggi a 360/384/412 px, testo normale e grande. Tema unico: chiaro e scuro non esistono piu' come due temi.

## Difetti trovati (360x758, testo al 200%, scena `scena2461` in src/17)
- Il corpo di un momento era piu' alto dello spazio: centrato, usciva sopra e sotto. Il titolo in alto restava schiacciato e coperto, «Torna al club» finiva fuori dallo schermo.
- «CAMPIONI DEL MONDO» si spezzava a meta' parola («CAMPI / ONI»); «MONDIALE» e «FINALE» uscivano dallo schermo.
- Cammino e vigilia: avversari tagliati coi puntini («Sv…», «A…», «Francia»).
- Lista dei 23: due colonne strette, nomi e reparti tagliati («M. Collau…», «CENTROCAN…»), lista sopra «C'e' il tuo nome».
- Riga ripetuta: sopra «Finale persa» c'era «Mondiale · Germania», gia' detto dal titolo in alto e dalla striscia «Ultim'ora» (richiesta di Antonio del 25/12: niente informazioni ripetute).

## Cosa cambia
- 2524 (rosso `__CPM_NO_G2524`): il corpo non supera lo spazio, si centra solo se ci sta e scorre dentro solo quando serve (`_scorre2524`); titoli grandi interi, il corpo scende finche' la parola ci sta (`_parolaIntera2524`); nomi a capo; lista dei 23 in una colonna quando due non ci stanno (`_colonne2524`), e il tuo nome viene a vista.
- 2525 (rosso `__CPM_NO_G2525`): tolta la riga «torneo · paese» sotto il titolo del momento «fine».
- A testo normale (384x758) nulla cambia: convocati-2461 e chiusura-2464 verdi + rossi come prima.

## Prove
- `npm run testo-2524` (nuovo): lancia chiusura-2464 e convocati-2461 con `CPM_GRANDE=1` (360x758, testo 200%) e giudica a scena ferma: scena dentro lo schermo, titolo non schiacciato, nessun taglio, nessuna riga ripetuta. Verde G, H, Y, A, B, E, V; rossi: 2524 su H (titolo schiacciato 19 px) e A (36 nomi tagliati), 2525 su G («MONDIALE» ripetuto).
- convocati-2461 verde + rosso, chiusura-2464 verde + rosso, design-system, test:logic 81/0, mappa-unica.
- Non girati: gate completo, partita-vera (motore non toccato).
- Foto: `scene-2524-testo-grande.jpg`.
