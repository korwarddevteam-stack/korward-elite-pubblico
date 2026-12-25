# Giro 2027 · PO-2254 · Il portiere battuto va dalla parte del pallone, in ritardo

Richiesta: Antonio 23/12 «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri»; 24/12 «Spingi».

- **Difetto misurato:** Sui gol 3 portieri su 10 filmati si buttavano dalla parte opposta senza motivo (il tuffo accorciato del giro 702 non trovava un punto credibile e ripiegava sullo «spiazzato»).
- **Correzione (src/12):** Se il pallone passa ad almeno 1 u da lui resta in caricamento finche' il pallone non e' passato, poi si tuffa corto dalla sua parte (stato «tardi», blocco 702 e gemello nella guida). Lo «spiazzato» resta solo quando il pallone gli passa addosso.
- **Misura:** Lato del tuffo rispetto al pallone: +0,62 u (prima -0,35/-0,68). Pallone sempre a piu' di 0,9 u dalle mani.
- **Guardiano:** `npm run battuto-2027`; rosso `__CPM_NO_G2027`.
- **Invariati:** esiti, probabilita', salvataggi. Non provato sul telefono.
