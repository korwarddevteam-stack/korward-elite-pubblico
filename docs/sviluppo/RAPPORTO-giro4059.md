# Giri 4059-4061 · PO-4286-4288 · Il primo anno in Lega B

Richiesta (Antonio, 31/12): «Così fa un anno di primavera e puta caso si arriva in una squadra di Serie B, deve essere bello anche vivere l'anno in cadetteria, pieno di obiettivi, pieno di storia, di racconto.»

## Cosa vede il giocatore
- **17 capitoli** (16 nell'anno + uno l'anno dopo) dentro la scelta della settimana: nessuna finestra in più. Ognuno col suo titolo. Nascono solo da un fatto vero (striscia, digiuno, voto, avversario, posizione). Arrivo, quaderno e vigilia passano davanti a intervista e spogliatoio.
- **Cinque traguardi**: primi tre, 12 fra gol e assist, otto partite da 7,5, battere una delle prime tre, tre vittorie di fila. Riga in Adesso, carta in Tu.
- **Finale**: quaderno riletto dalla sintesi di fine stagione, secondo posto, promessa, patto, osservatore, signora del posto 12, sogno della Primavera (`player.sogno4051`, facoltativo).

## Vincoli
- Dalla seconda divisione non si retrocede: nessun testo parla di salvezza. Nessun testo promette offerte.
- Vale nel primo anno in seconda divisione, entro due stagioni dal passaggio a pro.
- Memoria facoltativa `p.b4059`, nessun cambio di SAVE_VERSION. Salvataggio vecchio: nessun avviso arretrato.
- Effetti delle scelte entro i massimi già presenti. Ogni traguardo: morale +4, forma +2.
- Non toccati: contratti, passaggio dalla Primavera, offerte, motore di partita, scene 3D.

## Misure (banco, partite simulate)
Quattro squadre: 10-12 capitoli a stagione; con arrivo/quaderno/vigilia protetti, 13. Traguardi: 2-3 su 5 nelle stagioni viste.

## Guardiano
`npm run annob-4059` (verde + rosso `__CPM_NO_G4059`): A fatti e testi · B chi ne è fuori · C finali, avvisi, effetti · D stagione vera · E inglese senza italiano · F schermate a 360 testo grande, 384, 412. `CPM_OSSERVA=n` gioca n stagioni, `CPM_TESTI=1` stampa i testi.
Verdi qui: annob-4059, prime-2595, storia-2631, regia-2593, stagione-2992, eta-352, design-system, coerenza-2943, test:logic, save-compat, mappa-unica, lingua-3410, career-critical.

## Unione col giro 4051 (racconto della Primavera)
Contiene cac95143. Il sogno scelto in Primavera (`player.sogno4051`) torna nel quaderno, in una telefonata e nel finale; se il giocatore è nel club per cui tifa la frase lo dice.
I due racconti non si incontrano: il 4051 vale solo in Primavera, il 4059 solo da professionista. Quando esce un capitolo «fisso» dell'uno o dell'altro, prima volta, intervista e spogliatoio aspettano.
`vivaio-4051` è instabile già sul suo ramo da solo (cac95143, tre giri: tre rossi diversi, «settimane di fila» 5 contro 4 e una volta il sogno non salvato): non dipende dall'unione, segnalato a chi l'ha scritto.
