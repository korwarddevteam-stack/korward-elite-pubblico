# Giro 3695 · PO-3922 · La presentazione al club nuovo resta pronta

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Causa.** Robot, fine prestito, CPU x2: sala stampa e ufficio del mister sono pronti; arriva la scelta della settimana e butta la scena più vecchia, cioè la sala. La presentazione al club nuovo si apre 5 s dopo, fredda: 5,2 s. Lo stesso con un impegno: 3,6 s.

**Correzione** (src/16, `_cede3695`). Se la sala è quella della presentazione cede l'ufficio, che si rimonta sotto l'intervista mentre la si guarda (`_segue3656`) e può restare in fila fino a 3 minuti. La sala della conferenza prima della partita cede come prima. Sotto 6 GB il posto è uno solo e non cambia niente.

**Rosso** `__CPM_NO_G3695`. **Guardiano** `npm run pronta-3695` (casi A, U, B; il rosso boccia A e U).

**Visto dal vivo.** Nel robot (save-1537-offerta) all'arrivo della scelta cede l'ufficio e la sala resta pronta. L'apertura dell'intervista dopo quel punto il robot non l'ha rigiocata: a caso ha preso altre strade; la prova che si apre pronta è il caso U.

**Aperto.** `pronta-3489`, braccio rosso del caso K: 2 volte su 10 il tasto «Vai nello spogliatoio» non si è potuto toccare per 20 s (sulla versione senza questo giro 0 su 5). Causa non trovata: nelle ripetizioni col messaggio intero non è più successo. Il verde passa. Il codice nuovo in quel caso non entra (serve la sala della presentazione pronta insieme all'ufficio).
