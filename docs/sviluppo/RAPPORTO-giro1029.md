# Giro 1029 · PO-1219 — scene 3D credibili, badando a memoria e prestazioni

Base: main 7.999.381. Ramo `claude/project-thread-1t6etu`. Highlights esclusi (giro 1022), scambio maglia escluso (giro 1031).

## Passo 1 · censimento (sonda `npm run censimento-1029`, 412x915, corpi accesi, una pagina nuova per scena)

Costo misurato sul banco software (fotogrammi al secondo utili solo per confronto fra scene, non sono numeri da telefono).

| Scena | Oggetti | Corpi (maglie con ossa) | Mappe vive | Mpx di mappe | Triangoli | fps banco | Difetti visti |
|---|---|---|---|---|---|---|---|
| Parata del pullman | 7.188 | 560 | 500 | 34,9 | 374.520 | 6,3 | la piu' pesante di tutte; squadra minuscola sul tetto, citta' a scatole, tifosi quasi fuori quadro |
| Autografi | 854 | 63 | 131 | 43,0 | 111.557 | 7,0 | capelli 2048 duplicati (corretto, pezzo 1); tifosi tutti nella stessa posa d'applauso |
| Firma | 337 | 14 | 43 | 7,1 | 25.443 | 6,7 | primo piano della mano enorme, dita deformate |
| Presentazione | 682 | 28 | 44 | 13,6 | 155.596 | 12,3 | folla a sagome pixelate da vicino |
| Spogliatoio | 728 | 49 | 84 | 16,2 | 85.791 | 13,3 | compagni seduti tutti nella stessa posa |
| Infermeria | 281 | 14 | 41 | 3,8 | 25.808 | 14,0 | pareti bianche vuote, luce piatta |
| Bordo campo | 165 | 7 | 22 | 1,6 | 13.551 | 14,0 | alberi a palla, prato piatto, mister tagliato dal bordo |
| Pullman (arrivo) | 831 | 0 | 21 | 1,7 | 17.430 | 15,3 | buona |
| Sorteggio | 139 | 0 | 17 | 3,0 | 11.606 | 17,0 | buona |
| Ufficio mister | 118 | 7 | 22 | 1,7 | 12.489 | 17,7 | buona |
| Impegno (spot) | 109 | 7 | 18 | 2,1 | 12.769 | 20,7 | set vuoto: fondo bianco infinito e un cartello |
| Gala | 226 | 6 | 20 | 4,8 | 18.504 | 21,7 | palco quasi vuoto |
| Intervista 3D | 270 | 46 | 54 | 2,8 | 40.530 | 20,3 | eroe in posa a T e senza vestiti: NON si vede nel gioco (vive solo col rosso `__CPM_NO963`; il gioco usa la scena 2D) |
| Ritiro | — | — | — | — | — | — | montata da sola resta nera (vuole il piano del ritiro): da misurare dal percorso vero |

Non misurate in questo passo: introduzione, visore del giocatore, cerimonie dentro la partita (ingresso, inno, premiazione, rigori). Nessuna scena usa le ombre vere (shadowMap spenta ovunque): i corpi stanno su dischi d'ombra.

## Pezzo 1 · una mappa dei capelli per colore (src/12, `cgCapelli142`)

Causa misurata: aprendo una scena affollata prima di una partita le immagini dei capelli non sono ancora preparate (`prepara233`); i corpi chiedono la mappa tutti insieme e ogni richiesta arrivata prima che la prima tornasse creava la sua mappa 2048x2048. Autografi: 9 mappe (6 nere) per 3 immagini, ~21 MB di scheda grafica l'una con le mip.
Correzione: la prima richiesta mette in fila le altre; una sola mappa per colore. Aspetto identico (foto prima/dopo).
Non cambia: la partita (usa un'altra cache, `_cgtraderHairTexture`), i colori, le teste cotte.
Guardiano `npm run capelli-1029` (riga src/12 della MAPPA): verde 3 mappe per 3 immagini, rosso `__CPM_NO_G1029` 9 per 3. Mappe vive nella scena 125 contro 129.
Controlli: capelli-1029 verde+rosso · mappa-unica verde · test:logic verde · save-compat 15/15. memoria-938: vedi sotto.
memoria-938: verde, heap alla 3ª partita 321 MB (budget 400; misura precedente 322).

## Passi sul posto (richiesta di Antonio 16/12 10:15, «verificare a tappeto»)

Sonde: `passi-1029.mjs` (le 12 scene fuori partita, montate da sole) e `passi-partita-1029.mjs` (partita vera, corpi accesi, costruzione
e teatro accesi). Per ogni scheletro: bacino e piedi in coordinate di mondo dopo ogni disegno; «sul posto» = bacino fermo entro 0,15 in
1,5 s ma un piede che fa piu' di 0,25 di strada o si alza due volte.

- Scene fuori partita: nessun caso senza senso. Segnalati solo il palleggio dello spot (giusto) e i saltelli di festa sul tetto del pullman
  (5 corpi, 2 salti in 7 s: esultanza).
- Partita vera, base: sul posto il 26% del tempo dei corpi in SCELTA e il 21% in ESITO, eroe compreso, sempre con la sola clip «idle» a
  peso pieno e la corsa a zero. Causa: la «idle» dei corpi CGTrader (8,2 s, 197 chiavi) piega ginocchia fino a 57° e caviglie fino a 36°.

## Pezzo 2 · l'attesa ha le gambe ferme (src/11, `_idleCalmo1029` dentro `loadGLB`)

Una volta al caricamento dei pacchetti CGTrader, nella clip «idle» le tracce di bacino e gambe restano sul primo fotogramma (lo stesso
della posa ferma `_fermo577`): 9 tracce per pacchetto. Busto, braccia e testa si muovono come prima. Vale per ogni scena che usa quella clip.
Misura (tre highlights, due bracci in parallelo): sul posto in scelta 22,4% → 2,7%; in esito 28 → 10 secondi-corpo. Il residuo in esito e'
la reazione «disappunto» dell'eroe dopo un errore (gesto voluto) e corpi che girano su se stessi.
Guardiano `npm run passi-1029` (riga src/12 della MAPPA, partita vera): verde quota in scelta <= 5% con almeno 60 secondi-corpo misurati,
rosso `__CPM_NO_G1029P` >= 12%. Nascita: verde 2,7%, rosso 22,4%.
Gancio solo banco `window.__CPM_AV1029` (src/12): la sonda riconosce i corpi (eroe, clip attive).
Controlli: passi-1029 verde+rosso · volano-366 verde (la suola della posa ferma non cambia) · mappa-unica verde ·
walkout-fermi-197 «cieco» (180 fotogrammi < 200 in entrambi i bracci): gia' in ROSSI-DICHIARATI come instabile; l'ingresso usa le clip di
corsa, non questa.

## Aperto (prossimi pezzi, in ordine d'impatto)
1. Parata: 560 maglie con ossa, 7.188 oggetti, 500 mappe (72 tifosi CGTrader quasi sempre fuori quadro): la scena piu' pesante.
2. Autografi: 43 Mpx di mappe, tifosi tutti nella stessa posa.
3. Firma: primo piano della mano deformata.
4. Set poveri: spot (fondo bianco), infermeria (pareti vuote), bordo campo (alberi a palla), gala (palco vuoto).
5. Nessuna scena ha ombre vere: i corpi stanno su dischi.
6. Da misurare: ritiro dal percorso vero, introduzione, cerimonie dentro la partita.

## Pezzo 3 — parata: i tifosi fuori quadro non aggiornano lo scheletro

**Misura prima.** La parata è la scena più pesante del censimento: 72 tifosi CGTrader, 560 maglie con ossa, banco a 6,3 fotogrammi al secondo. Ogni fotogramma aggiornava mixer e regola delle spalle (`_spalle146`) di tutti i 72 tifosi, anche di quelli dietro la camera.

**Correzione (src/16, `ParataBus3D`).** Prima del ciclo dei tifosi si calcola il tronco di visione della camera; un tifoso la cui sfera (centro a 0,9 × scala sopra i piedi, raggio 1,3) è fuori quadro non aggiorna mixer né spalle, ma il suo tempo continua ad accumularsi e lo recupera appena rientra. Chi si vede è aggiornato nello stesso fotogramma, prima del disegno: ciò che si vede non cambia. Rosso `__CPM_NO_G1029F` (tutti aggiornati come prima), testimone `__CPM_PAR1029 {agg, salt, fot}`.

**Misura dopo.** Aggiornamenti saltati 78-80%; chiamate di disegno nel censimento 314 → 239; fps banco 8,3 contro 7,2 nell'ultima passata (6,5 contro 5,8 in una precedente: sul banco software gli fps oscillano, non li giudico). Foto: `parata-controllo.jpg` (stessa pagina, regola accesa e poi spenta: i tifosi in quadro si muovono in entrambi; la camera della parata si sposta in fretta, quindi le inquadrature non coincidono).

**Controlli.** `parata-1029` verde + rosso (nuovo, riga src/16 della MAPPA) · `parata-705` verde (eroe sul tetto, coppa nelle mani, 72 tifosi, 5 esultanze) · `parata-969` verde (1069 tifosi della banda, 175 visibili da vicino) · `mappa-unica` verde.

## Autografi — verificati, nessun pezzo nuovo

Dopo il pezzo 1 le mappe in scena scendono da 43 a 22 Mpx (censimento rifatto: 125 texture vive, 103 chiamate). Le «pose uguali» del censimento sono il banco: misurate le azioni dei mixer, ogni tifoso suona la sua clip (otto clip diverse, peso 1), ma a 6 fotogrammi al secondo il passo è tagliato a 0,05 s e in 1,5 s di parete la clip avanza di 0,3 s, quindi le foto colgono tutti nello stesso istante dell'applauso. Sul telefono il tempo scorre intero. Nessuna correzione.

## Pezzo 4 — firma: il primo piano della mano

**Prima.** Nel primo piano la camera stava a 0,40-0,58 m dalla mano: la mano riempiva lo schermo e si vedevano i poligoni, le dita storte e la penna che attraversava le dita (direzione fissa, non legata alla mano).

**Correzione (src/16, `FirmaStage1019`).** Camera del primo piano più lontana (0,82-1,06 m: mano, foglio e firma nello stesso quadro); la penna sale dalla punta sul foglio al pizzico fra le punte di pollice e indice e piega verso l'incavo della mano, quindi la mano la tiene. Rosso `__CPM_NO_G1029M`, testimone `__CPM_F1029M`.

**Controlli.** `firma-1029` verde + rosso (nuovo, riga src/16: penna che segue la mano, camera ≥ 0,75 m, inchiostro sul foglio, zero errori; rosso camera 0,40 m) · `firma-1019` verde · `mappa-unica` verde. Foto `firma-prima-dopo.jpg`.

## Pezzo 5 — bordocampo: alberi credibili

**Prima.** Gli alberi dietro la panchina erano una palla liscia verde su uno stecco (28 maglie, una sfera e un cilindro per albero): in primo piano sembravano lecca-lecca.

**Correzione (src/16, `BordoCampoStage876`).** Chioma di tre ciuffi irregolari (icosaedro deformato, tre verdi), tronco che sale dentro la chioma; tutto in due InstancedMesh (chiome e tronchi). Il colore per istanza è portato a lineare a mano, le istanze non si tagliano sulla sfera all'origine (r128). Rosso `__CPM_NO_G1029B`, testimone `__CPM_BC1029`.

**Misura.** Chiamate di disegno 31 contro 32 (gli alberi in quadro sono pochi: il guadagno vero è nelle maglie, 28 → 2). Foto `bordocampo-prima-dopo.jpg`.

**Controlli.** `bordocampo-1029` verde + rosso (nuovo, riga src/16) · `bordocampo-876` verde · `mappa-unica` verde.

## Pezzo 6 — infermeria: la stanza vestita

**Prima.** Un terzo del quadro era parete bianca vuota in alto e un terzo vinile chiarissimo in basso: la stanza sembrava un fondo bianco (6,4% di pixel quasi bianchi a 412 px).

**Correzione (src/16, `InfermeriaStage1018`).** Piastrelle chiare a metà parete con battiscopa e listello, parete sopra in grigio caldo, vinile più scuro (tinta applicata dopo la mappa del giro 1018), controsoffitto a pannelli con tre plafoniere accese. Texture da 256 px. Rosso `__CPM_NO_G1029I`, testimone `__CPM_INF1018.stanza1029`. Luci invariate (la compensazione `RESA240` resta valida).

**Misura.** Pixel quasi bianchi 2,1% contro 6,4%. Foto `infermeria-prima-dopo.jpg`.

**Controlli.** `infermeria-1029` verde + rosso (nuovo, riga src/16) · `infermeria-1018` verde (3 prove, 0 guasti) · `mappa-unica` verde.

## Pezzo 7 — il pullman moderno (Antonio 16/12 18:54 «sembra una scatoletta di tonno… in tutte le scene»)

**Dove compare.** Due scene: il pullman scoperto della parata (ParataBus3D) e l'arrivo allo stadio (Pullman1020, giro 1020 di oggi, che ha già una sagoma estrusa con parabrezza inclinato, livrea e finestrini). La scatola era quella della parata: scocca `BoxGeometry` 6,4 × 4,6 × 16 più fasce piatte sovrapposte.

**Correzione (src/16, `ParataBus3D`).** Scocca nuova a profilo estruso con smussi e spigoli arrotondati, muso col parabrezza inclinato a tutta larghezza, vetrata continua scura coi montanti sottili, livrea con la vela nel secondo colore e i passaruota; la tinta del club passa ancora da `_liv192` (colore misurato dal giro 192). Le scatole di prima si nascondono (18 pezzi). Stesso ingombro (±3,2 · 0,6-5,4 · ±8): la squadra sul tetto non si sposta. Rosso `__CPM_NO_G1029P2`, testimone `__CPM_BUS1029`.

**Controlli.** `pullman-1029` verde + rosso (nuovo, riga src/16) · `parata-705` verde (eroe sul tetto a 5,48, coppa nelle mani, 72 tifosi) · `cerimonie-192` verde (colore della livrea) · `mappa-unica` verde. Foto `pullman-prima-dopo.jpg`.

## Pezzo 8 — mani e dita in tutte le scene 3D (richiesta 16/12 18:57)

**Misura** (sonda `tests/visual/mani-1029.mjs`, 10 s per scena, corpi accesi): per ogni corpo con le dita (firma, autografi, infermeria, spogliatoio, ufficio, bordocampo, parata, serata) piega di ogni falange, punte delle dita fuse, salti della mano rispetto al bacino.
- Dita fuse: **nessuna** in nessuna scena.
- Dita dentro il palmo: **solo l'eroe della parata** (clip `mx-victory-705`): falangi a 116-145°.
- Salti della mano: solo ai tagli di scena o quando il corpo rientra nel quadro (firma, autografi, parata), non difetti.
- Galà, pullman, sorteggio: nessun corpo con dita. Ritiro: sul banco esce nero, non misurato.

**Correzione** (src/16, `_dita1029`, subito prima del disegno): ogni falangea oltre 100° torna verso la posa di riposo del modello (dalle `boneInverses`), al massimo 4 passi. Costo: 14 ossa per fotogramma, solo sull'eroe.

**Dopo:** piega massima 108,6-109,2°, 0 falangi oltre 115°. Rosso `__CPM_NO_G1029D`: 144,9°, 952 fotogrammi-falange oltre 115°.

**Guardiano** `npm run dita-1029` (verde + rosso), riga src/16 della MAPPA. Verdi anche parata-705, parata-1029, cerimonie-192.

## Pezzo 9 — palco del galà e ombre di contatto

**Prima:** dietro al trofeo pannelli scuri lisci, podio a due scatole senza bordi, tappeto rosso a pois neri, nessuna ombra: i presentatori sembravano appoggiati sull'aria (nessuna scena del gioco ha la mappa delle ombre, per costo).

**Correzione** (src/16):
- `_ombre1029(scene, suoli)`: una macchia morbida sotto ogni corpo, posata col raggio verso il basso sul primo suolo sotto il bacino (pavimento o podio), più piccola e chiara se il corpo sale. Un piano per corpo, una trama 64 px per scena. Riconosce i bacini CGTrader (`pelvis`), Bip01 e Mixamo. Rosso `__CPM_NO_G1029O`. Riutilizzabile nelle altre scene.
- Galà (`_g1029g`, rosso `__CPM_NO_G1029G`): parete LED 6×5,4 dietro al trofeo (raggi dal centro, griglia di pixel, cornice), filo d'oro sugli spigoli dei due gradini del podio, tappeto di velluto con grana fine e bordo più scuro al posto dei pois.

**Misura:** 2 ombre su 2 corpi, entrambe posate (quota 0); costo aggiunto 13 oggetti (8 fili, parete, cornice, 2 ombre, tappeto invariato). Foto `gala-prima-dopo.jpg`.

**Guardiano** `npm run gala-1029` (verde + rosso). Verdi anche gala-presentatori-516 e presentatori-figurine.

## Pezzo 10 — ombre di contatto nelle altre scene

`_ombre1029` (pezzo 9) ora anche in serata di presentazione (sul prato, corpi della fila), ufficio del mister, infermeria, firma e bordocampo. Senza elenco legge da sola i figli della scena con un bacino (ogni 30 fotogrammi). Misura: serata 4/4 ombre posate, ufficio 1/1, infermeria 2/2, firma 2/2, bordocampo 1/1. Si vedono soprattutto in infermeria, bordocampo e serata (in ufficio e firma il pavimento resta fuori quadro). Foto `ombre-prima-dopo.jpg` (sopra prima, sotto dopo).

**Guardiano** `npm run ombre-1029` (5 scene verdi + rosso `__CPM_NO_G1029O`). Verdi anche infermeria-1018, firma-1019, bordocampo-876.
`serata-261` esce «verde con rilievi» (nuca 0,0055 > 0,005): **uguale sulla base afdbdac senza questo pezzo** (0,0053), quindi preesistente e non causato dalle ombre (che non toccano le ossa).

## Fluidità dei movimenti — verifica in tutte le scene (nessuna correzione)

Sonda `tests/visual/fluidita-1029.mjs` (non guardiano): 12 s per scena, ossa grandi di ogni corpo visibile, rotazione per fotogramma fuori dai tagli di camera. Scatto = più di 25° in un fotogramma e oltre 900°/s.
- 0 scatti: intervista, serata, parata, galà, ufficio, impegno, infermeria, bordocampo, pullman, sorteggio (gli ultimi due senza corpi con ossa). Ritiro sul banco esce nero.
- Spogliatoio (4): la clip «alzarsi» viene portata avanti col tempo di parete, non con quello del banco: a ~6 fps salta 0,13 s di clip per fotogramma; sul telefono a 60 fps è un braccio che si alza a 456°/s. Non è un difetto.
- Firma (16, un solo fotogramma): tutti i corpi cambiano posa insieme dietro allo stacco nero (seduti, poi in piedi per la foto). Voluto.
- Autografi (4): un tifoso che batte le mani. Normale.

## Ritiro — misurato dal percorso vero (nessuna correzione)

Montato da solo sul banco esce nero; aperto come nel gioco («Parti per il ritiro», sonda `tests/visual/ritiro-mani-1029.mjs`, 12 s, 91 fotogrammi, tutti i corpi del racconto): piega massima delle dita 66,8° (nessuna oltre 115°), dita fuse 0 (minimo 0,163 del palmo), 0 scatti delle ossa grandi su 23.400 misure. Le ombre sotto i corpi c'erano già (giro 481).

## Pezzo 11 — ombre della squadra sul tetto del pullman (parata)

Suolo invisibile alla quota del piano scoperto (5,4, dentro il gruppo del pullman: segue il viale) e `_ombre1029` sugli 8 corpi del tetto. Misura: 8/8 ombre posate a 5,445. `_ombre1029` ora nasconde l'ombra se sotto il bacino non c'è un suolo (prima finiva a quota 0). Guardiano `ombre-1029` esteso alla parata (6 scene). Verdi parata-705, parata-1029, dita-1029.

## Pezzo 12 — alberi del ritiro

**Prima:** abeti e latifoglie a facce piatte (poliedri lisci) e verdi slavati: il colore per istanza non passava dalla conversione dei materiali.
**Correzione** (src/16, `_g1029r` + `_chioma1029`): chiome mosse (ogni vertice spostato in modo stabile, niente crepe) con normali dal centro, quindi morbide; abeti a 14 spicchi su 3 piani invece di 8 a faccia piatta; verdi portati a lineare. Stessi 46 alberi e stesse InstancedMesh: nessuna chiamata di disegno in più; latifoglie restano a 240 vertici per chioma (provato il dettaglio 2 da 960: non serve, alleggerito).
**Misura:** saturazione del verde nella fascia degli alberi 0,517 contro 0,307 di prima. Foto `ritiro-alberi-prima-dopo.jpg` (sopra prima).
**Guardiano** `npm run ritiro-1029` (verde + rosso `__CPM_NO_G1029R`). Verdi anche ritiro-489, ritiro-701.

## Pezzo 13 — memoria della parata: trame dei tifosi

**Misura** (scena della parata, texture in scena): le mappe più pesanti erano 50 immagini 512×512 (13,1 Mpx) per i 72 tifosi in tuta. Ogni coppia maglia/pantaloni fa la sua trama ricolorata (maglia, gambe, più la maschera della pelle); i pantaloni erano sorteggiati a parte dalla maglia, quindi le coppie erano ~20. Le 4 trame dei capelli a 2048 (16,8 Mpx) sono la voce più grande dopo questa, ma contengono anche il viso: non le ho toccate per non perdere dettaglio nei primi piani.
**Correzione** (src/16, `_g1029k`): pantaloni legati al colore della maglia. Restano 6 combinazioni di colori sulla folla.
**Dopo:** trame 512 dei tifosi 40 → 12 (guardiano), mappe 512 in scena 13,1 → 5,8 Mpx, texture in scena 110 → 82 (circa 29 MB in meno di memoria grafica, ~39 MB con i mipmap). Verdi parata-705, parata-969.
**Guardiano** `npm run tifosi-1029` (verde + rosso `__CPM_NO_G1029K`).

## Pezzo 14 — transenne del pullman all'arrivo (memoria)

- Causa misurata: in `Pullman1020` le transenne lungo il marciapiede erano 44 gruppi da 11 scatole (484 mesh, ognuna con la sua geometria): da sole due terzi delle mesh della scena.
- Correzione (src/16, `_g1029u`): le 11 scatole diventano una geometria unica, disegnata come un solo `InstancedMesh` sulle 44 posizioni. Testimone `__CPM_TR1029`.
- Misura (412×915, banco): mesh 740 → 257, geometrie in memoria 426 → 186, chiamate di disegno 143 → 122. Triangoli 21.554 → 27.098, perché le transenne istanziate non vengono più scartate fuori quadro (costo trascurabile rispetto alle chiamate risparmiate).
- Foto prima/dopo identiche a schermo (le transenne restano uguali).
- Guardiano `npm run transenne-1029` (verde + rosso `__CPM_NO_G1029U`), nella riga src/16 della MAPPA. `pullman-1020` PASS, `mappa-unica` verde.

## Pezzo 15 — ombre morbide sotto i corpi (impegni, autografi, ritiro)

- Difetto visto nel censimento a 412 px: sotto i corpi di impegni (spot), autografi e ritiro l'ombra era un disco a 18 lati di nero uniforme, con il bordo netto e gli spigoli visibili sul pavimento chiaro; negli autografi i dischi sovrapposti facevano macchie piu' scure.
- Correzione (src/16, `_ombraMorbida1029`, `_g1029s`): una sola trama radiale da 64 px condivisa da tutte le ombre, piena al centro e a zero sul bordo; opacita' ×1,45 perche' il centro resti scuro come prima. Nessuna geometria nuova.
- Misura (spot, riga che passa per il centro dell'ombra): salto massimo fra due pixel vicini sul bordo 33 → 2; contrasto centro/pavimento invariato (167/232 → 175/232).
- Foto prima/dopo: `ombre-morbide-prima-dopo.jpg` (spot e autografi, prima a sinistra).
- Guardiano `npm run ombre-morbide-1029` (verde + rosso `__CPM_NO_G1029S`), nella riga src/16 della MAPPA. Verdi anche `impegni-863`, `autografi-1023`, `ritiro-1029`, `mappa-unica`.
- Misurato e lasciato: autografi resta la scena piu' pesante (22 Mpx), ma il peso sono le tre trame dei capelli a 2048 (contengono viso e collo, abbassarle sfocherebbe i volti) e le trame delle tute, gia' condivise per colore.

## Pezzo 16 — fumogeni della parata

- Difetto visto nel nuovo giro di foto (412 px, 9 s): i 4 fumogeni nei colori del club erano `Points` senza trama, cioe' quadrati pieni da 1,5: a schermo una colonna di blocchi rosa pixelati davanti al pullman.
- Correzione (src/16, `_g1029n`, `_sbuffo1029`): trama a nuvola da 64 px condivisa dai quattro pennacchi (quattro gradienti radiali sovrapposti), sbuffi piu' grandi (3,2) e opacita' 0,6; nel ciclo il pennacchio si allarga salendo. Stessi 360 punti, una trama sola in piu' (16 kB).
- Foto prima/dopo: `fumogeni-prima-dopo.jpg` (prima a sinistra).
- Guardiano `npm run fumo-1029` (verde + rosso `__CPM_NO_G1029N`), nella riga src/16 della MAPPA. `parata-705` e `mappa-unica` verdi.

## Pezzo 17 — chiome degli alberi del bordocampo

- Difetto visto nel nuovo giro di foto: l'albero dietro al mister (in primo piano) era un poliedro a facce piatte. La chioma istanziata del pezzo 5 calcolava le normali su un icosaedro senza indici, quindi una normale per faccia.
- Correzione (src/16, `_g1029t`): stessa chioma del ritiro (`_chioma1029`, normali dal centro) con un passo di suddivisione in piu': 180 triangoli per ciuffo invece di 80 (+4.200 triangoli sui 42 ciuffi, sempre un solo InstancedMesh, chiamate invariate).
- Foto prima/dopo: `bordocampo-chioma-prima-dopo.jpg` (prima a sinistra).
- Guardiano `npm run chioma-bordocampo-1029`: triangoli a faccia piatta 0% contro 100% del rosso `__CPM_NO_G1029T`. `bordocampo-1029`, `bordocampo-876` e `mappa-unica` verdi.

## Pezzo 18 — uno scheletro per corpo (memoria e fluidità di tutte le scene coi corpi CGTrader)

- Causa misurata: `SkeletonUtils.clone` dà a ciascuna delle 7 maglie con pelle di un corpo il SUO `Skeleton`, con le stesse 75 ossa e le stesse matrici inverse. Ogni scheletro ricalcola 75 matrici a fotogramma e carica la sua trama delle ossa (32×32 float). Nella parata c'erano 560 scheletri per 80 corpi, e 371 delle 429 trame vive erano trame di ossa.
- Correzione (src/12, `_unoScheletro1029` dentro `corpoCG23`, quindi in tutte le scene fuori partita: parata, autografi, firma, ritiro, spogliatoio, infermeria, home…): le maglie dello stesso corpo con ossa e inverse identiche condividono il primo scheletro. La `bindMatrix` resta della maglia. Le pose non cambiano (stesse ossa). La partita non usa `corpoCG23` e non è toccata.
- Misura nella parata (412×915, banco): scheletri 560 → 80, trame in memoria 429 → 111, tempo di `renderer.render` per fotogramma 16,2 → 12,8 ms (−21%). Negli autografi: scheletri 63 → 9, trame 124 → 70.
- Guardiano `npm run scheletri-1029` (verde + rosso `__CPM_NO_G1029Q`), nella riga src/12/13 della MAPPA. Verdi `dita-1029`, `parata-705`, `firma-1019`, `mappa-unica`. `spalle-146` esce «verde con rilievi» per la nuca a 0,005-0,006 sul limite 0,005 (panchina/presentazione): lo stesso rilievo c'è anche sulla base senza la modifica (0,005), quindi è preesistente, come quello già segnalato su serata-261.

## Pezzo 19 — uno scheletro per corpo anche in partita

- Il pezzo 18 copriva solo `corpoCG23`. Ora anche ogni altro `SkeletonUtils.clone` passa da `_unoScheletro1029` (src/12, una sola avvolta del clone, stesso interruttore rosso `__CPM_NO_G1029Q`).
- Misura su un highlight di partita (banco, 412×915): scheletri 766 → 110, trame in memoria 997 → 331; tempo di disegno invariato sul banco (9,1 contro 9,3 ms).
- Verdi `passi-1029` (passi sul posto 1,8% contro 13,8% del rosso) e `memoria-938` (310 MB alla terza partita, tetto 400).

## Pezzo 20 — la scena 3D si mostra solo coi volti caricati (richiesta del PO 16/12)

- Richiesta del PO: «mostra le scene 3D solo dopo che i volti sono caricati»; «mi è capitato con il mister che all'improvviso cambia volto e viene messo quello giusto».
- Riprodotto (banco, fotogrammi disegnati con un corpo ancora senza la sua testa cotta): ufficio 74 su 152 (fino a 8,3 s), bordocampo 65 su 90, spogliatoio e firma per tutti i primi 14 s. Il volto generico e poi il cambio erano la testa provvisoria sostituita dalla testa cotta (`testa470`).
- Correzione (src/16, `_velo1029`, avvolge il `render` di ogni `WebGLRenderer` delle scene; la partita ne e' esclusa con `scene.userData.noVelo1029`): finche' un corpo visibile ha la testa non pronta, la tela resta nera (filtro, non opacita' 0: a opacita' 0 il browser non compone la tela e la prima resa dei materiali delle teste slittava a velo alzato, 8 s di blocco sul banco) con tre puntini al centro (accessibili, rispettano «riduci movimento"). Quando i volti sono pronti si disegna ancora un fotogramma sotto il velo, poi si alza in 0,25 s. Tetto 10 s. Finche' c'e' un velo, la cottura delle teste usa fette da 60 ms.
- L'orologio delle scene sta fermo sotto il velo (`_fermoVelo1029`): spogliatoio, infermeria, impegni, firma, autografi contano i loro tempi solo a velo alzato, quindi il giocatore vede la scena intera.
- Durata del velo sul banco (grafica software, sul telefono molto meno): ufficio ~2-4 s, impegno ~2-4 s, infermeria ~3 s, spogliatoio 5-10 s, firma ~10 s, autografi al tetto. Presentazione, galà, ritiro e parata non hanno teste cotte: nessun velo.
- Foto `volti-prima-dopo.jpg` (cartella del giro): prima a 2,6 s col volto generico, poi col volto giusto; dopo: velo coi puntini, poi la scena col volto giusto dal primo fotogramma.
- Guardiano `npm run volti-1029` (ufficio + impegno, pagina nuova per ciascuno): fotogrammi visibili con un volto non pronto 0 e 0, rosso `__CPM_NO_G1029V` 68 e 83. Nella riga src/16 della MAPPA.
- Verdi: `spogliatoio-854`, `infermeria-1018`, `ufficio-862`, `impegni-863`, `firma-1019`, `autografi-883`, `autografi-1023`, `mappa-unica`. Prima dell'orologio fermo spogliatoio-854 (durata 24,6 s) e infermeria-1018 (una prova su tre) uscivano rossi per colpa del velo: corretti.

## Pezzo 21 — festa e infermeria coi corpi accesi (segnalazione della revisione schermate)

- La revisione delle schermate vedeva i corpi della festa «a bassa definizione». Coi corpi accesi i corpi sono a posto; il difetto vero: a freddo (8 volti mai cotti) il velo arrivava al tetto di 10 s con 8 volti su 8 ancora da cuocere e l'eroe compariva col volto provvisorio, rovinato (foto `festa-volti-prima-dopo.jpg`). Il tempo non era la cottura (2,5 s in tutto) ma la lettura dei ritratti a fette da 8 ms fra un disegno e l'altro.
- Correzione (src/16, `_g1029w`, rosso `__CPM_NO_G1029W`): sotto il velo la camera della scena disegna un fotogramma su quattro (i primi piani dei testimoni sempre), lettura del ritratto e cottura a fette da 120 ms. Misura festa a freddo sul banco: volti pronti al velo alzato 0/8 → 7/8, eroe sempre pronto; per testa 2,0-5,6 s → 0,9-1,9 s. `volti-1029` ha ora anche la festa (verde 7/8, rosso 1/8).
- Un solo conto del tempo sotto il velo (`_VT1029`): scena e riquadro si spostano uguali (prima l'infermeria chiudeva 90 ms prima del minimo).
- Infermeria: misurando il viso quando si vede (a velo alzato; prima si misurava la testa provvisoria) la testa COTTA dell'eroe usciva chiara: CIE76 22,6 visita · 19,9 fisio. Stessa causa del giro 861 nello spogliatoio: la RESA tarata sul pacchetto. Fattore `D532.infermeria` [0,66 0,44 0,41]: 4,7 e 5,7. Rosso `__CPM_NO_G1029P` nel guardiano `infermeria-1018` (F cade 2/2). Foto `infermeria-volto-prima-dopo.jpg` (390 px, viewport del guardiano).
- Verdi: volti-1029, spogliatoio-854, festa-882 (prima dell'ultimo ritocco al conto del velo), infermeria-1018 (verde + 3 rossi), impegni-863, firma-1019, autografi-883, autografi-1023, ufficio-862, mappa-unica. Sonda `sonda-festa-1029.mjs`.
- Da fare: la stessa misura della pelle a velo alzato in firma, ufficio, impegni e autografi (scene senza fattore della testa cotta).

## Pezzo 22 — l'eroe non muove piu' le gambe a vuoto negli highlight

Antonio 16/12 23:19: «Perche' l'eroe muove sempre all'impazzata piedi e gambe?» · «In tutti gli highlights» · «Anche dopo un cross o dopo un gol, mentre aspetta un passaggio ecc».

**Misura** (`sonda-eroe-gambe-1029.mjs`, partita vera dal salvataggio di prova, corpi accesi, 412x915, solo l'eroe, per fase; tempo di scena dal mixer dell'eroe): eroe fermo (bacino entro 0,15 in 1,5 s) con un piede che fa strada > 0,25 o si alza due volte. Tre sorgenti:
1. **Scelta, azione di dribbling**: l'eroe fermo ripeteva in giro la clip di conduzione di palla (`dribble`, tre tocchi) a 0,45x per tutta l'attesa (6-7 s di scena). Era una coreografia «di revisione» lasciata viva fino alla scelta.
2. **Dopo l'esito, occasione sprecata**: il disappunto (`mx-disappunto`, «Golf Bad Shot») sposta i piedi di 0,3-0,5 col bacino fermo.
3. **Dopo l'esito, dribbling**: la conduzione correva a 2,5x (durata clip / finestra del gesto).
Escluso il sistema dei passi a piedi piantati (giro 469): 0,05-0,25 passi al secondo di scena, uguale nei due bracci.

**Correzione** (rosso unico `__CPM_NO_G1029E`): la conduzione accompagna solo l'avvicinamento (`hl_move`), nella scelta l'eroe aspetta in idle; la conduzione nell'esito suona a velocita' nativa; il disappunto ha bacino e gambe fermi come la idle del pezzo 2 (`_idleCalmo1029`, src/11), mani alla testa e busto intatti.

**Dopo** (stessa partita, seme 11): secondi «gambe a vuoto da fermo» 26,2 → 9,8 (scelta 9,0 → 0; esito 15,8 → 7,8). Con conduzione o disappunto: 16,6 s → 0,7 s su 198 s di scelta+esito. Il residuo (7 s) e' riposo + colpo di testa con l'eroe che ruota sul posto a passi (giro 469), identico nei due bracci.

**Guardiano** `npm run eroe-gambe-1029` (riga src/12|13 della MAPPA): verde <= 1,0 s e nessun errore di pagina; rosso `CPM_ROSSOE=1` >= 3,0 s (misurato 16,6). Rigiocati verdi: `disappunto`, `corpi-073`.
Foto: `giri/giro1029/eroe-gambe-prima-dopo.jpg` in project-files (sopra prima, sotto dopo: sei fotogrammi della scelta ogni ~0,5 s di scena).

## Pezzo 23 — PO-1234, bambini veri nell'ospedale pediatrico (e nella scuola calcio)

Antonio 16/12 23:29: «La scena dell'ospedale pediatrico è terribile perchè non sono davvero bimbi».

**Misura prima.** I bambini erano corpi adulti rimpiccioliti: statura 1,36-1,50 (in scala scena), testa 0,166 dell'altezza (un adulto sta a 0,13-0,15, l'eroe misura 0,151), stessa maglia e pantaloncini della prima squadra, nessuno a letto.

**Correzione (src/16, `_bimbo1234`).**
- Proporzioni: testa ×1,34, cosce ×0,88, torace alto ×0,94 (le clavicole no: con `_spalle146` le braccia si staccavano), statura 1,08-1,28, riadattata sull'estensione delle ossa.
- Viso (`_visoBimbo1234`): sotto gli occhi mento e mandibola più corti e stretti, sopra gli occhi cranio un po' più largo e alto; deformazione pesata sull'osso della testa, normali originali (niente cuciture). Si copia SOLO l'attributo posizione (66-88 KB per scena), il resto resta condiviso col modello; lo smontaggio della scena lo libera con le altre geometrie.
- Ospedale: pigiami pastello (pantaloncini, calzettoni, scarpe), un bambino seduto sul bordo del letto con gambe giù (`rohr-sitting-clapping`), gli altri due davanti all'eroe e dentro il quadro (prima erano sul bordo destro, uno fuori).
- Le scale delle ossa si riapplicano dopo il mixer (`_bimboTieni1234`, prima di `_spalle146`).

**Guardiano.** Dentro `impegni-863` (controllo I): ogni bambino in piedi testa ≥ 0,18 e statura ≤ 1,35, in ospedale uno seduto. Verde: 0 guasti su ospedale+scuola e su tutte e 5 le scene (testa 0,187-0,192, statura 1,07-1,18). Rosso `CPM_ROSSO=B` (`__CPM_NO_G1234`): «I caduto, altri guasti nessuno». Anche i rossi 1 e P restano rossi come prima. Lo script npm ora gira anche il braccio B.

**Foto** a 412 px: `ospedale-bambini-prima-dopo.jpg`, `scuola-bambini-prima-dopo.jpg` (project-files giri/giro1029/).

**Resta.** I visi sono quelli del modello adulto modellati: più tondi e corti, ma la texture (sopracciglia, ombra della barba) è adulta. Una texture di viso da bambino sarebbe un asset nuovo (repo degli asset), non fatta.

## Pezzo 24 — PO-1234 seguito: viso da bambino senza barba

Coordinatore 17/12: «bambini con l'ombra della barba non vanno».

**Causa.** La barba di fondo e le sopracciglia folte sono DIPINTE nella trama della testa del corpo CGTrader (la stessa per tutti i capelli dello stesso colore). Misura: scuro medio sotto la pelle della guancia nella zona della barba 32-39 (su 255).

**Correzione (src/16, `_visoPulito1234` + `_maschera1234`).** Nessun asset nuovo: si lavora sulla trama già caricata, una copia a 512 per colore di capelli e per scena (1 MB di scheda grafica a colore, liberata con la scena).
- Le zone si trovano dalla geometria della testa (spazio della maglia in metri, uguale in lod0/1/2): mento e mandibola davanti alle orecchie con la bocca esclusa; arcate delle sopracciglia; tutto il viso con occhi, narici e bocca esclusi.
- Lì i pixel vengono solo schiariti verso la pelle mediana della guancia, con un po' della grana fine. Il risultato: barba 32-39 → 6-7, sopracciglia leggere, viso più liscio. Occhi, labbra e capelli restano invariati.
- Geometria (`_visoBimbo1234`): naso più piccolo, arcata sopraccigliare piatta, guance più piene e parte bassa del viso più corta (rosso `__CPM_NO_G1234N`).

**Guardiano.** Dentro `impegni-863`, controllo J: ogni bambino ha la trama pulita, con la barba ridotta almeno a 0,4 del prima. Verde: 5/5 scene, 0 guasti. Rosso `CPM_ROSSO=C` (`__CPM_NO_G1234P` + `__CPM_NO_G1234N`): «J caduto, altri guasti nessuno». Il rosso B è ancora rosso. Lo script npm gira anche il braccio C. Il gancio della camera solo per il banco (`__CPM_CAM1234`) serve per il primo piano.

**Foto** a 412 px: `viso-bambino-primo-piano-prima-dopo.jpg`, `viso-bambino-scena-prima-dopo.jpg`.

**Resta.** La forma del cranio e le pieghe modellate (fronte, palpebre) sono ancora quelle del modello adulto. Da vicino il viso resta quello di un ragazzo più che di un bimbo. Alla distanza della scena si legge come bambino. Un modello di testa da bambino vero sarebbe un asset nuovo con una licenza da verificare: non l'ho fatto.

## Pezzo 25 — Parata: capelli a 1024, ~65 MB di scheda in meno

Coordinatore 17/12: proseguire da solo, ricontrollare mani, fluidità e piedi, poi le scene non ancora toccate, ogni pezzo con foto e misura della memoria.

**Ricontrollo.** `mani-1029`, `fluidita-1029` e `passi-1029` ora girano anche su ospedale e scuola, e sono stati rigirati su presentazione, parata, galà, spogliatoio, pullman, sorteggio e ufficio. Nessuna piega oltre 115°, nessun dito fuso, nessuno scatto. L'unico «sul posto» della scuola è l'eroe che palleggia. Il ritiro non si monta dal banco (noto: verificato dal percorso vero).

**Misura.** Il censimento conferma la parata come scena più pesante: 28,1 Mpx di trame, di cui 16,8 sono le quattro trame dei capelli a 2048 (~22 MB l'una sulla scheda, con le mipmap). La testa con il collo più grande sullo schermo misura 115 px CSS (sonda della dimensione proiettata, 412x915).

**Correzione (src/16, `_capelliRidotti1029`).** Nella sola parata ogni materiale dei capelli passa a una copia a 1024 della sua trama, una per colore. La copia entra prima del primo disegno, così la trama a 2048 resta in cache per le scene di primo piano e non sale mai sulla scheda della parata. Risultato: trame in scena 28,1 → 15,5 Mpx, trame a 2048 caricate sulla scheda 3-4 → 0, circa 65 MB di scheda grafica in meno. Le teste a confronto (crop a DSF 2) hanno la stessa resa.

**Guardiano** `capelli-parata-1029` (riga MAPPA di src/16). Verde: 4 materiali, tutti a 1024, nessuna trama a 2048 sulla scheda. Rosso `__CPM_NO_G1029C`: B e C cadono. Non regressione verde: `parata-1029`, `tifosi-1029`, `dita-1029`, `scheletri-1029`, `volti-1029`, `mappa-unica`.

**Foto:** `parata-capelli-1024-prima-dopo.jpg`, `parata-capelli-1024-teste.jpg`.

Il censimento accetta ora `CPM_DSF`, `CPM_FLAGS` e `CPM_SUF` (foto a DSF 2 e bracci rossi).

## Pezzo 26 — capelli a 1024 anche in spogliatoio e presentazione (coordinatore 17/12: «autografi, poi le scene più pesanti»)

- **Autografi (la scena più pesante dopo la parata, 11,05 Mpx):** i capelli in scena sono già a 512; il peso sono le trame 512 di ogni corpo (pelle, gambe, maglia: 14+8+8+7). Toglierle vuol dire un atlante condiviso per corpo, lavoro grosso con rischio sui volti: lasciato.
- **Regola generica:** una scena chiede i capelli a 1024 con `scene.userData.capelli1029=1024`; la copia la fa `_capelliScena1029` dentro il disegno (`_velo1029`, prima di `render`), solo sui corpi visibili, quindi la trama a 2048 non sale mai sulla scheda.
- **Misura (censimento 412x915, con/senza rosso `__CPM_NO_G1029C`):** spogliatoio 12,3 → 6,0 Mpx; presentazione 13,55 → 7,26 Mpx. In autografi, infermeria, bordocampo, ufficio e impegni le trame in scena non cambiavano (Mpx identici) e la copia di livelli di dettaglio nascosti costava memoria: lì la regola non è chiesta. fps del banco invariati.
- **Guardiano:** `capelli-parata-1029` ora giudica parata, spogliatoio e presentazione (A materiali, B ≤1024 sui corpi visibili, C nessuna 2048 sulla scheda, D errori). Verde 3/3, rosso 3/3.
- **Foto prima/dopo** (412, DSF 2, 9 s): stessa resa a occhio. In project-files `giri/giro1029/spogliatoio-capelli-1024-prima-dopo.jpg` e `presentazione-capelli-1024-prima-dopo.jpg`.
- **Non regressione:** volti-1029 verde. `spogliatoio-1026` ha il braccio ROSSO che non vede il difetto («capitano 0 cm»), identico sulla base a52fd7d: preesistente, non da questo pezzo.

## Chiusura del giro — luci e ombre (coordinatore 17/12: «se non c'è più niente da fare, scrivilo con le misure»)

- **Ombre di contatto:** presenti in tutte le scene con persone. `_ombre1029` in presentazione, galà, bordocampo, serata, ufficio, infermeria, firma; dischi morbidi `_ombraMorbida1029` in impegni (spot/ospedale/scuola), autografi, ritiro; ombre proprie in spogliatoio (una per corpo), pullman d'arrivo (sotto il mezzo) e parata (tetto del pullman). Nessuna scena con persone senza ombra.
- **Mappe d'ombra in tempo reale:** spente ovunque (`shadowMap` false nel censimento) per scelta: su telefono costano un secondo disegno della scena per ogni luce; le ombre di contatto danno l'appoggio a terra a costo quasi nullo.
- **Foto di controllo** (412x915, tutte le scene): nessuna scena buia o senza luce. Due falsi allarmi chiariti con misura: autografi nera a 9 s sul banco = velo dei volti (si apre fra 9 e 14 s sul banco, `msMax` 9.022 ms, sotto il tetto di 10 s; sul telefono è più veloce); pullman nero a 9 s = dissolvenza di fine scena voluta (`TEMPI1020.fermo`). Chiome del bordocampo: la foto vecchia era precedente al pezzo 17, quella nuova è morbida (confronto col rosso `__CPM_NO_G1029T`).
- **Sonda:** `censimento-scene-1029.mjs` accetta `CPM_FOTO` (secondi delle foto) e registra lo stato del velo.
- **Restano fuori, con motivo:** autografi 11 Mpx di trame 512 per corpo (servirebbe un atlante condiviso: lavoro grosso con rischio sui volti); cranio e pieghe dei bimbi dal modello adulto (serve un modello nuovo con licenza); ritiro non si monta dal banco (si verifica dal percorso vero, già fatto); braccio rosso di `spogliatoio-1026` cieco, preesistente.
