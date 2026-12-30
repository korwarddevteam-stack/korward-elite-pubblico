# Giro 3874 (PO-4101) — Il controllo sul tiro del compagno murato torna a riconoscere il difetto

**Richiesta** (thread «Risolvere definitivamente le braccia storte», 30/12): il braccio rosso di `muro-compagno-3832` non separa, 1,61 u invece di almeno 3.

**Causa.** Il giro 3846 mette, dopo tutte le spinte, un tetto alla velocita' di chi ha murato finche' e' a terra. Col 3832 spento il corpo scorre ancora, ma piano: 1,1-1,6 u invece di 4,4-5,0 (misurato: 7 prove senza il 3846, 4 con).

**Correzione** (solo controllo, il gioco non cambia). `muro-compagno-3832.mjs` spegne il 3846 nei due bracci: giudica solo il 3832. Soglie uguali. Il comportamento col 3846 acceso lo giudica `muro-aggira-3846`.

**Misura.** Sul ramo o36jtm (col 3846), due volte: verde 0,09 u, rosso 4,95 u. Sul ramo soxrmh: verde 0,46, rosso 4,41.

**Guardiano.** `npm run muro-compagno-3832` (~60 s).

**Non girati.** Gate completo, partita-vera, career-critical (nessun file di gioco toccato).
