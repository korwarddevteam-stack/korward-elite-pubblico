# Giri 2631-2632 · PO-2858/2859 — La memoria lunga della carriera

**Richiesta.** Antonio, 25/12 12:06 UTC: «Facciamolo diventare un gioco di altissimo livello. I player non devono stufarsi mai di giocare, deve essere una sorpresa continua.» Mandato del coordinatore: la settimana dalla terza stagione in poi, da fatti veri, nessuna finestra in più.

**Cosa cambia.** 40 momenti nuovi (`STORIA_2631`, src/03) nella finestra «Vivi la settimana» che esiste già, dalla terza stagione da professionista. Ognuno esce solo se il suo fatto è nel salvataggio: ex compagni ceduti o ritirati, ex club, gol e squadra del rivale, anni nel club, categoria cambiata, trofei, mister passati, il più piccolo della rosa, scelte fatte anni prima.

- Al massimo uno ogni quattro settimane, nel registro della regia (`regia2593`, voce «storia», solo testo).
- Un ricordo unico esce una volta sola in carriera. Sette possono tornare dopo tre stagioni, perché cambiano nomi e numeri: sei di loro hanno anche altre parole.
- Ordine: seguiti, addii, momenti di calendario, eventi rari (2594), ricordi, mazzo comune.
- Nella finestra l'etichetta è «Un ricordo che torna», con un'icona sua.
- Effetti dentro i massimi già esistenti. Nessun campo nuovo obbligatorio nel salvataggio.
- Contiene l'unione del ramo `claude/project-thread-rk7pxs`, commit 9ff0f852 (regia ed eventi rari).

**Misura** (`CPM_CONTR=14 CPM_STORIA=1 node misura-2393.mjs 10 <profilo> 2`, un seme): 24 momenti in dieci stagioni nel primo profilo, 22 in nove stagioni nel secondo, da 1 a 6 per stagione dalla terza da professionista. Le scelte mai viste prima sono 161 su 265 e 153 su 249. Nella prima stesura, con i ricordi che potevano tornare tutti, erano 157 su 275 e 151 su 240.

La sonda si ferma quando l'eroe compie 34 anni: non risponde alla domanda sul ritiro. Senza `CPM_CONTR` il contratto scade dopo cinque stagioni e l'eroe resta svincolato, quindi senza scelte. È un limite della sonda, non un difetto del gioco.

**Guardiano** `npm run storia-2631` (verde; rosso `__CPM_NO_G2631`: cadono A e D). `eta-352`: cinque testi nuovi classificati.

**Girati:** storia-2631, rari-2594, regia-2593, memoria-2393, momenti-2457, finale-2458, eta-352, impulsi-contesto, save-compat, career-critical, salto-1100, test:logic, mappa-unica, audit-copyright, check-src.
Dopo l'unione con main 7.999.713 rifatti: storia-2631, rari-2594, mappa-unica, salto-1100, eta-352, save-compat, test:logic, check-src.
**Non girati:** gate 14/14, partita-vera, sentinelle, griglia-mobile, scelte-2569.
