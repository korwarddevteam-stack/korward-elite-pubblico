# Giro 2543 (PO-2770) · Il tiro del compagno non rallenta più a metà strada

**Nota di versione:** quando segna o tira un compagno, il pallone viaggia a velocità costante e dritto verso la porta, invece di partire velocissimo e arrivare piano.

- **Da dove viene:** caccia larga al pallone su semi mai usati (`tests/visual/caccia-2543.mjs`), 48 azioni vere di tipo diverso. Era il difetto più frequente.
- **Causa misurata:** il volo si avvicinava alla porta di una quota fissa per fotogramma: 48 u/s alla partenza, 15 u/s all'arrivo.
- **Correzione** (`src/12`, rosso `__CPM_NO_G2543`): strada divisa per il tempo del volo. Mira e tuffo del portiere restano quelli del giro 2405; il tempo del tuffo segue il volo nuovo.
- **Misura:** minima/massima nei 14 fotogrammi dopo il calcio 0,96 (prima 0,29).
- **Guardiano:** `pallone-naturale-2543`, parte A. Riparato anche `tiro-compagno-1888` (non conta il rimbalzo sulla parata).
