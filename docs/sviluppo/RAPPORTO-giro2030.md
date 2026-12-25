# Giro 2030 · PO-2257 · Col pallone in mano il portiere non torna di corsa al suo posto

Richiesta: Antonio 23/12 «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; 24/12 «Spingi».

- **Difetto misurato:** Finita la presa la guida del portiere lo riportava sul punto della porta: 3-5 u di lato fino a 6,7 u/s, col pallone fra le mani.
- **Correzione (src/12):** Resta dove ha preso e dopo 0,3 s fa due passi calmi verso il campo (1,5 u in 1,8 s); chi gli passa accanto non lo sposta. Rinvio e ripartenza: in nessuna delle scene filmate si vedono in 3D (a scena finita si torna al campo 2D), quindi niente da correggere.
- **Misura:** Velocita' massima col pallone in mano 0,1-1,1 u/s (rosso 2,9-4,8 in tre scene su quattro).
- **Guardiano:** `npm run pallone-in-mano-2030`; rosso `__CPM_NO_G2030`.
- **Invariati:** esiti, probabilita', salvataggi. Non provato sul telefono.
