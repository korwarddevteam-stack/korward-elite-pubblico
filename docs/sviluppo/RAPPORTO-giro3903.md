# Giro 3903 · PO-4130 — il secondo file del gioco non si aspetta per sempre

**Difetto (riprodotto sul sito costruito).** Dal giro 3039 il gioco è in due file: la Home nel primo, carriera e partita nel secondo (2,37 MB). Se la richiesta del secondo resta senza risposta (né dati né errore), lo script non chiama `onerror`: chi tocca «Continua» resta sull'attesa finché non chiude il gioco. Può capitare alla prima apertura e dopo ogni aggiornamento, quando il file non è ancora in cache. Non provato che sia successo su un telefono.

**Correzione** (`tools/build-dist.mjs`, `coda2`). File già nella cache del service worker: come prima. Altrimenti lo scarica `_byte3869` (giro 3869: 6 s di silenzio, poi si richiede) e lo script parte da ciò che è arrivato, senza una seconda richiesta. Se fallisce, si riprova come prima.
Rosso `__CPM_NO_G3903`, guardiano `pezzo2-muto-3903` (riga del sito nella mappa).

**Misure (banco).** Prima richiesta muta: carriera aperta 6,2 s dopo «Continua»; senza la correzione non aperta in 30 s. Rete sana: una richiesta sola.
**Costo**, solo quando il file non è in cache (CPU x4, 800 KB/s, 4 coppie alternate): secondo file pronto a 5,9-6,0 s invece di 5,65, compito più lungo dopo la Home 126-147 ms invece di 0-57. Home invariata (2,2 s).

**Limite.** Il primo file (Home) e le librerie sono script della pagina: se restano muti loro, non si richiedono.
