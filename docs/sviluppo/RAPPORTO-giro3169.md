# Giro 3169 (PO-3396): segna il compagno scritto sul riquadro

**Difetto 1** (partita vera, seme 422, sesto momento, 87'): Wright riceveva a 31 u dalla porta e serviva Olivares, che segnava. Riquadro e cronaca dicevano Wright.
**Correzione** (`src/12-three-match-view.jsx`, consegna `assist_recv`): sul gol chi riceve lontano porta avanti il pallone fino a 22 (tetto 4,2 s) e tira lui. Scarico sulla fascia e occasione sprecata restano come prima.
**Misura**: ricezione-rete 17 campioni contro 21, l'azione dura circa 0,8 s in meno; tira lo stesso corpo che ha ricevuto.

**Difetto 2** (banco gi108, appoggio di testa): il portiere si tuffava sul passaggio dell'eroe ed era a terra quando il compagno tirava. Ora si tuffa sul tiro (57 campioni di tuffo anticipato, ora 0). Rosso `__CPM_NO_G3169B`.

**Guardiano**: `npm run marcatore-vero-3169` (rosso `__CPM_NO_G3169`).
**Prove verdi**: gira-pallone-2934, compagno-1807, gol-compagno-2779, assist-marcatore-3166, tiro-compagno-2721.
**Adattati** (3169 spento nei due bracci, giudicano la seconda consegna): consegna-1892, consegna-2140, area-1894.
**Rossi gia' prima, verificati sul build precedente**: area-1894 (gi29 da 29 u), testa-lontana-2966 (il seme 910 non da' piu' la scena).

Esito e probabilita' invariati. Non girati: mappa intera e catena notte.
