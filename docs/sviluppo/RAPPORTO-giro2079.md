# Giri 2079-2081 / PO-2306-2308: dopo partita piu' leggero, rigori col telefono girato

Criterio (Antonio 24/12 14:00 «troppa accozaglia di statistiche»): ogni dato una volta sola, poche cose e grandi a 360 px.

- 2079 tabellino della gara (src/15): si apriva con 17 righe e la prima («Gol») ripeteva il risultato. Scelta di Antonio sulla scheda (24/12 16:00, «5 voci + Tutte le statistiche»): in vista Possesso, Tiri, Tiri in porta, xG, Parate; le altre 11 dietro «Tutte le statistiche (11) ›» (`<details>`, nessun dato perso); niente riga Gol. Testimone `__CPM_TAB2079`, rosso `__CPM_NO_G2079`. Guardiano `npm run tabellino-2079`.
- 2080 passo «Voto e giocate»: gli assist erano scritti tre volte (riquadro, «Le connessioni», momenti chiave). «Le connessioni» non compare quando ogni compagno e' gia' nominato nei momenti chiave (se manca un nome resta); il possesso (della squadra, gia' nel tabellino) esce dal tuo tabellino: restano gol, assist, tiri. Testimone `__CPM_CONN2080`, rosso `__CPM_NO_G2080`. Guardiano `npm run passo2-2080`.
- 2081 rigori in orizzontale (misura del thread degli schermi, 24/12 15:48): il tabellone copriva 59% della tela a 740x360 e i pali. Con orizzontale e altezza <= 600 px: titolo sottile, niente risultato grande (c'e' gia' nella barra «RIGORI»), pallini su una riga. 740x360 24%, 915x412 20%, verticale invariata. Rosso `__CPM_NO_G2081`. Guardiano `npm run rigori-2081`.

Verdi: tabellino-2079, passo2-2080, rigori-2081 (verde + rosso), rigori-2008, griglia-mobile, design-system, test:logic 81/81, save-compat, career-critical, mappa-unica.
rassegna-224 rosso anche su 82a0c906 (prima di questi giri): lo scenario fisso finisce 4-3 invece di 6-3. Non causato qui, da guardare.
Non girati: gate completo, partita-vera.
Restano (non toccati): nei giornali il «Migliore in campo» ripete la testata del passo 1.
