# Giro 1023 · PO-1212: autografi all'uscita, capannello di tifosi adulti

**Richiesta (Antonio, 15/12 22:46, foto dal telefono, 7.999.361):** «Gli autografi con i bambini sono terribili, cambia completamente le scene...con adulti e tifosi in generale senza mettersi in fila. Rivedila seriamente»

## Perché era brutta (riprodotto a 412x915)
- I «bambini» del giro 991 erano corpi adulti rimpiccioliti a 1,1 m: in foto sembravano adulti lontani, e l'eroe (1,77 m) un gigante sopra di loro.
- La fila con la transenna e la foto «schierata» facevano sembrare tutti una squadra in posa.

## La scena nuova (src/16, `AutografiStage883`, interruttore `_g1023`)
- **All'uscita del centro sportivo** (titolo «Autografi e foto coi tifosi»): 8 **tifosi adulti** (1,64-1,86 m, stessa scala dell'eroe) in **capannello** intorno all'eroe, tutti girati verso di lui. Niente fila, niente transenna, niente tavolino.
- Vestiti: tute in colori del club e colori qualunque, **4 sciarpe del club** al collo e **3 telefoni** alzati nel pugno. Nessun numero, nessuna divisa.
- Primo tempo: l'eroe firma a chi gli sta davanti, gli altri applaudono o alzano il pugno. Secondo tempo: tutti stretti intorno a lui per la foto ricordo, alla sua profondità.
- Clip «selfie» tolta (piega e torce il busto), piedi a terra (regola del giro 991).
- Pelle: compensazione `RESA240['autografi-883']` rimisurata (mediana dei visi da 12,0 a 7,6).

## Guardiani
- **Nuovo** `npm run autografi-1023` (412x915, GLB): S scala adulta (testa tifosi 0,82-1,08 dell'eroe, a schermo 0,75-1,15) · P piedi a terra · F capannello (entrambi i lati, tutti entro 2 m, mediana entro 1,4 m, nessuna transenna) · N tute, nessun numero, almeno 3 sciarpe e 2 telefoni · T almeno 7 su 8 nel quadro. Verde 0 guasti; rosso `CPM_ROSSO=1` (`__CPM_NO_G1023` = scena del 991) cade su A, S, T, F, N.
- `autografi-883` aggiornato (9 corpi, tifosi adulti): verde, pelle 7,6.
- scena-pausa verde · test:logic 51/51 · save-compat PASS · mappa-unica verde · check-src ok · asset-privati controlla verde.
- Non girati: gate 14/14, partita-vera, career-critical.

## Limiti
- I volti dei tifosi sono 6 figurine che si ripetono a turno (come il ritiro, per la memoria).
- Le sciarpe sono semplici (anello al collo con due capi): da vicino non sono di stoffa.

Foto prima/dopo: `giri/giro1023/autografi-prima-dopo.jpg` (cartella del progetto).
