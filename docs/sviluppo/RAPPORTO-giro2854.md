# Giro 2854 (PO-3081): la cucitura del giubbotto è dritta e sfuma

**Difetto.** Sulla schiena del giornalista in zona mista (e di ogni tifoso in giubbotto) una riga scura a denti di sega, che finiva di colpo a metà e mancava al centro.
**Causa.** In `strati1902` (src/12) la cucitura del giubbotto era un sì/no per punto: la sfumatura dei bordi del giro 1106 vuole una distanza. Il vuoto al centro era l'apertura davanti, applicata anche dietro.
**Correzione.** La riga è una distanza dal bordo, intera sulla schiena, più leggera e più sottile verso l'ascella. Nessun programma né disegno in più. Rosso `__CPM_NO_G2854`.
**Misura.** Punto più debole a metà schiena 0,02 → 0,27; salto massimo in 8 pixel 0,37 → 0,12-0,15.
**Guardiano** `npm run giubbotto-cucitura-2854` (~1 min), nella mappa.
**Verdi:** giubbotto-cucitura-2854, zona-mista-2048 (coi due bracci), viso-zona-2665, abito-573, mister-tuta, maniche-2014, autografi-gemelli-2621, mappa-unica.
**Non girati:** gate completo, partita-vera, sentinelle, persone-1902 (lento).
**Resta.** Tratteggio scuro sottile lungo le cuciture (spalla davanti, fianco), visibile solo da vicino.
