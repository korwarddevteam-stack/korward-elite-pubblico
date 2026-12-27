# Giro 3257 · PO-3484 — Il murale ha i tifosi pronti prima di aprirsi

Richieste: Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!» e 27/12 «ottimizza le prestazioni di
caricamento delle scene 3D, ci vuole un pò prima che compaiano».

La prima stesura (commit 1f90599e8) faceva aspettare al velo tutti i visi vicini: murale da 17 a 25 s. Fermata dal
coordinatore e sostituita da questa: l'attesa non si allunga, i visi si preparano prima.

## Causa

I cinque tifosi del murale stavano nella lista della Home dopo i compagni in campo, e l'invito, che si legge per
qualche secondo prima della scena, non preparava niente.

## Correzione (`src/16`, `src/18`), rosso `__CPM_NO_G3257`

1. Mentre l'invito è sullo schermo i volti di eroe e tifosi vanno in fila davanti a quelli della Home.
2. Nella lista della Home (popolarità da 50 in su, murale mai visto) vengono prima dei compagni.
3. La proroga del velo del giro 3227 conta dal momento in cui la scena è coperta: 20 s in tutto, non dall'arrivo dei
   corpi. È scritto nel codice; nessuna prova di questo giro ha raggiunto quel limite.

## Prima e dopo (sito `dist-web`, Home 20 s, processore x2, due bracci insieme)

| tempo per preparare | prima | dopo |
|---|---|---|
| 6 s di invito (due prove) | 16,6 e 16,3 s, 3 visi provvisori | 17,5 e 17,4 s, 0 e 1 |
| 20 s | 17,2 s, 3 visi provvisori | 9,8 s, 0 |

Chi risponde all'invito in pochi secondi su un telefono lento, coi tifosi non ancora preparati dalla Home, può vedere
ancora un viso arrivare dopo. Con 6 s d'invito l'apertura è circa 1 s più tarda. Tempi del banco, non del telefono di Antonio.

Autografi: nel gioco i tifosi li prepara già la Home (giro 2715); la sonda usa un club di prova e misura il caso peggiore.
Lì il comportamento resta quello di prima.

## Controlli

Nuovo `npm run murale-pronto-3257` (circa 30 s, verde e rosso). Il collegamento dell'invito è giudicato nel sorgente, non giocando la carriera.
Verdi: volti-casa-3013, volti-altri-3116, mappa-unica, career-invariants, save-compat. viso-sempre-3227 (infermeria, zona mista)
e chi-conta-3228 rossi con altre prove in corsa, verdi da soli.
Non girati: gate, partita-vera, sentinelle, memoria, career-critical, spalle-146, pelle-240.
