# Giro 1733 · PO-1960 — Fumo colorato e torce dei telefoni

**Prima:** all'ingresso 8-14 macchie tonde quasi bianche, un disegno l'una; dopo un gol niente fumo; nel finale nessuna luce sugli spalti.
**Ora:**
- **Fumo:** colonne con la grana nei due colori del club, con la fiammella alla base, che si allargano col vento. All'ingresso delle gare che contano (5 fonti) si dirada quando si alzano i cartoncini, così il disegno si legge. Dopo un gol, per 11 s, nella sola curva di chi ha segnato (2 fonti nelle gare normali, 5 in quelle che contano).
- **Torce:** di notte, dall'80', un tifoso su sei alza il telefono acceso e lo muove piano. Sono sui posti veri della folla.

**Costo:** un disegno solo per il fumo di tutto lo stadio (prima fino a 28) e uno per le torce, zero da spenti. `effetto1632('caro')`, quando arriva, dimezza gli sbuffi.
**Dove:** `fumo1733`, `torce1733` (src/11), `_f1733` (src/12). Interruttore `__CPM_NO_G1733`.
**Guardiano:** `npm run fumo-1733`: lo stesso istante disegnato con e senza il pezzo. Fumo 3,3 % dei pixel, torce 2,6 %, un disegno ciascuno, 1.776 torce di notte e 0 di giorno. Rosso visto.
**Confine:** flash, coriandoli e luci del gol restano al thread degli highlights.
