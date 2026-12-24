# Giro 1670 (PO-1897) — I tifosi sugli spalti

Richiesta di Antonio (23/12/2026): «Migliora la grafica degli stadi».

**Prima.** La curva era un tappeto di un solo colore: stessa maglia per tutti, stessa posa, nessuna ombra fra le file, bandiere a rombo.

**Adesso** (`src/11`, folla 3D a spicchi, stessi posti e stesse uniform):
- otto modi di vestire (maglia, fascia sul petto, righe, bianca col centro in colore, giacca aperta, felpa scura, piumino, camicia);
- pose da fermo diverse (braccia conserte, in tasca, pugno alzato), larghezza del corpo che varia, spalle vere;
- ombra della fila davanti e sotto il mento, file alte appena più scure;
- bandiere rettangolari a bande, sciarpe a righe, ombrelli a spicchi con la pioggia.

**Misure** (`npm run folla-1670`, moderno_it 50.000, camera dalla tribuna): contrasto locale 34,4 contro 25,3 · triangoli per tifoso 77,5 = 77,5 ·
24 disegni = 24 · otto vestiti tutti oltre il 2%. Fotogramma intero su comunale e vela, giorno e notte con pioggia: disegni e triangoli uguali a ±1.

**Spegnere:** `__CPM_NO_G1670`. **Guardiano:** `folla-1670` (riga `src/11` della MAPPA), rosso con `CPM_ROSSO=1`.

**Rigirati verdi:** folla-499, folla-1312, stadi-1239, serata-314, stadi-071, mappa-unica.
**Non girati:** le 17 sentinelle e il resto della riga `src/11` (al treno); fluidità su telefono vero; la forma «sagome» non cambia.
Foto (`tests/visual/foto-1670.mjs`): `giri/grafica-stadi/giro1670-tifosi-prima-dopo.jpg` nei file di progetto.
