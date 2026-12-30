# Giro 3819 · PO-4046 — chi passeggia nel ritiro e il padre col bimbo

Richiesta di Antonio, 30/12 02:28 UTC: «Nelle scene del ritiro sembrano zombie, camminano spaesati. Brutta anche la passeggiata con il bimbo, innaturale».

## Cause misurate (sui corpi veri, ossa)
- **Ritiro, arrivo**: chi cammina teneva le mani in media a 0,10·H davanti al bacino (braccia in avanti, da zombie). L'applauso del giro 3751 (`batte:1`) faceva camminare 4 giocatori su 11 con le mani al petto. Il corpo era girato fino a ~15 gradi verso il vicino, con un'oscillazione: camminavano di sbieco («spaesati»).
- **Estate, passeggiata col figlio** (monti, lungomare): il padre faceva il passo lungo dell'adulto alla velocità del bambino (affondi lenti), mani avanti 0,09·H; il bimbo camminava davanti; nessuno dei due guardava l'altro (0% dei passi).

## Correzione (src/16)
- `_passeggio3819(walk,calm,s)`: braccia di chi passeggia = media della clip calma (`rohr-swaying-arms`) più l'oscillazione della camminata scalata (spalle 0,3, avambraccio 0,8·s). Usata con `_passoCorto3108` nel ritiro (`clipDi('walk')`) e per gli adulti nella passeggiata d'estate.
- Ritiro arrivo: chi cammina guarda i tifosi ma non applaude; il corpo va dove va il passo (sbandata 0,18 invece di 0,5-1).
- Estate col bimbo: il bimbo cammina al fianco del padre (lato lontano, mezzo passo avanti); a intervalli il padre abbassa lo sguardo sul bimbo e il bimbo lo alza sul padre.
- Rosso `window.__CPM_NO_G3819`.

## Misure (guardiano `npm run passeggio-3819`, due giri uguali)
| | verde | rosso |
|---|---|---|
| A ritiro arrivo, mani avanti | 0,025 | 0,097 |
| A mani al petto camminando | 0 | 4 |
| B padre, mani avanti | 0,012 | 0,090 |
| B padre guarda il bimbo | 48% | 0% |

Altri controlli verdi: ritiro-vivi-3751, estate-2951, ritiro-1905, braccia-vita-2570, check-src.

## Video
`/mnt/project-files/giri/3819/` (ritiro-arrivo-prima-dopo.mp4, estate-1-figlio5-prima-dopo.mp4 e i singoli). Sonda `tests/visual/filma-passi-3819.mjs` (CPM_VISTA=vicino).

## Restano
- La vista di profilo (`CPM_VISTA=lato`) finisce dietro la recinzione: non usata.
- Mano nella mano nella passeggiata d'estate non fatta (nell'addio c'è già).
- Nella passeggiata d'estate il bimbo che cammina ha la coda, quello in posa no: già così prima, da guardare.

## Seconda passata (30/12, dopo la nota del coordinatore «meno sbagliato, non ancora naturale»)

**Passeggiata col bimbo (estate, monti):**
- il bimbo piccolo (fino a 1,25 m) cammina **per mano** al fianco sinistro del padre, con la stessa presa dell'addio (`_filaGiu2150`/`_filaSu2150` + `tiene3389`, ripiego `mani2813`), alla distanza delle spalle dell'addio: niente piede del padre sul bimbo;
- **un gesto**: fra 1,5 e 2,9 s il bimbo indica il lago col braccio libero, il padre si gira a guardare e poi guarda lui e sorride (`sorride2570`);
- **stesso bimbo**: il figlio non prende piu' lo stile «coda» (`stile3460` scelto una volta in `bimbo2570`), quindi cammina e posa coi capelli corti;
- camera di tre quarti davanti, un poco piu' alta: il bimbo non resta dietro il padre e sparisce l'angolo nero del cielo.

**Ritiro, arrivo:**
- il mister e il preparatore aspettano **nel quadro** (prima erano alle spalle della camera); la camera sta dietro al mister, piu' bassa;
- **ognuno ha una meta**: chi scende dal pullman cammina verso il mister e si ferma a semicerchio davanti a lui, girato verso di lui (prima la fila sfilava accanto alla camera e usciva tagliata dal bordo);
- **zaino in spalla** a circa meta' dei giocatori (agganciato alla schiena), saluto con la mano a chi passa davanti al mister, a coppie si parlano (giro 3751).
- Le altre scene del ritiro le ho riguardate (mister, tifosi, tiri, partitella, scatti, stretching, riposo): li' ognuno ha gia' un compito; non ho toccato altro.

**Controlli:** `passeggio-3819` verde e rosso colto, ora controlla anche la **mano nella mano** (polso del padre entro 20 cm dalle nocche del bimbo per meta' dei passi: misurato 14 cm a presa chiusa) e lo sguardo in pianta (il viso si gira di almeno 25 gradi dalla parte del bimbo: col bimbo a 0,7 m la testa non piega di 48 gradi). Verdi: ritiro-vivi-3751, ritiro-1905 (nessun corpo tagliato in 8 scene x 5 momenti), estate-2951, mano-figlio-3389, aspetto-bimbi-3460, posa-bimbi-3461, check-src. `braccia-vita-2570` rosso sul **ristorante** (gomito destro della compagna 5-7 cm dentro la spalla a 4,7 s) **anche sulla base 42dceb7f** e una volta anche su marecoppia: scena non toccata, controllo al limite; da guardare a parte.

**Video:** /mnt/project-files/giri/3819/estate-1-figlio5-v2-prima-dopo.mp4 e ritiro-arrivo-v2-prima-dopo.mp4 (prima = `__CPM_NO_G3819`).

## Terza passata (30/12, note del coordinatore sulla v2)

- **Passeggiata, angolo nero**: la camera di tre quarti guardava oltre il bordo del piano del cielo (largo 190 a 104 di distanza). Con il giro acceso il cielo e' 2,6 volte piu' largo e la trama si ripete invece di stirarsi (monti e mare). Controllate tutte e sette le estati (mare, monti, lungomare, falo', gara, ruoli, sfida): nessun nero nella meta' alta dopo il caricamento (la notte del falo' e' il cielo di sera).
- **Ritiro, inquadratura**: camera vicina al gruppo (scheda del gioco 412x480, non tutto schermo: `CPM_ALTO=480` nella sonda), mister di quinta a mezzo busto sul bordo sinistro, dondolio della camera ridotto da 0,1 a 0,025 rad (`oscilla`).
- **Ritiro, volti**: due file sfalsate e larghe davanti al mister, il tuo giocatore al centro della prima fila, il preparatore al lato del semicerchio. Chi e' arrivato guarda il mister e si gira con calma; la testa gira al massimo a 180 gradi al secondo (cambiando sguardo dai tifosi al mister scattava di 10 gradi a fotogramma).
- **Controlli**: passeggio-3819, ritiro-1905 (il mister di quinta e' escluso dai tagli, segnato `quinta3819`), ritiro-vivi-3751 (scatto massimo della testa nell'arrivo 6,7 gradi), estate-2951 verdi.
- **Video**: giri/3819/estate-1-figlio5-v3-prima-dopo.mp4, ritiro-arrivo-v3-prima-dopo.mp4 (+ i due -v3-dopo).

## Quarta passata (30/12, Antonio 09:05 Roma: «Ok quella con il figlio. Il ritiro è ancora innaturale, si muovono in maniera strana come robot»)

Passeggiata col figlio APPROVATA. Nel ritiro, guardato fotogramma per fotogramma:
- da fermi quasi tutti avevano le **mani giunte al petto** (la clip `rohr-clapping-and-agree` a cui `calmo701` porta l'«idle» per meta' delle maglie): ora chi arriva sta in `idle` vero (75%) o dondola piano le braccia (25%), ognuno col suo tempo e la sua velocita';
- **sguardo fisso** sul mister per tutti: ora ognuno col suo ritmo (6-10 s) guarda il mister, poi il vicino (a volte gli parla, gesto piccolo 0,28: a 0,55 tre o quattro allargavano le braccia insieme), poi il pullman o i tifosi; il busto si sposta piano di qualche grado;
- **arrivo a piena velocita' e frenata secca**: nell'ultimo metro e mezzo il passo rallenta e si accorcia.
Guardiano `passeggio-3819` braccio A: anche chi e' fermo (almeno 3) non tiene le mani al petto. Verdi: passeggio-3819 (3 su 4: una volta il braccio B dell'estate e' uscito rosso senza che la riga si vedesse, poi tre verdi), ritiro-vivi-3751, ritiro-1905.
Video: giri/3819/ritiro-arrivo-v4-prima-dopo.mp4 (scheda del gioco 412x480).

## Quinta passata (30/12, Antonio 09:25 Roma: «migliora graficamente ed in maniera naturale tutte le scene del ritiro estivo, ad esempio in questa scena sembra che hanno le maglie stracciate e sono spaesati»)

La passeggiata col figlio (approvata) e' andata al treno da sola: /mnt/project-files/giri/3819/estate-sola-3819.patch (base 5295c43c).

Giro delle 10 pagine del ritiro filmate nella forma della scheda (412x480): corsa, coni, scatti, tiri, partitella, stretching, riposo, tifosi senza difetti evidenti; le peggiori l'arrivo e il discorso del mister.
- **Maglie «stracciate» = le cinghie dello zaino** (giro 3819b): scatole nere davanti al petto che entravano e uscivano dalla maglia col respiro. Le maglie delle altre pagine, guardate ingrandite, sono pulite. Ora chi porta la roba ha il **borsone del club in mano**: braccio che pende (omero e avambraccio girati verso il basso sulle ossa vere: copiare la posa «idle» lasciava il braccio aperto), manico nel palmo, e arrivato lo **posa davanti ai piedi** di traverso (di fianco finiva sui piedi del vicino a 55 cm). Il mister comincia a parlare al gruppo quando e' quasi tutto davanti a lui.
- **Discorso del mister**: la squadra a 2,55 e 3,55 m attorno a lui (era a 3,5 e 5 m, una fila sull'orizzonte), l'eroe in prima fila al centro, camera piu' vicina e piu' bassa.
LEZIONE: nei corpi CGTrader del ritiro le ossa giuste sono quelle di `_ossa23`; una clip suonata con un mixer nuovo sul corpo intero non da' la posa che si vede.
Guardiano `passeggio-3819` braccio A anche sui borsoni (manico al polso 100%, braccio giu' 100%, posati sul prato 100%, contro un piede 0%, zaini 0); rosso `__CPM_NO_G3819E` (zaino di prima, 2640 cinghie viste). Verdi: passeggio-3819, ritiro-1905, ritiro-vivi-3751, ritiro-pose-3337.
Video: giri/3819/ritiro-arrivo-v5-prima-dopo.mp4, ritiro-mister-v5-prima-dopo.mp4.

## Sesta passata (nota del coordinatore 30/12 09:09)

- Arrivo: ognuno posa il borsone dove capita (avanti 0,38-0,52, di lato 0,02-0,18, storto fino a ±37 gradi): non piu' una riga di borsoni attaccati. Contatto coi piedi 0% (passeggio-3819 verde).
- Discorso: camera piu' vicina (da 4,7 a 4,05 dietro al mister) e attorno i segni del ritiro: 8 coni, 6 palloni, cassa con 6 borracce, panca con un borsone. Il preparatore entra nel quadro (ritiro-1905 verde: nessun corpo tagliato).
- Spegnimento `__CPM_NO_G3819F` (torna alla quinta passata). Non fatto: borsone a spalla (le cinghie sul petto erano le «maglie stracciate»).
- Controlli: passeggio-3819 VERDE, ritiro-1905 VERDE, ritiro-vivi-3751 ok, ritiro-pose-3337 ok.
- Video: giri/3819/ritiro-arrivo-v6-prima-dopo.mp4, ritiro-mister-v6-prima-dopo.mp4.
- Tiri: camera da 26,5 a 24 dietro a chi calcia (a 22 tagliava i compagni sul bordo, ritiro-1905), palloni d'arredo sparsi (geometria loro, 20x14: pallone-ritiro-2286 conta solo quelli che si calciano), sacca con la rete, dischetti sull'arco, due borracce. tiratore-quadro-2290, pallone-ritiro-2286, ritiro-1905, ritiro-pose-3337 verdi. Video giri/3819/ritiro-tiri-v6-prima-dopo.mp4.

## Settima passata (Antonio 30/12 11:03 «Il mister barcolla senza senso» + nota del coordinatore 10:02)

- Mister: la clip da fermo spostava il bacino di 9 cm da un fianco all'altro ogni 2,6 s (misurato sul bacino, sonda di passaggio). Ora `fermoMister3819g`: idle al rallentatore 0,09 nell'arrivo e nel discorso, niente applauso a meta' discorso. Bacino: da 8,6 cm a meno di 1 cm in regime.
- Arrivo: il seme dei borsoni era `Z.r` (uguale per tutti): tutti posavano allo stesso modo. Ora seme per giocatore; uno su cinque tiene il borsone in mano, degli altri uno su tre davanti, gli altri dietro i talloni o di fianco per lungo. Contatto coi piedi 1%.
- Discorso: camera di quinta (il mister a sinistra del centro), preparatore tolto da questa pagina (copriva portiere o gruppo da ogni punto), cassa delle borracce accanto al mister, panca tolta.
- Tiri: camera a 24 e piu' bassa (1,75). Partitella: camera da 16,5 a 13,5, alta 3,5.
- Rosso __CPM_NO_G3819G. Controlli: passeggio-3819, ritiro-1905, ritiro-vivi-3751, ritiro-pose-3337, tiratore-quadro-2290, pallone-ritiro-2286 verdi.
- Video: giri/3819/ritiro-{arrivo,mister,tiri,partitella}-v7-prima-dopo.mp4.

## Ottava passata (Antonio 30/12 11:43 «Tutti ok tranne partitella, fanno una passeggiata»)

- Partitella (`partita2292`, rosso __CPM_NO_G3819H): era un torello su un cerchio che gira piano. Ora chi ha il pallone conduce verso la porticina avversaria scartando di lato e rallenta prima di passare; il piu' vicino degli avversari pressa (5,2 m/s, a 1 m dal pallone); i compagni si smarcano attorno al pallone con mete nuove ogni 1,1-1,9 s e uno alla volta scatta in profondita' (6 m/s); vicino alla porticina tornano a dare un appoggio dietro. Camera a 11,5 (era 13,5), piu' bassa, inseguimento piu' morbido.
- Misura (bacino, 14 s, 8 corpi): velocita' mediana 1,51 → 2,23 m/s; chi corre (>3 m/s) 1% → 26%; al passo 82% → 39%.
- Coni (rosso __CPM_NO_G3819G): camera da 19 a 13 m e piu' bassa. Lo stretching piu' vicino taglia il cerchio: lasciato com'era.
- Controlli: partitella-2292, ritiro-1905, ritiro-pose-3337 verdi; passo-ritiro-2343 partitella 1 partenza secca (soglia 3). passo-ritiro-2343 resta rosso sugli SCATTI («salto 0.33 m»): identico con __CPM_NO_G3819 (tutto il giro spento), quindi non viene da questo giro.
- Video: giri/3819/ritiro-partitella-v8-prima-dopo.mp4.
