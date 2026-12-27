# Giro 2992 · PO-3219 · La fine stagione in una schermata sola

Antonio, 26/12: «Rivedi il post partita, troppe schermate...più sintetica e figa»; stesso stile per la fine stagione. Solo nell'interfaccia «Il filo».

## Prima e dopo (carriera vera, fine stagione 3, eroe fuori dai podi)
Prima: galà → foglio dei vincitori → «Premi della stagione» → bilancio alto 3 schermi → stagione nuova: 5 tocchi. Ora: sintesi → stagione nuova: 2 tocchi.

## Cosa vede il giocatore
Verdetto (Campioni, In Europa, Promossi, Retrocessi, A un soffio dall'Europa, Stagione finita…), posto in classifica, volto con la maglia, voto medio,
titolo della stagione, gol, assist, presenze, OVR; poi le righe premi, coppe, obiettivi, contratto in scadenza, avvisi.
- La riga dei premi apre la notte dei premi con le buste una per una (PO-199 resta) e i podi.
- «Tutti i dettagli» e' il bilancio di prima (mister, presidente, film, classifica…), senza ripetere la testata.
- Con l'eroe su un podio la serata si apre da sola come prima; finita la serata si va alla sintesi. La parata dei campioni resta.
- «Riepilogo in corso…» (giro 1548) resta sul tasto. Da 35 anni «Smetto di giocare», in due tocchi perche' non si torna indietro.

## Come
`Stagione2992`, `Foglio2992`, `premi2992` in src/16: solo lettura, niente salvataggi. Se manca spazio si stringe a gradini (data-liv 0-6): escono coppe,
obiettivi, contratto, che restano nei dettagli. In src/18 si salta `seasonAwards` se `podio2992` e' falso.

## Prove
`npm run stagione-2992`: 384x758 e 360x640, normale e testo grande, premi, buste, dettagli, Indietro, stagione nuova, caso col podio. Rosso `__CPM_NO_G2992`.
Guardati anche campioni (con parata), retrocessi, meta' classifica e 36 anni, con classifiche preparate (non carriere giocate).

## Rigirati sopra la 7.999.746 (26/12)
Verdi: stagione-2992 (verde + rosso), fischio-2990, fine-2388, bilancio-2521, passaggi-2391, coerenza-2943, filo-2794, indietro-2797, design-system, tema-unico,
test:logic, save-compat, mappa-unica, career-critical. Non girati: gate completo, partita-vera, replay.
