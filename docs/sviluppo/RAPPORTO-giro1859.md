# Giro 1859 / PO-2086: chi tira da lontano non esce dall'inquadratura

**Nota di versione:** nei tiri da lontano e dalla fascia chi ha calciato resta sempre nell'inquadratura.

- **Misura** (gi55 «Mezza rovesciata», telefono 384x758, camera del fotogramma disegnato): dopo il calcio chi tira finiva a -1,22 del mezzo quadro, fuori per 32-36 fotogrammi, mentre la regia da sola lo teneva a -0,6.
- **Causa:** la chiusura del giro 1703 vuole insieme giocatore, pallone e porta. Se non ci stanno neanche allargando di 1,4 volte, la parte in eccesso si divideva fra i due bordi.
- **Correzione** (`src/12`, dopo il blocco 1703): se il giocatore supera 0,85 la camera gira attorno alla verticale quanto basta. Può uscire un pezzo di porta. Rosso `__CPM_NO_G1859`.
- **Guardiano:** `npm run quadro-1859` (fuori 0-1 fotogrammi col verde, 34 col rosso).
- Il fotogramma residuo è quello del calcio, col punto a 1,00.
