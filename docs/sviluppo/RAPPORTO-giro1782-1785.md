# Giri 1782-1785 — testi contro fatti su tre carriere da cinque stagioni (7.999.676)

Sonda `misura-racconti-1480` su tre carriere (FC Felsineo OVR 66; OVR 80 con trasferimento alla stagione 3 in Liga Ibérica;
OVR 72 da 27 anni), cinque stagioni ciascuna, diario letto per intero contro rosa, infortuni, fascia, presenze.

## Giro 1782 (PO-2009): il capitano della saga «La fascia» è fuori davvero
La saga diceva «Crociato, si teme» e lo faceva rientrare dopo cinque settimane, mentre la rosa non ne sapeva niente: il capitano
giocava, e la settimana dopo il diario lo dava fuori «per una contusione: 2 settimane» (S5 W23-24). Ora `fermo1782` (src/07) lo
segna infortunato nello stato della rosa per cinque settimane (esce dall'undici, nessun secondo infortunio, niente «torna
disponibile» doppio) e il testo dice «Distorsione al ginocchio: almeno un mese fuori». Guardiano `testi-1782` (rosso `__CPM_NO_G1782`).

## Giro 1783 (PO-2010): «dell'Italia», non «della Italia»
Nella tabella delle nazioni l'Italia era senza apostrofo: «La prima maglia della Italia» nel diario e, nelle notizie della Nazionale,
«la Italia vince», «il cammino della Italia». Ora un nome che comincia per vocale prende sempre l'apostrofo (`_gNaz1783`, usato da
`artNaz1426` e `artClub1426`). Regola nuova «la davanti a vocale» in `lib/lingua-1426.mjs`: ha trovato 7 frasi sbagliate già in gioco.
Guardiano `testi-1783` (rosso `__CPM_NO_G1783`).

## Giro 1784 (PO-2011): l'allievo è il ragazzo della rosa
«Fabio Pisani ti aspetta a bordo campo… ti guardo da quando ero nelle giovanili», poi «L'esordio di Fabio Pisani»: ma Pisani era il
mediano titolare dalla stagione 1. In un'altra carriera l'allievo era il mentore stesso («Ti ho insegnato tutto quello che sapevo»).
Il nome veniva da uno dei tre compagni del legame; ora è l'Under-21 della rosa vera del club. Guardiano `testi-1784` (rosso
`__CPM_NO_G1784`). Resta possibile, raro: l'Under-21 è entrato prima come sostituto di un infortunato (giro 914).

## Giro 1785 (PO-2012): da capitano la maglia delle presenze te la dà il presidente
«200 volte questa maglia: il capitano ti consegna una maglia celebrativa» con l'eroe capitano da inizio stagione. Guardiano
`testi-1785` (rosso `__CPM_NO_G1785`).

Riallineato `testi-1480` (braccio B): il giro 1388 ha scritto gli obiettivi in frasi intere («la stagione scorsa: 12»), stesso record.

Verdi: testi-1480, testi-1665, testi-1782..1785, lingua-1426 (verde + rosso), infortuni-914, saghe-877, storia-355, save-compat,
test:logic. Non girati: griglia-mobile, design-system (nessun cambio grafico).
Viste e lasciate: «il vecchio capitano ha applaudito per primo» quando il capitano si è ritirato a fine stagione (sfumatura).
