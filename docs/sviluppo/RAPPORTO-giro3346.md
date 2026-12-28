# Giro 3346 · PO-3573 — Il colpo di testa ha la molla

**Richiesta.** Antonio, 27/12, parole riportate dal coordinatore: «i tiri, colpi di testa ecc possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetto.** Partite vere guardate azione per azione, semi 468 hl 5, 469 hl 6, 470 hl 2. L'eroe aspettava il cross impalato, braccia lungo i fianchi; staccava senza piegarsi (testa ferma a 1,60 u, 1,93 due fotogrammi dopo); toccava terra con le gambe dritte.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3346`). `_testa3346` decide, `_gambe3345` (giro 3345) piega le ossa dopo la clip, solo sull'eroe e solo sul colpo di testa in piedi: attesa con le ginocchia morbide e le braccia pronte finché cammina; carico nei 0,3 s prima dello stacco; ammortizzo appena i piedi toccano. Istante del colpo, corsa, durata ed esito non cambiano. La quota del salto si calcola dalla testa come se il corpo fosse dritto (`_giu3346`), altrimenti saliva di 0,05 u. In tuffo non si applica.

**Misura** (ossa disegnate, semi 469 e 470, prima → dopo). Discesa della testa prima dello stacco 0,01 → 0,19 u; dopo l'atterraggio 0,01-0,02 → 0,12 u; mani durante l'attesa (470) +0,05 → +0,20 u; quota massima della testa 2,194 e 2,204 u, identica.

**Guardiano.** `molla-testa-3346` (partite vere, verde + rosso, circa 3 minuti).

**Strumento riparato.** `esultanza-152` chiamava sospesa la scivolata in ginocchio: misura il piede dalla radice, che lì scende sul prato. Filmata: le ginocchia toccano terra. Non è un difetto del gioco.

**Verdi.** molla-testa-3346, frustata-testa-3296, stacco-testa-3201, corsa-testa-3264, pallone-testa-3292, testa-fronte-1890, testa-scatti-3148, testa-area-2711, testa-angolo-2698, testa-distanza-2931, rincorsa-testa-2863, tiro-perso-3122, esultanza-152 (gol forzati, braccio verde: 14 su 14), test:logic, mappa-unica.

**Non girati.** testa-342, prestacco-422, angolo-117, testa-419, testa-569, salti-274, esultanza-152 per intero, gate completo, partita-vera, mappa intera.
