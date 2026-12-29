# Giro 3753 · PO-3980 — Nel club nuovo il pullman del ritiro passa davanti alla sala stampa

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Trovato** col robot (4 GB, processore a metà, dalla Primavera al primo club da professionista): scelta l'estate e toccato «Avvia Stagione», il pullman si apriva freddo e il campo del ritiro arrivava dopo 8,6 s.

**Causa.** Le scene si montano una alla volta. In fila c'erano la sala stampa della presentazione, che si vede giorni dopo, e il pullman, che è il prossimo tocco: partiva prima la sala.

**Correzione** (src/16). Finché il pullman o il campo del ritiro sono in fila la sala stampa aspetta; parte subito dopo.

**Guardiano** `npm run ritiro-sala-3753`: rimette la fila com'era in partita e tocca dopo 2,5 s. Dal tocco al pullman: prima 4,4-7,3 s (rosso `__CPM_NO_G3753`), dopo 1,2 s; dietro si monta il pullman e non la sala.

**Verdi:** pullman-3675, pullman-3686, sala-fila-3711, presentazione-sala-3685, sala-zona-3713, sala-chiave-3742, apertura-stampa-3655, serata-scelta-3712, tocco-davanti-3687, due-scene-3678, pronta-3504, pronta-3506, design-system, test:logic, mappa-unica.

**Limite.** Se tocchi prima che il pullman sia pronto resta l'attesa del pezzo che manca. Telefono vero non misurato.
