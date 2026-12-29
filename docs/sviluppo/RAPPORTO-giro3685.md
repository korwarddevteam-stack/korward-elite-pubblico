# Giro 3685 · PO-3912 · La presentazione in sala stampa e' pronta anche senza partita

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto (trovato dal robot, trasferimento in una settimana senza gara).** Arrivati in un club nuovo la Home propone «Vai in sala stampa». La sala si preparava dietro la Home solo se in quella settimana c'era una partita da giocare e non si era squalificati: la regola della presentazione stava dopo i controlli sulla partita, che le servono solo per le interviste prima della gara.

**Correzione (src/18, `sta3505Ref`).** La presentazione si guarda prima della partita. Restano le altre condizioni (infortunio, Nazionale, altra intervista aperta). Interruttore del rosso: `window.__CPM_NO_G3685`.

**Misura (banco, processore x2, due pagine insieme; telefono vero non misurato).** Dal tocco alla sala visibile: 7,9 s prima, 0,35 s dopo, sia da squalificato sia senza gara. La sala e' pronta in circa 8 s di Home: chi tocca prima aspetta il resto.

**Guardiano.** `npm run presentazione-sala-3685`: verde, poi rosso che deve bocciare i quattro controlli.

**Provato e scartato nello stesso giro.** Non vestire il corpo nascosto che guida i bambini (ospedale, scuola, accademia): 63 ms in tutto sul banco, nessun guadagno visibile.

**Girati:** presentazione-sala-3685, apertura-stampa-3655, pronta-3464, pronta-3505, pronta-3506, pronta-3595, pronta-3548, design-system, test:logic, mappa-unica: verdi. **Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
