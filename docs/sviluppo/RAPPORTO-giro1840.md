# Giro 1840 · PO-2067 — Tornati nella carriera, la partita non resta in memoria

**Difetto.** Dopo il fischio finale la scena 3D restava viva fino alla partita successiva: 317 MB occupati nella carriera (non cresceva, ma su un telefono pesa).

**Causa (misurata sulla pagina del giocatore, togliendo gli agganci uno alla volta).** Due specie di riferimenti su `window`: il gestore dei livelli di dettaglio dei corpi (`__CPM_CGTRADER_LOD_RUNTIME`, codice del gioco) e le funzioni di misura che la vista della partita crea anche fuori dal banco. Togliere solo le funzioni non bastava.

**Correzione.** Allo smontaggio della vista 3D (src/12) il gestore si toglie sempre; le funzioni nate con quella partita si tolgono solo nel gioco vero (sul banco le sonde le leggono dopo il fischio). Restano quelle di LiveMatch, ancora aperto per le schermate di fine gara. Rosso `__CPM_NO_G1840`.

**Prove (pagina senza `?cpmtest=1`).**
- `memoria-vera-1840` (nuovo): due partite, 1 scena in campo e 0 dopo; 111 e 125 MB nella carriera. Col rosso: 1 scena rimasta, 317 MB.
- Una partita intera a 2× fino a «Fischio finale»: la schermata di fine gara compare, nessun errore di pagina, 0 scene e 112 MB dopo.
- Non girati qui: gate, partita-vera, sentinelle (li gira il treno).

**Nota per chi aggiunge un aggancio `window.__CPM_*` nella vista della partita:** se è un oggetto (non una funzione) che tiene la scena, va tolto a mano allo smontaggio; il guardiano lo vede.
