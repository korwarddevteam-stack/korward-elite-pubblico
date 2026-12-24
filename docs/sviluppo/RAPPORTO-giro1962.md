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
