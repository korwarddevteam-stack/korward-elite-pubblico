# Giro 3627 · PO-3854 — la prima scena dopo «Continua» comincia dal menu

Il corpo dei calciatori (un file da 3,7 MB) si chiedeva solo nella Home, quando la prima scena si stava già montando. Ora, con una carriera salvata, si carica mentre guardi il menu iniziale; poi si cominciano i volti di eroe, mister, presidente e staff.
Banco CPU x2, con 2 s di ritardo di rete sul file: prima intervista pronta 6,7 s dopo «Continua» invece di 9,4. Senza ritardo di rete 5,7-6,8 invece di 6,7-8,3. Il menu si ferma 85-110 ms una volta sola.
Non si carica niente senza salvataggi, con meno di 4 GB, col risparmio dati o col 3D spento. Chi tocca subito trova tutto come prima.
Rosso `__CPM_NO_G3627`, controllo `pronta-3627` (riga di src/11 e src/17 della mappa).

**Limite.** Restano circa 6 s: metà sono corpi e abiti, metà la preparazione dei materiali a pezzi, che serve a non fermare la Home.
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
