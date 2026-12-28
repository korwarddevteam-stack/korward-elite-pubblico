# Giro 3373 · PO-3600 · La targa del pullman della parata

**Difetto:** la scritta della targa era spostata a destra, sopra il bordo blu, e tagliata in alto. L'ha introdotto il mio giro 3352: con lo stemma vero sul muso il disegno dello stemma si chiude da sé e la targa, disegnata dopo, non ereditava più l'allineamento al centro. Valeva per ogni club con lo stemma.

**Correzione:** la targa imposta da sé il proprio allineamento (`src/16`, muso del pullman). Rosso `__CPM_NO_G3373`. Ricontrollati gli altri sei posti dove le scene disegnano lo stemma vero: le scritte che seguono impostano già il loro allineamento.

**Misura** (`npm run targa-parata-3373`, punti della trama, targa larga 152):

| club | fuori centro prima | dopo | liberi sul lato prima | dopo |
|---|---|---|---|---|
| Tyneside | 34 | 0,5 | 8 | 23 |
| Bergamo | 34 | 0,5 | 9 | 24 |
| Manchester | 35,5 | 0 | 6 | 22 |

**Controlli:** targa-parata-3373, mappa-unica, stemma-scene-3354, parata-bus-2625, capelli-copia-3231 verdi; guardata anche la foto della scena. Non girati: gate, partita-vera, sentinelle.
