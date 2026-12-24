# Giro 2114 · PO-2341 · il pallone arriva da dietro, la camera resta alle spalle dell'eroe

Voce nuova: «Nel tiro da fuori la camera resta dietro il tuo giocatore: vedi il pallone arrivare e la porta davanti».

**Misura.** Partita vera (seme 33, «Tiro da fuori»): dopo la scelta due stacchi neri in mezzo secondo, camera davanti all'eroe (x 39 contro 26) rivolta alla nostra meta' campo, poi mezzo giro dall'alto. Causa: la regola del giro 96a («dietro l'eroe sulla retta pallone-eroe») e' giusta quando il pallone parte; quando arriva dalle spalle il punto cade davanti, e il giro 1261 chiede il secondo nero.

**Correzione** (src/12, `_p14`, rosso `__CPM_NO_G2114`): su tiro, testa, dribbling e cross, col pallone oltre 10 u alle spalle dell'eroe, la camera va 13 u dietro di lui verso la porta; finche' il pallone arriva le reti sul pallone non arretrano e non girano lo sguardo, e l'eroe resta nel quadro. Uno stacco solo. Nessun disegno in piu'.

**Confronto su 191 azioni al banco (384x758):** la camera passava davanti in 5 (121, 123, 144, 163, 170); ora in nessuna di quelle col pallone in arrivo, salvo 5 fotogrammi su gi123. Le altre come prima.

**Guardiano** `npm run spalle-tiro-2114` (partita vera, verde e rosso). Verdi: volo-1703, tiro-largo-1805, ritmo-1979, cross-finale-1802, finale-1801, fallita-1803, arrivo-tiro-1809, pallone-vista-2084, test:logic, mappa-unica.

**Aperto:** quadro-tiro-1804 e' rosso gia' sul commit precedente (il braccio rosso non cade piu', il verde e' a posto): guardiano da riparare. Gate completo non girato da qui (lo copre il treno).
