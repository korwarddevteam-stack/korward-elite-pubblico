# Giro 1965 (PO-2192) — prestito con opzione: presenze col club del prestito e soglia scritta

**Difetto.** Lo stesso del giro 1963 sul prestito con OPZIONE: a fine stagione il club decideva su tutte le presenze della
stagione, comprese quelle col club madre prima della firma. La soglia (8 presenze e fiducia del mister almeno 50) non era scritta
da nessuna parte: la scheda diceva solo «a scelta del club». Nello Stato Prestito (Agente) la scadenza diceva «S.6 (1 stagione)»
per un prestito che finisce a fine stagione 5 (il rientro e' nella 6).

**Correzione** (src/18, decisione del coordinatore 24/12 11:17: le soglie NON cambiano): `OPZ_MIN_1965`/`OPZ_FID_1965` (8 e 50, come
prima) sulle presenze di `_pres1963`; scheda dell'offerta «a scelta del club, se giochi almeno 8 partite e il mister si fida di te»;
Stato Prestito «Fine S.5 (questa stagione)» e la riga dell'opzione con le presenze fatte; nel diario i numeri veri.

**Guardiano** `npm run testi-1965` (firma a gennaio col tasto, scheda e Stato Prestito; 6 presenze vere torni, 12 resti, salvataggio
vecchio come prima). Rosso `__CPM_NO_G1965`. testi-1923 riallineato alla frase del diario coi numeri.

**Controlli:** testi-1965, testi-1963, testi-1923, mercato-1559, testi-1665, save-compat verdi.

Voce nuova: in prestito l'Agente mostra «Contratto in scadenza e stipendio sotto il mercato» (da verificare: e' il contratto del
prestito o quello col club madre?).

# Giro 1966 (PO-2193, solo sonda) — il trasferimento a gennaio nella sonda dei racconti

**Causa (misurata).** Era la SONDA, non il gioco. Due motivi:
- `LEGA_DEST="Premier"` non e' il nome di una lega (si chiama «Premier Division»), quindi nessun club trovato;
- dopo `setOffer` la sonda chiamava l'aggancio `acceptOffer` dopo 600 ms. A stagione in corso il render non era ancora arrivato,
  quindi l'aggancio vedeva l'offerta vuota e non faceva niente. Misurato con la stessa offerta: sett. 5 firmata; sett. 22 non firmata
  a 600 ms, firmata a 2,5 s. Il tasto ACCETTA del giocatore funziona sempre (testi-1962).

**Correzione.** `misura-racconti-1480.mjs` preme il tasto ACCETTA della scheda (l'aggancio solo se il tasto non c'e') e scrive la
riga `trasf-firma` col club dopo la firma. Con la sonda riparata ho fatto due carriere di due stagioni con firma a gennaio
(trasferimento in Premier Division, prestito con opzione in Lega B). Lo storico porta la parte col club (1964); l'opzione e'
esercitata «dopo 12 presenze» (1965); totali = somma dello storico.

Voce per i controlli: anche cammini-950, carriera3-94 e classifica-919 usano `acceptOffer` dopo 500-900 ms. A stagione in corso
possono non firmare e passare senza aver provato niente.

# Giro 1967 (PO-2194) — in prestito la scheda Agente non chiede un rinnovo impossibile

**Difetto (visto nella prova del 1965).** Firmato un prestito, la scheda «Il tuo contratto» (Agente) diceva «Contratto in scadenza e
stipendio sotto il mercato» e invitava a «Prepara rinnovo». In prestito il rinnovo si rifiuta («il contratto si discute col club
proprietario a fine stagione», openNegoModal).

**Correzione** (src/18): in prestito niente avviso di scadenza o stipendio basso. Al loro posto una riga `data-cpm="prestito1967"`:
«Sei in prestito: il contratto si discute col club proprietario. A fine stagione resti se il club ti riscatta (oppure: se scatta
l'obbligo), altrimenti torni al <club madre> col tuo contratto (fino a fine stagione N).»

**Guardiano**: braccio A di `testi-1965` (verde e rosso `__CPM_NO_G1967`, in cui torna «Contratto in scadenza»).
**Controlli:** testi-1965, testi-1665, contratto-438, mercato-1559, save-compat, test:logic verdi.

# Nazionale e coppe (solo misura, in questo blocco)

Ho giocato tre carriere di 3 stagioni, Italia, Argentina e Francia, con la sonda misura-racconti-1480 e SAVE_END:
- presenze e gol in Nazionale = righe giocate di natHistory (19/19, 12/12, 13/13), e le gare da infortunato sono segnate `assente`;
- Europeo saltato da infortunato (stiramento in sett. 38): tre gare «senza di te», niente presenze;
- i cartellini dal vivo nascono solo in campionato e in coppa nazionale. In Nazionale e in Europa non nascono e non squalificano.
  La squalifica (5 gialli, sett. 32) si sconta alla gara di club successiva, e «squalifica in arrivo» esce solo dove la squalifica c'e';
- finale di coppa e di Coppa delle Nazioni pari: trofeo e albo «ai rigori», turni passati coerenti col tabellone.
Niente da correggere.

Voce nuova: gli infortuni delle gare simulate (`simInjuryRoll`, seme della simulata) e i risultati simulati non dipendono dal
giocatore. Cinque carriere diverse nello stesso club si sono infortunate nelle stesse settimane: 2:33, 2:38, 3:22, 3:34, con lo
stesso tipo. Non l'ho toccato: è una regola del seme, non un testo falso.
