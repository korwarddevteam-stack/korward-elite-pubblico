# Giro 2366 (PO-2593): chi sta fermo è rivolto al gioco

**Nota di versione:** compagni e avversari fermi si voltano verso il pallone invece di restare girati di lato o di spalle all'azione.

- **Difetto visto:** nelle azioni dell'eroe chi non corre restava girato dove era arrivato, anche di spalle al pallone.
- **Causa:** il corpo disegnato prende la direzione solo dalla corsa (sopra 0,35 u/s). Da fermo nessuno lo girava.
- **Misura** (sei azioni filmate, corpi fermi): angolo mediano col pallone 83°, oltre 60° il 63%, oltre 100° il 42%. Dopo: 24,5°, 23%, 9%.
- **Correzione** (`_fermo2366`, src/12): fermo da 0,15 s e col pallone oltre 45° di lato, si gira con partenza e arrivo morbidi, al massimo 3,4 rad/s, e si ferma entro 15-30°. Esclusi: eroe, portieri, arbitro, chi sta facendo un gesto, chi è in contrasto o in barriera, chi ha il pallone addosso, pallone fermo a fine azione.
- **Interruttore:** `__CPM_NO_G2366`. **Guardiano:** `npm run fermi-guardano-2366` (~45 s, verde e rosso).
- **Video:** `giri/giro2366/prima-dopo.mp4` nella cartella del progetto.
- **Non cambia:** esiti, probabilità, durata delle azioni, posizioni in campo.
- **Controllo corretto nello stesso giro:** `barriera-vera-439` (primi fotogrammi sotto lo stacco nero esclusi, soglie invariate).
