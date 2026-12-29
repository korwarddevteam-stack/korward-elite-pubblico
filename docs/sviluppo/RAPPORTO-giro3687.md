# Giro 3687 · PO-3914 — chi tocca passa davanti

**Richiesta (Antonio 28/12):** «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

**Difetto.** Dal giro 3678 dietro la Home possono esserci due scene. Se se ne toccava una già pronta mentre l'altra si stava ancora montando, i pezzi della seconda (100-400 ms l'uno sul banco) entravano fra il tocco e il primo disegno di quella toccata.

**Correzione (`src/16`).** Il montaggio nascosto si ferma per 0,4 s dal tocco su un tasto e per 1,2 s da quando si apre una scena già pronta; poi riprende da dov'era. Vale solo se in quel momento ce n'è una pronta e un'altra a metà: la prima stesura fermava anche il resto e ritardava di 1,2 s il seguito nei trasferimenti con 2 GB; tolta prima di consegnare. Rosso `__CPM_NO_G3687`.

**Misure (banco, CPU x2, 4 GB, «Avvia Stagione» col campo del ritiro a metà, bracci in parallelo).** Dal dito al pullman, sette coppie: verde 0,69 · 0,80 · 0,72 · 0,68 · 0,79 · 0,81 · 0,69 s (media 0,74); rosso 1,12 · 1,16 · 1,12 · 0,77 · 1,44 · 0,78 · 1,16 s (media 1,08). Il campo del ritiro resta pronto dopo il pullman (0,32 s contro 0,38). Telefono vero non misurato.

**Guardiano.** `npm run tocco-davanti-3687` (caso di `pullman-3675.mjs`, prova P): pezzi nascosti passati davanti alla scena toccata, 0 col verde (13 fermati) e 10 col rosso; se il campo non era a metà è rosso.
**Cambio di misura in pullman-3675:** il tempo di A parte dal dito sul tasto; prima partiva dall'ordine della sonda e comprendeva l'attesa che il tasto fosse fermo. Tetto invariato (1,5 s). Per questo i numeri di A non si confrontano con quelli scritti prima del 3687.
