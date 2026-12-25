# Giro 2365 · PO-2592 · La barriera salta davvero

**Nota di versione:** sulle punizioni la barriera guarda il pallone, piega le gambe e salta al momento del calcio, ognuno coi suoi tempi.

## Segnalazione
Collaudo della 7.999.708, gi81 «Punizione, muro a 9 metri» riuscita: il pallone passa sopra, nessuno salta, uno è di spalle.

## Causa misurata
- Dal giro 1760 i quattro si alzavano di 0,45 u, ma tutti nello stesso fotogramma e nella posa ferma: gambe dritte e piedi piatti, statue sollevate.
- Il corpo disegnato di un compagno o avversario fermo non prende la direzione della figura di sotto: si gira solo camminando. Al calcio i quattro erano girati di 64, 74, 95 e 117 gradi rispetto al pallone.
- Non viene da un'unione recente: è così dal giro 1760.

## Correzione (src/12)
- `_uomo2365` / `_tempi2365`: per ogni uomo ritardo 0-0,07 s, piega di 0,13 s, volo con la gravità vera (0,38-0,48 u), arrivo ammortizzato.
- `_muro2365`: posa di gambe, busto e braccia (mani davanti al corpo o braccia incrociate) scritta subito prima del disegno e tolta dopo, come il 2325.
- Rotazione: di fronte al pallone dall'apertura della scena; ferma in aria; a terra si volta a seguirlo.
- Esiti, traiettorie e posizioni della barriera non cambiano. Rosso `__CPM_NO_G2365`.

## Prove
- `barriera-viva-2365` (nuovo, 32 s): verde giro 3-12 gradi, piega 0,22-0,25 u, salto 0,48-0,61 u, stacchi scalati di 0,10 s; rosso 64-117 gradi, nessuna piega, stacchi insieme.
- `barriera-salta-1760`: stesse soglie di quota; la cima del salto si cerca entro 0,6 s dal contatto (prima 0,45) e l'arrivo a 1,1 s, perché ora c'è la piega.
- Video: giri/giro2365/prima-dopo.mp4.

## Trovato e non toccato
- `scatto-1591` «non giudicato» già sulla 7.999.708 pulita: nella sua scena non c'è più il cambio di gesto.
- `barriera-area-1769`: tutti i casi verdi giusti; braccio rosso non passa su due casi (uno senza campioni, arbitro gi78 già lontano 4,4 u). Non verificato se fosse così anche prima.
- Verdi anche `consegna-1861`, `tiri-2189`, `sguardo-pallone-2325`, `portiere-punizione-1765`.
