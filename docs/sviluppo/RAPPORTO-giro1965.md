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
