# Giro 3183 · PO-3410 — Il capitano che parla prima della partita non scatta più con le mani

Trovato rifacendo l'esame degli scatti dopo l'unione con main 768 (spogliatoio, variante «capitano»).

- **Prima:** mentre parla, per un fotogramma le mani saltavano di 13-26 cm; quando passa all'applauso saltavano di altri 17-19 cm.
- **Cause:** 1) il rimedio del giro 2592 (ripartire ogni fotogramma dalla posa della clip) valeva solo per il dopo partita; 2) l'applauso partiva col gesto ancora a metà strada; 3) la clip senza braccia lasciava sfumare l'applauso dalla posa di riposo dello scheletro.
- **Correzione (src/16):** rimedio 2592 anche qui; l'applauso aspetta che le mani siano giù (al massimo 0,9 s in più); le braccia tornano a una clip ferma sulla posa del gesto, e da lì sfumano. Rosso `__CPM_NO_G3183`.
- **Dopo:** 4,1 cm il cambio più grande in tutta la scena (rosso nella stessa corsa 22,6).
- **Guardiano:** `npm run mani-capitano-3183` (~50 s, verde e rosso insieme).

Stesso esame su altre undici scene: nello spogliatoio e nella festa il più grande è 10 cm (il brivido dell'eroe dopo il secchio, voluto); negli autografi e nella fascia i salti sono di tutti i corpi nello stesso fotogramma (il cambio di scena, non ricontrollato fotogramma per fotogramma).

Verdi: gesti-884, sguardo-891, presidente-2588, fascia-vicino-3127, cerchio-2350, mano-scatti-3147. Non girati: gate, partita-vera, sentinelle.
