# Giro 1962 (PO-2189) — la scheda dell'offerta dice la durata vera

**Difetto (misurato).** Offerta di trasferimento in settimana 22, «Durata 3 st.» sulla scheda. Dopo la firma il contratto
ha durata 4 e scade a fine stagione S+3: e' la regola del giro 159 (firmato a meta' stagione vale anche la stagione in corso),
ma la scheda mostrava ancora gli anni dell'offerta, quindi il Profilo diceva un numero diverso da quello promesso.

**Correzione.** `durFirma1962` (src/18) calcola la durata con le stesse regole di `acceptTransfer` (prestito: la stagione;
rinnovo: residua + anni; finestra estiva W1-5: anni; meta' stagione: `contrattoFirma159`). La riga «Durata» del confronto e
la durata della controproposta usano quella. La regola del contratto NON cambia.

**Guardiano** `npm run testi-1962`: carriera vera, offerta di 3 anni firmata col tasto ACCETTA in sett. 22 e in sett. 3;
scheda = contratto firmato (4 e 3), stipendio firmato = stipendio offerto. Rosso `__CPM_NO_G1962`: la scheda dice 3, il contratto 4.

**Controlli:** testi-1962, mercato-1559, save-compat, test:logic verdi.

**Sonda** `misura-mercato-1559.mjs`: con ACCETTA=n ora clicca il tasto ACCETTA e scrive lo stato dopo la firma.

# Giro 1963 (PO-2190) — l'obbligo di riscatto conta le presenze col club del prestito

**Difetto (letto nel codice e riprodotto).** La scheda dice «scatta con almeno 10 presenze». A fine stagione il gioco
confrontava le presenze della STAGIONE, comprese quelle col club madre prima della firma: firmato a gennaio con 16 gare
giocate, l'obbligo era gia' scattato. Lo stesso numero sbagliato finiva nel diario del giro 1924.

**Correzione.** Alla firma il prestito ricorda le presenze fatte (`matches1963`); a fine stagione si contano solo quelle dopo
(`_pres1963`, src/18), anche nella riga del diario. Un salvataggio senza il campo resta come prima. Il prestito con OPZIONE
(soglia nascosta di 8 presenze, «a scelta del club» sulla scheda) non e' toccato: voce nuova, conta anche lui le presenze della
stagione intera.

**Guardiano** `npm run testi-1963`: firma a gennaio col tasto (ricorda 16), tre esiti a fine stagione (6 su 10 torni, 12 resti,
salvataggio vecchio come prima). Rosso `__CPM_NO_G1963`: con 6 presenze vere resti al club del prestito.

**Controlli:** testi-1963, testi-1923, prestito-91, career-invariants, save-compat verdi.
