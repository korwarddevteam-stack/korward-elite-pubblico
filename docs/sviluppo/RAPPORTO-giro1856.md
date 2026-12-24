# Giro 1856 / PO-2083: il tiro deviato sopra la traversa

**Nota di versione:** quando un difensore devia il tuo tiro sopra la traversa, il gioco racconta la deviazione e non più un tuo errore.

- **Difetto visto** (rassegna dei tiri deviati fotogramma per fotogramma): «Troppo sotto il pallone: vola sopra la traversa» e subito sotto «Deviato da NUNES: calcio d'angolo».
- **Causa:** la riga dell'esito nasceva prima che il motore decidesse la deviazione (`tiroEroe` → `dev796`).
- **Correzione** (`src/15`, frasi in `src/05` `_ALTO_DEV_TX1856`): col motore che ha deciso la deviazione, la riga di un tiro alto dice che è stata quella ad alzare il pallone. Esito, probabilità, calcio d'angolo e 3D non cambiano. Rosso `__CPM_NO_G1856`, testimone `__CPM_G1856`.
- **Guardiano:** `npm run alto-deviato-1856` (partite vere, corpi spenti, deviazioni provocate su una fascia larga). Verde 3 righe su 3, rosso 0 su 3.
- **Frequenza in gioco:** non misurata; la deviazione vera vale solo entro 1,6 m dalla linea del tiro, quindi il caso è raro.
- **Pallone contro i corpi** su palo (gi24, 43, 0, 7), parata (gi114, 147, 9) e fuori (gi91, 147): nessun attraversamento.
- **Immagine:** `/mnt/project-files/giri/giro1856/prima-dopo.jpg`.
