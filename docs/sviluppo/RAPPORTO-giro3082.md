# Giro 3082 · PO-3309 — il testo del programma a un byte per carattere

**Cosa cambia per chi gioca:** circa 11 MB di memoria in meno per tutta la sessione, sul sito e nell'app. Niente di diverso a schermo.

**Causa misurata** (istantanea della memoria dopo due partite): la voce singola piu' grande era il sorgente del programma. Il motore lo tiene
a un byte per carattere solo se nessun carattere supera 255; emoji, trattini lunghi e frecce (17.820 unita' nel gioco, una sola nelle
librerie) lo facevano passare a due byte per tutti.

**Correzione:** `tools/build-dist.mjs`, `unByte3082`: nella build (sito e store) quei caratteri diventano `\uXXXX`. Il sorgente non si tocca.

| Sito costruito, Home, due giri per braccio | prima | dopo |
|---|---|---|
| testo del programma in memoria | 21,5 MB | 10,9 MB |
| istantanea intera | 32,8 MB | 22,1 MB |
| avvio | 417 / 502 ms | 447 / 483 ms |
| sul filo (gzip) | 3.159 KB | 3.157 KB |

**Guardiano:** `npm run un-byte-3082` (senza browser, ~1 min 45): nessun carattere oltre 255, stessi valori e stessi nodi uno per uno
(1,4 milioni di valori nel gioco). Rosso `CPM_ROSSO3082=1`. Ritirata `CPM_NO_G3082=1`.

**Non misurato:** il telefono vero. Non girati: gate completo, partita-vera, career-critical (il codice di gioco non cambia).
