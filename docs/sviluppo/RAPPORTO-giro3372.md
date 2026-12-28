# Giro 3372 · PO-3599 · I pantaloni della tuta dei club in nero

**Difetto:** coi club dal primo colore quasi nero (FC Tyneside, FC Frankfurt, FC Rennese, FC Panteras) i pantaloni della tuta erano una sagoma nera piatta, sotto una felpa che invece si legge. Il colore dei pantaloni è quello del club scurito del 70%: col nero restava 14 su 255. La felpa scura viene già schiarita, i pantaloni no.

**Correzione:** `_panta3372` in `src/12`. Sotto 38 su 255 il canale più forte sale a 38 verso un grigio come quello della felpa. Vale ovunque si veste la tuta del club (scene e panchina). Solo un colore: nessun disegno, trama o attesa in più. Rosso `__CPM_NO_G3372`.

**Misura** (`npm run pantaloni-neri-3372`, fotogramma disegnato, lungo le cosce dell'eroe, 0-255):

| scena, club | mediana prima | dopo | pieghe prima | dopo |
|---|---|---|---|---|
| beneficenza, nero | 17 | 33 | 5 | 8 |
| ospedale, nero | 16 | 32 | 5 | 9 |
| ospedale, rosso (non deve cambiare) | 59 | 59 | 14 | 14 |

**Controlli:** pantaloni-neri-3372, mappa-unica, pantaloni-tuta-2858, riga-tuta-2861, tuta-2091, inguine-3287, seduti-2902, manica-tuta-3307, stessa-tuta-3332, fisio-fianco-3362 verdi. mister-tuta rosso sul punto M (una mappa del busto a 1024), già rosso sulla base prima di questo giro. Non girati: gate, partita-vera, sentinelle.
