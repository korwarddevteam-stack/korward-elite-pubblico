# Giro 3621: aprire un salvataggio con giornate da recuperare senza scatti (PO-3848)

Trovato giocando da sola la carriera S12 (sonda `robot-fermi-3575.mjs`, CPU x4): dopo «Continua» le giornate saltate si rigiocano una per compito
(giro 1418), ma ognuna fermava la pagina 0,15-0,4 s, sette-nove volte di fila.

Ora anche la partita va a fette da 25 ms (`aFette3621`, src/14, usata da `_recupera1418g`, src/09). Stessi semi, stesso ordine.

Guardiano `recupero-1418`, ora con tre bracci: partite intere in un colpo 0 (prima 9 in quella corsa, con una ripartenza), 7 trovate pronte,
calendario e classifica identici. Blocchi piu' lunghi dell'apertura: 392/144/134 ms contro 567/531/308; quello da 392 non viene dalle partite.
Una corsa sola per braccio, altri controlli in corsa sulla stessa macchina; telefono vero non misurato.

Rosso `__CPM_NO_G3621` = una partita per compito. Riguarda solo i salvataggi con giornate mancanti, una volta sola.

Seconda carriera giocata da sola dopo il 3619/3620: fuori dalle scene 3D e dalla cottura dei volti non resta altro sopra 330 ms attribuibile a
schermate o motore, a parte l'apertura della carriera (0,6 s).

Catena `giro`: 22 passi su 22 verdi sopra la 799; dopo l'unione con la 801 rifatti attesa-3619, recupero-1418, offerta-3477, mappa-unica e test:logic. Gate completo da 191 scene non girato qui.
