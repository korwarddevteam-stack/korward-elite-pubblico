# Giro 3696 · PO-3923 — con la pioggia la foto del riflesso non ferma più le formazioni

**Richiesta.** Verificare che la preparazione del 3D non faccia scattare la sigla delle formazioni (ramo o3va5c, giro 3801) e che la sigla non allunghi l'attesa, a velocità normale e con CPU x4, con le fiammate del 3807.

**Causa misurata.** Con pioggia o temporale il 3D fotografa lo stadio in sei facce per il riflesso sul prato (giro 1678). Lo faceva dentro il montaggio, in un colpo: il primo disegno dello stadio aspettava tutti i programmi grafici. Profilo: 1,4 s su 1,77 in `CubeCamera.update`, di cui 1,2 in `getUniforms`.

**Correzione (solo src/12).** Quando la partita si monta sotto le formazioni: 1) i programmi si chiedono a pezzi senza aspettarli; 2) quando la scheda grafica ha finito si scatta una faccia per volta; 3) la prova dei materiali parte dopo la foto. Se la partita si monta al tocco, tutto resta come prima. Senza pioggia il codice non si esegue. Rosso `__CPM_NO_G3696`.

**Misure** (banco, scheda grafica software, vista telefono, save-1541, pioggia, tocchi subito, albero di prova 816 + o3va5c + cvc2ht, bracci alternati)

| | fermo più lungo nella sigla | dalle formazioni all'ingresso |
|---|---|---|
| CPU x1 prima (2 prove) | 1,85 · 1,82 s | 14,1 · 14,1 s |
| CPU x1 dopo (2 prove) | 0,37 · 0,36 s | 13,0 · 13,5 s |
| CPU x4 prima (2 prove) | 3,2 · 3,6 s | 32,1 · 33,1 s |
| CPU x4 dopo (2 prove) | 1,7 · 1,6 s | 28,6 · 27,5 s |

Le coppie sono due per velocità: il fermo è netto, il guadagno di attesa è un'indicazione. Le coppie x1 sono fatte con la stessa sequenza dietro un interruttore di prova, poi tolto.

**La sigla in sé** non allunga l'attesa: x4, 25,8/25,1 s con la sigla contro 25,3 senza. Col lettore normale l'ingresso parte 0,3 s dopo il tocco. A CPU x4 la sigla si allunga da 11 a 17 s perché i passi sono in catena: segnalato al suo thread.

**Riflesso uguale.** Sei facce confrontate punto per punto con la foto in un colpo: differenza media 0-2,1 su 255 (sono panchine e tabelloni arrivati dopo). `bagnato-2112` dà gli stessi numeri della 817.

**Strade scartate.** Foto dopo la compilazione: attesa +3 s. Foto insieme alla prova dei materiali: scena pronta 1,4 s dopo. Foto dopo la prova: +3,7 s.

**Lezione.** La prima stesura lasciava un nome non più dichiarato dentro un blocco protetto: il velo del riflesso spariva senza nessun errore. L'ha visto `bagnato-2112`; ora anche `riflesso-3696` pretende che il velo ci sia.

**Guardiano** `npm run riflesso-3696` (verde + rosso), nella riga src/12-13 della mappa.

**Già rosso senza questo giro:** `attesa-3025` (fette della prova), rosso anche sulla 817.
