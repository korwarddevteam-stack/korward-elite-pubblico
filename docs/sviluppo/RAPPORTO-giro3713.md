# Giro 3713 · PO-3940 — Nel club nuovo la sala stampa passa davanti all'intervista della settimana

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi».

**Trovato** dal robot al ritmo di una persona (un tocco ogni 2,5 s, telefono finto da 2 GB, processore a metà, `carriera-2483`): dopo un trasferimento «Vai in sala stampa» si apriva in 3,9 s.
**Causa**: coi telefoni da 2-3 GB può restare pronta una scena sola. Si montava prima l'intervista della settimana, che arriva solo vivendo la settimana, e la sala, che ha il suo tasto in Home, restava in fila per sempre.
**Correzione** (src/16, `_zona3713`): per il primo minuto e mezzo nel club nuovo, se il posto è dell'intervista, la sala lo prende. Dopo resta come prima, così chi lascia lì la presentazione ritrova l'intervista pronta.
**Misura** (`sala-zona-3713`, 2 GB, CPU x2): dal tocco alla sala 5,37 s prima, 0,43 s dopo; pronta in 8,6 s di Home.
**Guardiano**: `npm run sala-zona-3713` (presentazione-sala-3685 con CPM_CASO=zona), rosso `__CPM_NO_G3713`, riga src/16 della mappa.
**Verdi**: sala-zona-3713, presentazione-sala-3685, sala-fila-3711, pronta-3524, pronta-3505, pronta-3506, pronta-3547, poca-memoria-3658 (il braccio rosso era andato in tempo scaduto con due browser; da solo passa), design-system, test:logic, mappa-unica. **Non girati**: gate, partita-vera, sentinelle.
**Resta**, stesso robot: con 2 GB, saltando subito il pullman, il campo del ritiro ha aspettato 7,1 s (si comincia a montare solo quando il pullman si vede: un posto solo).
