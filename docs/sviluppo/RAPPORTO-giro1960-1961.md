# Giri 1960-1961 (PO-2187-2188)

## 1960: prestito-91 rosso per lo strumento
Il guardiano cercava «rientri al Torino Athletic», ma il club con id `juve` oggi nel gioco si chiama FC Zebre. Misurato: l'avviso a schermo
c'era nei tre casi («↩️ Fine prestito — rientri al FC Zebre.»). Ora il nome del club madre si legge dal gioco dopo il rientro, con
`window.__CPM_CAREER.snapshot()` letto di nuovo a ogni giro (l'oggetto preso una volta sola restava fermo alla stagione prima).
Verde 3/3 notifiche, rosso `CPM_ROSSO91=1` vede ancora gli errori. Gioco non toccato.

## 1961: cognomi ripetuti nelle classifiche marcatori (voce segnalata nel giro 1920, presa su richiesta del coordinatore)
15 cognomi per 17-24 club: su 6 stagioni e due carriere vere, 168 classifiche (campionato, altre leghe) avevano un cognome ripetuto,
con fino a quattro «Costa» nella stessa Lega A. Lo stesso valeva per i marcatori di coppa ed Europa.
`cognomiUnici1961` (src/17): seguendo l'ordine degli id dei club, chi trova il cognome già preso passa al primo libero di una lista di riserva
di 20, con lo stesso seme. Chi aveva già un cognome unico lo tiene: 4 su 4 nel caso misurato.
**Carriere salvate**: campo pigro `player.nomi1961`, scritto da CareerApp al caricamento: la stagione corrente se si è alla settimana 1, altrimenti la successiva.
La classifica di una stagione già cominciata non cambia nomi a metà: misurato, con lo stesso salvataggio la lista è identica a prima.
Le stagioni già chiuse sono nell'albo come testo salvato e non cambiano. Rosso `__CPM_NO_G1961`.
Guardiano `npm run marcatori-1961` (fixture argentina/italia-s5-1868).

Controlli verdi: marcatori-1961, prestito-91 (verde e rosso), testi-1787, testi-1483, testi-1828, testi-1665, save-compat, test:logic, career-invariants.
