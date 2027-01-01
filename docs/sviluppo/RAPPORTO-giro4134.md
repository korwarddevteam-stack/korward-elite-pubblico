# Giro 4134 · PO-4361 · Tre feste nuove nello spogliatoio

> SUPERATO dal giro 4135: i balli sono stati bocciati da Antonio e tolti dal codice.

Richiesta di Antonio, 1/1/2027: «Ripetitiva la scena del secchio in testa. Genera nuovi festeggiamenti negli spogliatoi».

**Le feste.** «balletto» (la squadra balla la stessa mossa, chi ha segnato davanti), «twist» (il mister balla in mezzo, la squadra batte il tempo), «assolo» (chi ha segnato balla, il cerchio batte il tempo).

**Movimenti.** Registrati da persone vere, archivio CMU: soggetto 143 scena 34, soggetto 141 scena 12, soggetto 93 scena 03. File `assets/mocap-cmu/spogliatoio.glb` (57 KB) SOLO nel repo privato degli asset; si scarica solo quando tocca a una di queste feste. Se manca, si fa il «cerchio». Script `tools/mocap-4063/spog.py`.

**Codice** (src/16). `BALLI4134`, `_clip4134` (la ripresa diventa una clip sulle ossa di quel corpo), `fes34`, camere e testi. Rosso `__CPM_NO_G4134`: le tre non escono. Nessun campo nel salvataggio.

**Guardiano** `npm run feste-nuove-4134`: chi balla, mani e gomiti lontani dal busto degli altri, nessun braccio teso in alto davanti, piedi a terra, ripiego, rotazione verde e rossa. Sonda `film-4134.mjs`.

**Scartato.** La «macarena» (143_35): braccia tese in avanti coi palmi in giù.

## Seconda stesura (1/1/2027 sera)

Antonio: «Migliora i balletti, sembrano schizofrenici. Devono essere più curati».

- **Causa misurata**: nella ripresa del ballo di gruppo (143_34) i colpi di mano cadono ogni 0,15 s e una frase di otto battiti dura 2,28 s; la musica della festa (120 e 124 battiti al minuto) la vuole in 4 s. Si ballava a 1,75 volte il tempo, con la clip a 24-30 fotogrammi al secondo, giri corti ripetuti e compagni sfasati. Il passo del marcatore (93_03) andava a 1,5 volte.
- **Correzione**: `tools/mocap-4063/spog.py` legge la ripresa a 120 fotogrammi al secondo, la liscia e la porta a velocità costante su 120 battiti (ballo 4 s = 8 battiti; passo del marcatore 2 s = 4 battiti), clip a 60 al secondo. `TEMPO4134` (src/16) tiene tutti sullo stesso istante e sul battito vero della canzone (`AudioMgr.battuta882`, src/09), correggendo al massimo del 6 %. Mani del cerchio e del mister sul battito. Una ripresa sola per tutto il ballo, senza stacchi.
- **Tolto** il ballo del mister (twist): a tempo giusto restava troppo fitto.
- **Misure** (`feste-nuove-4134`, controllo nuovo 6): scatto massimo di una mano fra due fotogrammi 1,0 m/s (ballo di squadra) e 2,15 (marcatore), limite 2,2; con le clip di prima 3,04 e 3,4, rosso. Movimento dell'immagine a 30 fotogrammi al secondo senza picchi durante il ballo.
- Non confermato qui: l'aggancio alla musica con l'audio vero (sul banco l'audio è spento); si sente nel gioco.
