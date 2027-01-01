# Giro 4134 · PO-4361 · Tre feste nuove nello spogliatoio

Richiesta di Antonio, 1/1/2027: «Ripetitiva la scena del secchio in testa. Genera nuovi festeggiamenti negli spogliatoi».

**Le feste.** «balletto» (la squadra balla la stessa mossa, chi ha segnato davanti), «twist» (il mister balla in mezzo, la squadra batte il tempo), «assolo» (chi ha segnato balla, il cerchio batte il tempo).

**Movimenti.** Registrati da persone vere, archivio CMU: soggetto 143 scena 34, soggetto 141 scena 12, soggetto 93 scena 03. File `assets/mocap-cmu/spogliatoio.glb` (57 KB) SOLO nel repo privato degli asset; si scarica solo quando tocca a una di queste feste. Se manca, si fa il «cerchio». Script `tools/mocap-4063/spog.py`.

**Codice** (src/16). `BALLI4134`, `_clip4134` (la ripresa diventa una clip sulle ossa di quel corpo), `fes34`, camere e testi. Rosso `__CPM_NO_G4134`: le tre non escono. Nessun campo nel salvataggio.

**Guardiano** `npm run feste-nuove-4134`: chi balla, mani e gomiti lontani dal busto degli altri, nessun braccio teso in alto davanti, piedi a terra, ripiego, rotazione verde e rossa. Sonda `film-4134.mjs`.

**Scartato.** La «macarena» (143_35): braccia tese in avanti coi palmi in giù.
