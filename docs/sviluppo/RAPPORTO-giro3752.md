# Giro 3752 · PO-3979 — L'intervista subito dopo «Avanza Settimana» si apre pronta

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Trovato** col robot che gioca una carriera (telefono finto da 4 GB, processore a metà): toccando «Avanza Settimana» l'intervista nella zona mista si apriva fredda, 2,45 s, dopo che la Home era rimasta ferma undici secondi senza preparare niente.

**Causa.** L'intervista si sorteggia quando la settimana comincia e si prepara guardando la Home (giro 3524). Ma dal giro 2391 la settimana nuova si vive da sola nello stesso tocco: fra sorteggio e intervista passano 0,7 s.

**Correzione** (src/18). A settimana vissuta e senza partita da giocare si sorteggia già l'intervista della settimana dopo, con le stesse probabilità; se esce, la zona mista si monta dietro la Home e resta la stessa quando la settimana cambia. In più, riaprendo il gioco a settimana già vissuta non si prepara un'intervista che non può più arrivare.

**Guardiano** `npm run avanza-intervista-3752`, processore a metà: prima 3,9 s (rosso `__CPM_NO_G3752`), dopo 0,3-0,5 s; un montaggio solo; se il sorteggio dice no, nessuna stanza.

**Limite.** Chi tocca «Avanza Settimana» nei primi secondi di Home trova la scena a metà, come per le altre. Telefono vero non misurato.

**Verdi:** avanza-intervista-3752, pronta-3524, pronta-3561, zona-ufficio-3714, sala-zona-3713, una-alla-volta-3598, pronta-3695, sala-chiave-3742, cena-prima-3715, cena-gala-3689, mister-cerca-3743, sorteggio-pronto-3744, due-scene-3678, design-system, test:logic, mappa-unica. Non girati: gate, partita-vera, sentinelle, career-critical (al treno).
