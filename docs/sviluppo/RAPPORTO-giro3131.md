# Giro 3131 · PO-3358 — Il presidente ha viso, capelli e mani della sua figurina (cena del club e spogliatoio)

**Difetto.** Quando il presidente parla in piedi, alla cena del club (`DiscorsoStage2588`) e nello spogliatoio dopo una sconfitta (`Spogliatoio854`), un presidente castano usciva biondo e con il viso bianco.

**Causa.** Il presidente non aveva una taratura sua per la luce di quelle due scene: prendeva quella dell'eroe seduto in panca.

**Correzione** (`src/16`, solo tre terne di colore per ruolo, nessun programma grafico nuovo): chiave `sala2588` per la cena e voce `presidente` nello spogliatoio, per viso (`SPOG861.r`), chioma (`C2230`) e mani (`CORPO1879`). Rosso `__CPM_NO_G3131`.

**Misura** (distanza di colore, più bassa è meglio; i cinque volti che il gioco dà ai presidenti, tre nello spogliatoio)

| | senza correzione | con la correzione |
|---|---|---|
| capelli contro ritratto, cena | 19–44 | 1,2–4,0 |
| viso contro figurina, cena | 14–29 | 5,2–10,6 |
| capelli contro ritratto, spogliatoio | 17–40 | 1,0–5,1 |
| viso contro figurina, spogliatoio | 11–20 | 3,8–6,3 |

**Guardiano** `npm run presidente-cena-3131` (~3 minuti, verde e rosso insieme). Una prova non giudicata si rifà fino a due volte, scritto a schermo.
Durante la stesura è uscito rosso due volte per colpa sua: la prova del rosso sulle mani stava a cavallo della soglia (10,7 contro 11; ora il rosso si giudica su capelli e viso) e una testa non era ancora pronta al momento della misura.

**Controlli vicini:** presidente-2588, presidente-club-2620, viso-spogliatoio-2619, mappa-unica, check-src.
**Riparato** `viso-spogliatoio-2619`: leggeva il mister a un istante fisso e a volte il primo piano era già finito («non giudicato» tre volte su quattro, senza legame con questo giro). Ora legge da quando parla e tiene il fotogramma col viso più pieno; soglie invariate, due corse verdi su due col rosso confermato.

**Non girati:** gate, partita-vera, sentinelle, pelle-240, visi-spogliatoio-2939, memoria.
**Limite noto:** le mani del presidente numero 955 restano a 11 dal viso.

Foto: `giro3131/prima-dopo.jpg` (cena prima/dopo, spogliatoio prima/dopo).
