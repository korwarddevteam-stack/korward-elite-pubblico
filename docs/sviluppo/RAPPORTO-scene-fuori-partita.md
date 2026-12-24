# Scene 3D fuori partita più credibili (21/12, ramo claude/project-thread-eexqna)

Richiesta di Antonio (16/12 e 21/12): scene 3D credibili e di qualità, con attenzione a mani e fluidità, senza pesare su memoria e prestazioni.
Il numero di giro e di PO li assegna il treno: i pezzi qui si chiamano SF1…SF4.

## Censimento (412 px, corpi accesi)
Ho usato `tests/visual/censimento-scene-1029.mjs`, a cui ho aggiunto la scena `aereo`, la scena `galavince` e la variabile `CPM_ALTO`, che dà l'altezza del riquadro vero della scena. Le scene sono 17, fotografate a 2/5/9 s e in alta definizione a 6/14/22 s.
Attenzione: il bordo campo vive in un riquadro alto il 46% dello schermo e l'infermeria in uno alto il 66%. A schermo pieno sembrano tagliate, ma nel gioco non lo sono.

Difetti in ordine di visibilità:
1. **Bordo campo: la rete del centro sportivo era una X da 2 m.** Si leggevano due fili giganti dietro al mister. → SF1
2. **Spogliatoio (pre-partita, festa, sconfitta, fascia): il soffitto era nero** e la plafoniera sembrava sospesa nel vuoto. → SF2
3. **Mister in piedi a braccia larghe (25-33°)**, posa ad A da manichino, a bordo campo e nello spogliatoio. → SF3
4. **Medico dell'infermeria, stesso difetto (29-33°).** → SF4

Scene viste senza difetti evidenti, perché già curate dai giri 1029, 1043-1053, 1105 e 1130: ufficio, firma, presentazione, spot, galà (i presentatori; l'eroe sul palco è tolto per scelta del PO 7.999.52), parata, pullman, aereo, sorteggio, scambio di maglia (guardiano scambio-1031 verde) e festa nello spogliatoio (a parte il soffitto).
Non le ho toccate perché sono di altri thread: bambini e mascotte (scuola, ospedale, autografi) e gli highlights.
Il ritiro non si disegna se lo si monta da solo. Il guardiano `ritiro-1029` fatto sul percorso vero è verde.

## Pezzi
| Pezzo | Commit | Cosa | Guardiano | Rosso | Misura |
|---|---|---|---|---|---|
| SF1 | 686cecc | rete con maglia da 12 cm, 33 pali, corrimano (2 InstancedMesh) | `npm run rete-sf1` | `__CPM_NO_GSF1` | maglia 0,12 m contro 2 m |
| SF2 | 9b03491 | controsoffitto a pannelli da 60 cm, chiaro, plafoniere incassate | `npm run soffitto-sf2` | `__CPM_NO_GSF2` | luminanza in alto 167 contro 50 |
| SF3 | 478ea00 | `braccia_SF3` (src/16): braccio che pende portato a 12°, dopo il mixer e prima di `_spalle146`; gesti sopra 60° intatti | `npm run braccia-sf3` | `__CPM_NO_GSF3` | 8-9° contro 25-31° |
| SF4 | f923046 | lo stesso per il medico dell'infermeria | `braccia-sf3` (braccio inf) | `__CPM_NO_GSF3` | 12° contro 29-33° |
| SF5 | ec04b0e | dita del mister seduto in ufficio accostate e pollice verso l'indice (`_ditaSF5`, una volta sulla posa ferma) | `npm run dita-sf5` | `__CPM_NO_GSF5` | ventaglio 12° contro 29,5°, pelle sopra il piano |
| SF6 | — | braccia del personale in autografi e ospedale: misurato, nessun adulto in posa ferma (16-24° erano applausi dei tifosi, eroe, bambini). Niente da correggere | — | — | — |
| SF7 | 789cb86 | galà, proclamazione: pavimento del palco satinato (il flash dei fotografi faceva una banda bianca su tutto il fondo) | `npm run pavimento-sf7` | `__CPM_NO_GSF7` | luminanza del fondo 53 contro 114 |
| SF8 | e3af0a8 | palleggio di spot e scuola calcio: il pallone esce in avanti dai tratti della gamba dopo la fisica (`_pallaFuoriSF8`) | `npm run palleggio-sf8` | `__CPM_NO_GSF8` | 0 fotogrammi compenetrati contro 9-12% (fino a 8,9-11,6 cm) |

Ho fatto girare questi guardiani e sono verdi: test:logic, bordocampo-876, bordocampo-1029, chioma-bordocampo-1029, spogliatoio-854, spogliatoio-1026, spalle-scene, infermeria-1018, infermeria-1029, scambio-1031 e ritiro-1029.
Non ho fatto girare né la catena completa né la mappa: è compito del treno.
Il costo è minimo: SF1 aggiunge 2 chiamate di disegno e SF2 aggiunge 1 tela da 128 px e 3 cornici, mentre SF3 e SF4 non allocano niente a ogni fotogramma.

Foto prima e dopo, a 412 px, in project-files `giri/scene-fuori-partita/`.

## Candidati successivi
- (SF5, SF7, SF8 fatti; SF6 senza difetto.) Verdi anche dita-sf5, pavimento-sf7, palleggio-sf8, gala-1029, gala-3d, impegni-863.
- Mani in primo piano (firma, infermeria, spot, spogliatoio, bordo campo): nessun difetto grave; l'eroe dello spot tiene le dita un po' chiuse ad anello (clip), lieve.
- Intervista 3D: eroe a manichino bianco in posa a T, ma la scena e' codice morto (si monta solo col rosso `__CPM_NO963`): non toccata.

## Giro 1241 · PO-1468 — oggetti che lampeggiano sui muri (Antonio 22/12 17:23)

- **Difetto riprodotto:** in infermeria il cartello 0,42 m e la striscia «Area medica» stanno sullo stesso piano a z -2,37 (e il fondo piastrelle a 5 mm dal muro): con la camera in movimento le due facce si contendono la profondita' e il cartello «buca» la striscia a ogni passo (sonda `lampeggi-1241.mjs`, 16 foto a 60 ms: striscia magenta sul bordo cartello/striscia).
- **Censimento in tutte le scene fuori partita** (`zfight-1241.mjs`, superfici ferme, facce entro 1° e 12 mm, oltre 4 cm², meno di 3 passi di una profondita' a 16 bit): senza correzione 231 coppie in 13 scene su 17 (pullman 100, presentazione 29, infermeria 27, fisio 25, firma 16, …).
- **Correzione unica** `_antiZ1241` (src/16), chiamata prima del disegno in 15 scene: a 0,8 s, 4 s e 10 s (e quando entra un oggetto o una geometria nuova, al massimo 8 volte) trova le coppie e porta davanti con il `polygonOffset` la faccia che gia' sta davanti (a pari profondita' la piu' piccola). I solidi non prendono il termine di pendenza: la prima stesura spingeva i fianchi della cassetta del pronto soccorso dentro il coperchio e creava un lampeggio nuovo (visto in foto, corretto). Costo 3-55 ms per passata sul banco, 91 ms al massimo con CPU 4 volte piu' lenta, niente per fotogramma.
- **Guardiano** `npm run lampeggi-1241`: verde 0 coppie in 17 scene; rosso `__CPM_NO_G1241` 52 coppie (infermeria + fisio).
- **Altri verdi:** test:logic 81/81, partita-vera 2/2, infermeria-1018 (tutti i bracci).
- **Da sapere:** `infermeria-1029` e' instabile anche senza questa modifica (2 rossi su 3 sulla base): la quota di bianco della foto e' 0 o 0,07 a seconda della corsa. Il ritiro non si disegna montato da solo, non misurato.
- Foto: `giri/scene-fuori-partita/giro1241-infermeria-lampeggi-prima-dopo-412.png` (a sinistra senza correzione, in magenta i pixel che lampeggiano).

## Giro 1340 · PO-1567 — il prato del filmato d'avvio a zig-zag

- **Lavagna e grafici dell'infermeria** (richiesta del coordinatore): misurati con `lampeggi-1241.mjs CPM_CHI=1`, che risale all'oggetto di ogni pixel che lampeggia. Restano 33-41 pixel isolati sui bordi (pavimento, armadietto, cornici), nessuna trama che sfarfalla: niente da correggere.
- **Galà vincitore, festa nello spogliatoio, ritiro (campo vivo)**: ora sono nel censimento. Senza correzione: ritiro 15 coppie, galà 3, festa 0. Con il 1241 sono tutte a 0, perché la correzione le copriva già.
- **Filmato d'avvio (IntroCinematic, src/19)**: non passava dal rimedio. Le 8 strisce del prato stanno 1 cm sopra il campo e le linee 2 cm sopra: 23 coppie a 9-12 m. Sul banco (profondità a 24 bit) non si vede. Con la profondità di un telefono a 16 bit, emulata con `CPM_16=1` (piano vicino diviso per 256), le strisce si rompono a zig-zag. Ora `_antiZ1241(scene,'intro',renderer)` gira anche lì.
- **Guardiano** `npm run lampeggi-1340`: verde 0 coppie, rosso `__CPM_NO_G1340` con 23 coppie. `lampeggi-1241` ora conta 21 scene, tutte a 0 (343 s).
- **Altri verdi:** test:logic 81/81, intro-292, intro-118 e intro-spalle-428.
- Foto: `giri/scene-fuori-partita/giro1340-intro-prato-prima-dopo-412.png`. Sopra prima, sotto dopo, con profondità da telefono.

## Giro 1341 · PO-1568 — lampeggi dentro la partita 3D, profondità a 16 bit

**Misura.** Stessa inquadratura disegnata due volte: profondità vera (24 bit) e profondità da telefono a 16 bit (piano vicino / 256). Un pixel che cambia è una faccia sbagliata che vince, e con la camera in moto è un lampeggio. Sei camere fisse in ogni stadio, corpi accesi.
- A 24 bit non c'è niente da correggere: con la camera ferma spostata di 1 mm cambiano 150-280 pixel, ed è l'aliasing dei bordi sottili, uguale nei due bracci.
- A 16 bit, di notte, i pixel sbagliati erano: quattro tribune 22.503 · ferro di cavallo 17.728 · arco 16.619 · collina 22.187 · borgo 12.460 · catino 22.943 · mattoni 26.093 · arena 20.001. Di giorno (arco) 42.441, con la pioggia (arco) 20.515. Sbagliano tetto e copertura, scale, maxischermo, sedili, cartelloni e sciarpate.

**Causa.** La camera della partita ha il piano vicino a 10 cm e guarda tribune a 40-70 m: a 16 bit, a 60 m, un passo di profondità vale circa mezzo metro.

**Correzione** (`_near1341`, src/12, prima del disegno). Negli highlight il piano vicino si allontana fino a 50 cm. Non supera mai il 40% della distanza dalla cosa più vicina alla camera: i 22 giocatori, l'arbitro, il pallone, le porte, il prato e i cartelloni di bordo. Con la camera fuori dal rettangolo del campo, o fuori dagli highlight (ingresso, cerimonie), resta a 10 cm.
- Dopo, di notte: 11.712 · 7.669 · 9.080 · 13.021 · 3.368 · 8.066 · 9.670 · 11.224, cioè tra −44% e −73%.
- Di giorno 17.896 (−58%), con la pioggia 6.170 (−70%).
- Foto: `giro1341-partita-16bit-prima-dopo-412.png`.

**Provato e tolto.**
- polygonOffset sulle facce dello stadio sullo stesso piano (il rimedio del 1241): azzerava le coppie del censimento, ma a 16 bit faceva sparire le righe del campo sotto le strisce del prato e copriva file di sedili.
- Strati del prato spinti indietro e sciarpate tirate avanti: nessun effetto misurabile una volta allontanato il piano vicino.

**Guardiano** `npm run lampeggi-1341` (~5 min). Ha due controlli, ognuno con il suo braccio rosso.
1. `near-1341.mjs`: 24 scene vere, 144 pose della regia. Ogni posa è disegnata col piano del gioco e con 10 cm; conta i pixel diversi quando un oggetto sta più vicino del piano. Risultato: 0 tagliati, piano allontanato in 136 pose su 144. Il braccio rosso (`__CPM_NEAR1341X=3`) taglia.
2. `zfight-partita-1341.mjs CPM_DIFF=1`: ferro e arco sotto il tetto di 12.000 pixel. Il rosso è `__CPM_NO_G1341C`: 17.710 e 16.572.

**Altre verifiche.**
- Fotogrammi al secondo: nessun calo (rosso 11 e 10,5, verde 10 e 14, nel rumore del banco).
- Verdi: test:logic 81/81, partita-vera 2/2.

**Sonde.**
- `zfight-partita-1341.mjs`: censimento analitico, `CPM_DIFF`, `CPM_CHI` (chi sbaglia), `CPM_JIT`, `CPM_TOD`/`CPM_WFX`, tipi di stadio.
- `lib/zfight-1341.mjs`: analisi condivisa con `zfight-1241`.

**Resta.** A 16 bit restano 3.400-13.000 pixel sbagliati per stadio: sciarpate appoggiate ai gradoni, facce delle tribune lontane, folla. Toglierli tutti vorrebbe una profondità logaritmica, che costa sui telefoni. Non posso confermare quanti telefoni veri abbiano la profondità a 16 bit: i recenti di solito hanno 24 bit.

## Giro 1342 · PO-1569 — mani, dita e compenetrazioni fuori partita: nessun difetto riprodotto

**Dita** (`mani-1029.mjs`): 16 scene, 8 s ciascuna, corpi accesi, 412 px.
- La sonda ora legge anche lo scheletro Biped dei corpi del galà (`Bip01_*`). Prima li saltava, quindi «corpi 0».
- Risultato: nessuna falange piegata oltre 115°, nessuna coppia di dita fuse (minimo 0,17 palmi), nessuno scatto. Nella parata ci sono 2 scatti su 914 passi, già noti al giro 1029.

**Compenetrazioni** (sonda nuova `compenetrazioni-1342.mjs`): 21 scene. Ogni due fotogrammi misura cinque casi.
- Mano dentro un mobile a scatola: 0, la più vicina sta a 4 cm sulla scrivania dell'ufficio, quindi la misura vede.
- Mano dentro il proprio busto: 0, minimo 0,064·H nella festa.
- Mano dentro la propria gamba: 0, minimo 0,065·H.
- Mano dentro un altro corpo: 0, minimo 0,134·H negli autografi.
- Corpi fusi: 0.
- Le foto a 412 di firma, festa, autografi, galà vincitore e fisioterapia confermano.

Niente da correggere, quindi nessuna modifica al gioco. Pullman, aereo e sorteggio non hanno corpi con scheletro.

## Giro 1343 · PO-1570: apertura delle scene fuori partita, velo dal primo fotogramma

**Censimento** con la sonda nuova `apertura-1343.mjs`: 20 scene, processore ×4, 412 px, corpi accesi, a freddo e a caldo. Per ogni scena misura velo, compiti lunghi, intervalli fra fotogrammi, memoria all'uscita e «Salta».
- **Memoria all'uscita:** a caldo resta al massimo 0,8 MB, quindi torna tutta. A freddo restano 2-25 MB: è la cache dei modelli, voluta.
- **Difetto riprodotto** in 12 scene coi corpi (firma, spogliatoio, ufficio, impegni, ospedale, scuola, infermeria, autografi, fisio, festa, spot, beneficenza):
  - prima si vede la stanza VUOTA: a freddo per 3-10 s, a caldo per 1,2-7,3 s;
  - poi la scena diventa NERA (velo del giro 1029) finché i volti non sono pronti;
  - solo dopo compare la scena.
- **«Salta» a caldo** arrivava dopo 1,3-5,4 s, perché i corpi si costruivano nello stesso compito del montaggio.
- **Più lente** (da trattare a parte): ritiro, autografi, parata e festa, con fotogrammi oltre 200 ms a ×4.

**Correzione** (src/16):
- Una scena che chiede i volti (`voltiPronti225`) mette il velo già dal primo fotogramma. Lo toglie solo quando c'è un corpo in scena e i volti sono pronti.
- Tetto dei volti: 10 s da quando arrivano i corpi, e 10 s anche se i corpi non arrivano mai.
- La preparazione delle teste della partita non conta come scena.
- I volti «già pronti» rispondono dopo un fotogramma disegnato, così testi, «Salta» e puntini compaiono prima della costruzione dei corpi.

**Misure** (stanza vuota visibile):
- Rosso: firma 3,9 s a freddo e 2,1 s a caldo; spogliatoio 3,9 s a freddo e 1,0 s a caldo.
- Verde: 0 ms in tutte e 12 le scene.
- La durata del nero finale non cresce. Esempi a caldo: ospedale da 5,0 a 4,9 s, scuola da 4,0 a 2,9 s.
- «Salta» a caldo, verde: firma da 2,8 a 0,6 s, autografi da 5,4 a 0,4 s. Fra un giro e l'altro questo tempo varia molto, quindi non entra nel braccio rosso.

**Guardiano** `npm run apertura-1343`: verde sotto 500 ms di stanza vuota, rosso con `__CPM_NO_G1343` + `__CPM_NO_G1343S`.
- Verdi anche volti-1029, volti-1073, infermeria-1018, autografi-1184 e test:logic.
- Non girati: censimento-1029, ritiro-1029/1182, infermeria-1183, infermiera-1049, figurina-mister-896.

Foto: `giro1343-apertura-prima-dopo-412.png`. Firma a freddo dopo 2 s: prima stanza vuota, dopo velo coi puntini; a 20 s, scena completa.

## Giro 1344 · PO-1571 — il controllo anti-lampeggi non rilegge chi è fermo

**Misura (processore x4, scene montate da sole):** il controllo del giro 1241 fa fino a 8 passate per scena e ognuna rileggeva tutti i
triangoli di tutti gli oggetti: una passata bloccava fino a 360 ms nel ritiro, 250 nella firma e nella parata.
**Correzione (src/16 `_antiZ1241`):** i piani di un oggetto con la stessa geometria e la stessa matrice della passata prima si riusano.
Il risultato è identico per costruzione (stesse coppie, stessi strati: stringa dei livelli uguale nei due bracci).
**Numeri:** triangoli riletti ritiro 10.190 contro 50.938-61.128 (20%), firma 10.522-13.070 contro 45.050 (23-29%); tempo totale delle
passate ritiro 0,8 s contro 1,2 s e firma 0,6 contro 0,8 in un giro a x4 (il tempo varia fra giri, non si giudica). La parata ha il
mondo che scorre: lì non cambia niente.
**Guardiano:** `npm run antiz-1344` (ritiro e firma, verde: strati uguali e triangoli riletti <= 60%; braccio rosso `CPM_ROSSO=1`, cioè
`__CPM_NO_G1344` anche nel verde, esce rosso con 80%). Verdi anche `lampeggi-1241` (21 scene, 0 coppie) e `test:logic`.
**Foto:** nessuna, l'immagine non cambia (stessi strati, stesso polygonOffset).
**Eroe che passeggia sul posto (Antonio 22/12 23:24):** non riprodotto. Misurati piedi, ginocchia e bacino di tutti i corpi visibili
dal fischio finale vero (cerimonia compresa, non saltata) e nello scambio, anche a processore x4, e nella premiazione della coppa:
scambio 1 mm; l'unico movimento da fermo sono due piegamenti di 13-20° delle ginocchia dei due giocatori nell'abbraccio, senza alternare
le gambe (non è un passo). Festa, autografi, parata, spogliatoio: 0. Aspetto il momento preciso da Antonio.
**Restano le aperture lente:** la pittura delle maglie (`_vesti573`, src/12) rifatta a ogni apertura (1,6 s a caldo nella firma a x4) e la
cottura delle teste: sono i compiti lunghi più grossi (1,8-5,5 s a x4).

## Giro 1345 · PO-1572 — l'eroe che passeggia sul posto: i corpi di riserva

**Segnalazione:** Antonio 22/12 23:24 «Eroe passeggia sul posto senza senso in alcune scene 3d come scambio maglia e festeggiamenti».
**Perché il banco non lo vedeva:** coi corpi completi (CGTrader) le gambe della idle sono ferme dal giro 1029 e la misura dava 0. Sul
telefono, se quei corpi non arrivano (rete lenta, caricamento fallito), la partita mostra il corpo «regular» con la sua idle
(`regular-anim-idle.glb`: ginocchia 52-62 gradi, bacino 36 cm di lato) e la correzione del 1029 non passava di lì (solo URL «cgtrader»).
**Misura (partita vera, fischio finale, cerimonia e scambio senza saltarli, corpi completi rifiutati dal banco):** finestre di 1,5 s
sul posto con il corpo in quadro: 176-187 prima, 0 dopo.
**Correzione (src/11 `loadGLB` + `_idleCalmo1029(g,reg)`):** la idle dei corpi di riserva ha le gambe ferme come quella dei corpi
completi; la posa di riposo del disappunto (`_B1050`) resta quella CGTrader. Rosso `__CPM_NO_G1345`.
**Guardiano:** `npm run passi-riserva-1345` (verde <= 3 finestre, rosso >= 20: misurati 0 e 187). Foto
`giri/scene-fuori-partita/giro1345-passi-riserva-prima-dopo-412.jpg` (quattro fotogrammi della cerimonia, prima e dopo).
**Altri controlli:** test:logic verde. `passi-1029` è rosso anche sulla base senza questa modifica (quota negli highlight 6,0% contro il
tetto 5%): non dipende da qui, da guardare.
**Visto di passaggio:** nello scambio coi corpi di riserva le braccia restano larghe a T e il busto è bianco. È brutto, ma si vede solo
quando i corpi completi non arrivano.

## Giro 1346 · PO-1573 — nella foto degli autografi nessuno copia la mossa dell'eroe

**Misura (sonda `gesti-1346.mjs`, 20 scene, ossa di braccia/schiena/testa/cosce nei fotogrammi in cui due corpi si muovono entrambi):**
negli autografi l'eroe e due tifosi della prima fila avevano la stessa clip (rohr-standing-clapping) e differivano di 1,1-1,2 gradi, tre
copie in fila; altri tre alzavano il pugno con la stessa clip. 5 coppie gemelle. Altrove: ritiro 1 coppia, parata 1-3 (da guardare),
le altre scene 0.
**Correzione (src/16 `FE1023`):** clip diverse per ogni tifoso della foto; restano uguali solo i due pugni col telefono agli estremi.
Rosso `__CPM_NO_G1346`.
**Guardiano:** `npm run gesti-1346` (autografi, verde <= 1 coppia: 0; rosso >= 3: 4). Verdi anche autografi-1184, autografi-883, test:logic.
**Foto:** `giri/scene-fuori-partita/giro1346-autografi-gesti-prima-dopo-412.jpg`.

## Giro 1347 · PO-1574 — i corpi di riserva nello scambio di maglia

**Riproduzione:** partita vera con i corpi CGTrader rifiutati (`CPM_BLOCCA=cgtrader-review`, come un telefono su cui non arrivano), fischio
con `__CPM_FINE868`: in campo il corpo «regular». Tre difetti misurati, tre cause.

- **Braccia a T.** L'omero di ogni scheletro visibile stava a 1-10 gradi dall'orizzontale. La idle di riserva
  (`regular-anim-idle.glb`) ha le braccia sulla posa di riposo del corpo, che e' una T; anche jog/running restano vicine all'orizzontale,
  mentre presa alta, colpo di testa, calcio e rimessa muovono davvero le braccia. Correzione solo sulla idle di riserva (`_braccia1347`,
  src/11, dentro `_idleCalmo1029`): omero ruotato nel suo asse locale z (sinistro 80, destro 68) e gomito piegato di 15 gradi. Dopo: -71/-80.
- **Nessun gesto.** `_sterzata570` (src/12) voleva l'osso `head`; il corpo di riserva lo chiama `Head`, quindi stretta, scambio, abbraccio
  ed esultanze non nascevano e i due stavano fermi nella idle. Ora `Head` vale come `head`: si suonano fermi868, stretta868, togli868,
  scambio868, indossa868, abbraccio868.
- **Pelle bianca.** Il corpo di riserva non ha la trama della pelle: il colore del materiale e' la pelle. `appr.skin` e' una tinta da
  moltiplicare per una trama (fff2e8, ffe9d8...) e veniva letta come colore lineare: mani e viso bianchi come la maglia bianca (luminanza
  lineare 0,93). Ora: tono base `#e0b08e` per la tinta, tutti e due da sRGB a lineare (0,425).

**Guardiano** `npm run riserva-1347` (`riserva-1347.mjs`): A mediana omero <= -45° (verde -70,7, rosso `__CPM_NO_G1347` 0,8) · B l'eroe
suona stretta868 (rosso `__CPM_NO_G1347B`: nessun gesto) · C luminanza pelle <= 0,45 (verde 0,425, rosso `__CPM_NO_G1347C` 0,927). Ogni
braccio rosso esce 0 solo se la sua parte si accende.

**Verdi:** passi-riserva-1345 (0 finestre; il rosso scende da 187 a 32 perche' ora ci sono i gesti), sterzata-570, maglia-868,
scambio-1031, test:logic 81/0, tpose-196 braccio verde (3 scenari). **Non girati:** braccio rosso di tpose-196 (fuori tempo),
partita-vera, catena completa. Il corpo con la testa `Head` riceve ora anche le altre clip costruite da `_sterzata570` (finte del
dribbling, esultanze): da guardare dal vivo coi corpi di riserva.

Foto: `giri/scene-fuori-partita/giro1347-riserva-scambio-prima-dopo-412.jpg`.

## Giro 1348 · PO-1575 — rosso braccia-704 del treno grande: l'eroe saltellava dopo il suo rigore

**Rosso:** braccia-704 verde KO sul treno (corsa 51155370941) e anche sul banco: quota dell'eroe 0,167-0,18 u nella serie dei rigori
(limite 0,05). **Causa misurata** (trappola sulla quota dell'eroe, sorgente: il blocco della serie in src/12): dopo il rigore segnato
il tiratore fa il saltello procedurale (0,18 u) a braccia alzate; col corpo 3D le braccia sono del manichino nascosto, a schermo il
corpo nella idle rimbalza a braccia giù (suola a 0,095). **Correzione:** col corpo 3D (`_glbDriven`) la quota resta a terra, come al
giro 482. Rosso `__CPM_NO_G1348`. **Guardiano:** braccia-704 ha un terzo braccio (dopo i primi due: tre pagine insieme facevano
scadere la scelta) che col rosso 1348 deve rivedere il saltello: verde quota 0,018 · rosso 0,13. Nessuna foto: il difetto è un
movimento verticale di 18 cm, il numero lo dice meglio di un fotogramma.

## Giro 1349 · PO-1576 — rosso sguardo-891 del treno grande: il capitano guardava due compagni su tre

**Rosso:** sguardo-891 SPAZIA (almeno 3 compagni guardati) falso sul treno e sul banco (guardati [3,1], sguardo 3,36 s). **Causa
misurata:** nello spogliatoio della sconfitta il capitano parla 3,6 s (TEMPI879, cap→scelta) e cambiava compagno ogni 1,7 s di
sguardo: il terzo arrivava a 3,4 s, cioe' c'era o no secondo i fotogrammi (sul banco 3,36 → due, 3,57 → tre). Difetto vero anche sul
telefono: l'ultimo sguardo durava 0,2 s. **Correzione:** cambio ogni 1,15 s (tre-quattro compagni per discorso). Testimone `t3` (quando
arriva il terzo). **Guardiano:** sguardo-891 SPAZIA vuole il terzo compagno entro 3,0 s; terzo braccio rosso `__CPM_NO_G1349`
(1,7 s): t3 3,48 → SPAZIA rosso. Verde t3 2,35, quattro compagni. Verde anche gesti-sguardi-992 (rosso sul treno, verde qui due volte).

## Rosso pelle-1046 del treno grande (51155370941) — il controllo, non il gioco

**Rosso:** il braccio rosso non separava (mediana dL 2,4 in CI, 2,6 sul banco, soglia 2,7). **Bisezione sul banco** (solo braccio rosso,
due volte agli estremi): 6fd93d45 +4,4 · f26eb085 +2,3. f26eb085 = giro 1239, tre sagome nuove degli stadi: la squadra della prova ora
gioca in una sagoma nuova, dove le teste cotte all'ingresso escono meno chiare col fattore di prima. Con le sagome di prima
(`__CPM_NO_G1239`) il rosso torna +4,9. **Il gioco va bene:** verde -0,2 nello stadio di oggi (+2,6 senza W1046: il fattore serve
ancora). **Controllo aggiornato:** il braccio rosso si misura nello stadio della taratura (`__CPM_NO_G1239` insieme a `__CPM_NO_G1046`),
soglia invariata. pelle-1046 verde -0,2 · rosso +4,9, PASS. Numero di giro da assegnare dal treno.

## Rosso capelli-526 del treno grande (51155370941) — il controllo, non il gioco

**Rosso:** di GIORNO, ingresso in campo, un solo scatto oltre 5 punti: Reece Pearce tre quarti a sinistra, 6,0. Con le sagome di stadio di
prima (`__CPM_NO_G1239`) lo stesso scatto fa 2,5 (stesse teste, stessa trama). Foto dei due scatti affiancate
(`capelli526-pearce-stadio-nuovo-vs-prima.png` in project-files): stessa fronte, nessuna fascia; cambia il muro chiaro dietro la testa.
I pixel «chiari» del confine sono una macchia di luce sulla fronte, non una fascia. **Controllo aggiornato:** capelli-526 giudica le trame
dell'attaccatura e si misura nello stadio della taratura (`__CPM_NO_G1239` su tutti e quattro i bracci, soglie invariate;
`CPM_STADIO_NUOVO=1` per lo stadio di oggi). Verde (giorno ingresso entro 5) · rosso 37 punti, PASS.

## Rosso attaccatura-414 del treno grande (51155370941) — il controllo, non il gioco

**Rosso:** di NOTTE un solo scatto oltre 5 punti: l'eroe (testa rasata) tre quarti a sinistra, 7,2. Con le sagome di stadio di prima
(`__CPM_NO_G1239`) lo stesso scatto fa 0,3. Foto affiancate (`attaccatura414-eroe-stadio-nuovo-vs-prima.png`): stessa testa, nessuna
fascia, cambia la luce dall'alto sulla calotta. **Controllo aggiornato** come capelli-526: si misura nello stadio delle soglie
(misura-414 ora legge `CPM_FLAGS`), soglie invariate. Verde notte e giorno entro 5 · rosso 7,0-11,4, PASS.

## Rosso gigante-212 del treno grande (51155370941) — il controllo, non il gioco

**Rosso:** «81 corpi fuori misura» nella parata col pullman, tutti `Body<Bimbo<bimbo` a 1,15-1,24 m: sono i bimbi fra i tifosi del giro
1163 (bimbo1108, `userData.bimbo1108`), voluti. Il testimone `misuraCorpi212` (src/12) nelle scene senza funzione «chi» li dava
«sconosciuti», quindi adulti con statura minima 1,45. Sul banco non usciva perche' il clone locale degli asset non aveva `bimbo-lod.glb`
(rifatto `asset-prendi`). **Controllo aggiornato:** un corpo sotto una radice con `userData.bimbo1108` e' «bambino» ([1,05 · 1,45] m).
Rosso `__CPM_NO_G212B` (terzo braccio di `npm run gigante-212`, `CPM_ROSSO_BIMBI=1` sulla parata): 6 bimbi fuori misura → visto.
Verdi le quattro parti (trasferta-tel, casa-pc, festa-vera-tel, cerimonie-tel) e il rosso del gigante; test:logic verde.

## Rosso infermiera-1049 C del treno grande (51155370941) — causato dal mio SF4, corretto il controllo

**Rosso:** C «pelle sul braccio» 161-167 px (soglia 3) nel braccio verde. **Causa misurata:** il pezzo SF4 (f9230466, braccia a riposo
anche sul medico) tiene il braccio a 12°: la mano sale nel riquadro del braccio e il taglio fisso al 65% prendeva il polso, sotto la fine
diagonale della manica (`infermiera1049-polso-sotto-manica.png`). Con `__CPM_NO_GSF3` C = 0. Non e' pelle sotto la manica (il difetto
del giro 1049): e' il polso. **Controllo aggiornato:** conta la pelle che ha MANICA SOTTO nella stessa colonna (manica grigia scura cercata
nella sola foto con le luci, dentro il riquadro del braccio e sopra il taglio: le due foto non sono lo stesso fotogramma, il medico
respira). Verde 0 · con `__CPM_NO_GSF3` 0. Il rosso del guardiano resta B (gambe dal rovescio 2,1-2,3%); C non aveva un rosso proprio
neanche prima (con la posa di prima e `__CPM_NO_G1049` C = 0): lo dico.

## Giro 1500 / PO-1727: gavettone-895 (interruttore `__CPM_NO_G1500`)
- Difetto vero: mentre versa, il secchio passava a 0,09-0,10 m dal centro della testa di chi lo porta (raggio della testa 0,11): entrava nella faccia. Rosso anche sulle basi c83313ba e 6fd93d45.
- Causa: in cima all'arco (src/16, giro 895) il secchio si portava a `GAV887.versa` (0,46 dietro la testa del festeggiato), cioe' troppo vicino al portatore.
- Correzione: in cima il punto e' `VERSA1500`=0,40 (6 cm piu' verso il festeggiato). Distanza dalla testa del portatore 0,127 m (eroe) e 0,119 m (compagno); l'acqua cade piu' vicina al festeggiato di prima (foto). Scartata una prima prova con spostamento di lato in cima: l'acqua cadeva accanto al festeggiato.
- Controlli: gavettone-895 terzo braccio `rosso1500` (VISO rosso col vecchio punto), verdi gavettone-887 e gavettone-930 (il suo braccio rosso arma anche `__CPM_NO_G1500`).
- Foto 412 px: giri/scene-fuori-partita/gavettone895-prima-dopo-412.jpg.

## festa-1185 (solo il controllo)
- Il gioco va bene: la festa aggiunge le stesse cose di prima (3 chiamate, 0,01 Mpx).
- Il rosso veniva dal confronto fra due pagine: le mappe testa+capelli dei corpi finiscono a 512 o a 1024 secondo l'ordine in cui arrivano la riduzione a 1024 (giro 1035) e la tinta della pelle, da 6,7 a 9,9 Mpx in tutto anche nello stesso braccio; e il primo braccio pagava il carico del banco (8,3 contro 11,7 fotogrammi/s con un altro guardiano accanto).
- Ora C conta le trame senza le mappe testa+capelli (stampate a parte) e i bracci girano verde-rosso-rosso-verde, con la pagina migliore per i fotogrammi. Soglie invariate. Verde con un altro guardiano accanto (11,7 contro 12,3; 4,66 contro 4,65 Mpx).

## Giro 1501 / PO-1728: passi-1029, l'arbitro che sobbalza (interruttore `__CPM_NO_G1501`)
- Difetto vero, riprodotto: in fase di scelta il controllo segnava 7-8% di secondi-corpo «sul posto» (soglia 5%, alla nascita 1,5%). Quasi tutti venivano dall'arbitro: bacino da 0,99 a 1,06 m e piedi da 0,11 a 0,18 m insieme, una volta al secondo, cioe' il corpo intero che si stacca da terra di 6,5 cm.
- Causa: l'ondeggio procedurale del 7.x (`refMesh.position.y=|sin|*0,07`, piu' un'inclinazione) si copiava sul corpo vero dell'arbitro, che ha gia' la sua clip di respiro.
- Correzione (src/12): col corpo vero (`_glbDriven`) niente sobbalzo e niente inclinazione. Misura: 8% -> 1,0-1,7%, arbitro 0.
- Controllo: passi-1029 ha un terzo braccio (`CPM_ROSSO_ARB`, arbitro di prima): verde arbitro 0, rosso arbitro 5,4%. Il difetto e' un movimento verticale di pochi centimetri: in un fotogramma fermo non si vede, i numeri sono quelli sopra.

## mister-215 (solo il controllo)
- Il gioco va bene: 5 allenatori, 5 figurine, nessuna icona. Il controllo contava le righe con la parola «Fiducia» e il riquadro che legge comprende ora anche la sfida «Fiducia del mister 90 o più» (6 contro 5). Ora conta «Fiducia» seguita da un numero. Verde 5/5, rosso 5 icone.
- esultanza-651 e esultanza-656: verdi qui, verde e rosso come attesi, senza modifiche.

## eroe-gambe-1029 (solo il controllo)
- Il rosso non si riproduceva (1,7 s, serve >= 3) perche' la sonda restava ferma sulla prima punizione: dalla 7.999.460 i piazzati li batte il compagno e la loro scheda non scade, e con la politica «mano» nessuno premeva (scelta dal 105° al 330° secondo, 18 s di esito in tutto). Ora dopo 20 s sulla scheda di un piazzato la sonda la risolve come misura-304. Verde 0,4 s su 166 s, rosso 10,3 s. Soglie invariate.
- Altri verdi qui, senza modifiche: volti-1053, tunnel-245 (verde e due rossi, da solo: insieme supera i 9 minuti), tunnel-285, tunnel-304, bordo-752 (da solo; con tre controlli accanto il costo per fotogramma esce a 1,36 contro 1,15).

## Giro 1502 PO-1742: il colpo di testa fuori esce di poco anche col portiere uscito

Segnalato da fuori-1165 sulla scena gi7 («Stacco sul primo palo»): col banco carico il pallone si fermava a 4-6 m dal palo.

- **Misura.** Il pallone non scivola dopo la linea (al massimo 0,3 m): e' il bersaglio scelto al colpo che e' largo. Non dipende dal
  carico ma da dove sta il portiere quando l'eroe sceglie: sul banco senza attesa e' ancora sulla linea (0-1 giri del pressing di scena),
  dopo 4 giri (cioe' in partita vera, dove la scena si legge per qualche secondo) la scena lo porta a x 93 logico, 5,5 u fuori.
  Testimone dei candidati: da li' il colpo di testa gli passa a quota 2,63-2,70, sul filo della soglia di quota della portata (2,6 ± 0,25).
  Tutti i punti da 0,7 a 3,4 m fuori dal primo palo erano liberi dal portiere (3,6-4,9 u) ma «ambigui» per la sola quota; il primo
  «fuori vero» stava a 3,4-7,5 m dal palo, oltre il tetto del giro 367 (2,25 m da 12,5 m).
- **Correzione** (src/12, blocco del giro 367): se il «fuori vero» supera il tetto, vince il punto libero dal portiere (`_ok367`, la
  stessa condizione: il tuffo, se parte, non lo tocca) piu' vicino al palo sotto il tetto. Interruttore `__CPM_NO_G1502`.
- **Guardiano** `npm run testa-fuori-1502` (scelta dopo 4 giri del pressing, tre tiri per braccio): verde 3/3 a 0,72 m dal palo, rosso
  3/3 a 4,0-5,0 m. Verdi anche fuori-1165 (7+7), tiri-367, portiere-223, portiere-265, portiere-295.
- Foto `giri/scene-fuori-partita/testa-fuori-1502-prima-dopo-412.jpg`: prima pallone fermo a 7,45 m dal palo contro il cartellone,
  dopo 0,72 m, accanto al palo (il testo dell'esito dice gia' «Tiro fuori di poco»).

## Giro 1503 PO-1743 ritirato (23/12)

La camera dell'esultanza che guardava dove arriva chi corre verso l'eroe (commit 7eca6eb4 e 19af0cda) è stata tolta. Sulla corsa di prova 51321223903 esultanza-656 andava peggio di prima. badge_tap aveva il 19,5% di fotogrammi coperti, con quota 0,13 (prima 6,3% e 0,028). Lo sguardo in uscita girava a 178 gradi/s, contro un tetto di 90. In locale, a CPU ×8, sembrava migliorare (0-4,6% contro 13,8-17,4%), ma il runner non si comporta così. La copertura dipende dai tempi, e il banco qui non la riproduce come il runner. Il difetto resta aperto, da riprendere misurando sul runner.

## Esultanza su dispositivi lenti: due tentativi sul runner, nessuno tenuto (23/12)

Il difetto c'è, ma solo sul runner. Fra 2,2 e 2,65 s dall'inizio dell'esultanza corale, il compagno del posto 0 arriva al suo posto camminando sulla linea camera-eroe: a 0,8-3 u dall'eroe e 0-0,5 u di lato. Copre l'eroe per 5-8 fotogrammi.

| corsa | coperti (run/badge/airplane) | quota media | esito |
|---|---|---|---|
| base 51330964416 | 0,081 · 0,071 · 0,054 | 0,035 · 0,030 · 0,025 | rosso |
| tentativo 1 (4439ac42): giro attorno fino a 0,5 u | 0,063 · 0,045 · 0,054 | 0,026 · 0,022 · 0,025 | verde |
| tentativo 2 (d64a11ef): + lato verso cui va la camera | 0,073 · 0,045 · 0 | 0,036 · 0,022 · 0 | rosso |

Fra una corsa e l'altra la differenza è dentro il rumore: il compagno arriva comunque sulla linea, e il giro attorno non lo devia. Entrambi i tentativi sono ritirati. Il passo successivo è capire, sul runner, perché il compagno non segue il punto di passaggio. Serve un testimone col bersaglio del compagno a ogni fotogramma.

## Esultanza su dispositivi lenti, tentativo 3: il compagno entra di fianco (23/12, interruttore provvisorio __CPM_NO_G1506)

**Causa**, misurata col testimone W15 (`window.__CPM_W15`: per ogni compagno del coro a ogni fotogramma il bersaglio, la velocità e lo spostamento fatto da altri scrittori). Il compagno del posto 0 arriva dalla parte della camera, lungo la sua linea: da 20 a 9 u davanti all'eroe, 1-2 u di lato, a 7,9 u/s. Il giro attorno di prima scattava solo sotto 1,1 u di lato, quindi non partiva mai. Su un telefono lento la camera non fa in tempo a girare, e il compagno copre l'eroe per 5-8 fotogrammi.

**Correzione** (src/12, blocco del coro 2112). Se il compagno sta dalla parte della camera, a più di 1 u davanti all'eroe e a meno di 3,2 u dalla linea, corre verso un punto 3,4 u di lato (dal lato dove già sta). Quel punto sta 3 u più vicino all'eroe, al massimo un passo dietro di lui; da lì il compagno va al suo posto. Asse e lato si fissano al primo fotogramma: in una prima stesura il bersaglio girava con la camera dell'abbraccio e la inseguiva, e l'eroe diventava piccolo (0,07 contro 0,27).

**Misure sul runner** (esultanza-656, braccio di confronto `base15` sulla stessa macchina; fotogrammi con un punto coperto per run_to_crowd · badge_tap · airplane):
| corsa | correzione | base |
|---|---|---|
| 51354733554 | 0 · 0 · 0 | 0,063 · 0,063 · 0,072 |
| 51354762463 | 0 · 0 · 0 | 0,117 · 0,072 · 0,063 |

In entrambe le corse sono verdi esultanza-651, abbraccio-2112 ed esultanze-637. Qui, con la CPU rallentata x6, la base sta a 0,147-0,165 e la correzione fra 0 e 0,064. Resta il caso di chi parte largo e taglia la linea a metà strada (run_to_crowd 0,064): allargare la regola rompeva l'abbraccio (651, 2112 e 637 rossi), quindi è stata lasciata fuori.

Foto: `docs/sviluppo/esultanza-lenti-prima-dopo-412.jpg` (CPU x6, 412 px; prima il 27 copre l'eroe, dopo entra dal lato destro).

## Teste di misura sbagliata nella presentazione (23/12, interruttore provvisorio __CPM_NO_G1505)

**Come l'ho trovato.** Ho fatto il censimento di mani e fluidità sulle 16 scene fuori partita (`mani-1029`, `fluidita-1029`). Mani e dita sono a posto in tutte. `fluidita-1029` segnalava 9 «scatti della testa» di 38-40° nella presentazione, ma erano un errore della sonda: misurava l'angolo fra due quaternioni NON unitari come se lo fossero. Ho corretto la sonda (chiave per osso). Ha però mostrato il difetto vero: dopo il mixer la testa ha norma 1,000, ma al disegno ha norma 0,958-1,066.

**Causa.** La postura della serata (`vita142`, src/16: il raddrizzamento con `metti` e le rotazioni con `giro0`) riporta una rotazione di mondo nello spazio del genitore. Con la corporatura le ossa hanno una scala non uniforme, quindi il quaternione di mondo del genitore non è unitario, e il suo `invert()` (che in three r128 è il coniugato) non è l'inverso. Un quaternione non unitario scala l'osso di |q|²: la testa diventava grande fra 0,92 e 1,14, diversa da un giocatore all'altro. Lo stesso valeva, in misura minore, per bacino, colonna e collo.

**Correzione.** In `metti` e `giro0` si normalizza il quaternione del genitore prima di invertirlo, e il risultato dopo.

**Guardiano** `npm run teste-norma-1505`:
- verde: in presentazione, spogliatoio e parata le norme di bacino, colonna, collo e testa restano in [0,98 · 1,02];
- misurato: presentazione 0,996-1,004 (testa 1,000), spogliatoio 1,000-1,013, parata 0,994-1,005;
- rosso: `__CPM_NO_G1505` riporta la testa a 0,958-1,066.

**Altri controlli verdi qui:** spalle-146, presentazione-225 (in tre gruppi di bracci, perché tutti insieme superano i 10 minuti) e serata-261. serata-261 al primo giro ha dato un gradino al limite all'inizio del saluto (4,3° contro una soglia di 4°); al secondo giro era verde, e anche la base ha un gradino di 3-5,6° sul suo braccio rosso.

Foto: `docs/sviluppo/teste-norma-prima-dopo-412.jpg` (412 px; sotto c'è l'ingrandimento: prima la testa è più grande).

## Braccia che si contorcono (giro 1580 · PO-1807, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»)

Censimento con la sonda `braccia-cens-1580.mjs`: per ogni disegno, corpo e lato la piega del gomito nel suo piano, il gomito all'indietro, il polso, le braccia dentro il proprio busto o in quello di un altro, gli scatti. Le scene: 15 montate da sole (presentazione, spogliatoio, festa, infermeria, fisio, firma, ufficio, autografi, parata, spot, ospedale, scuola, beneficenza, bordocampo, ritiro), la cerimonia di campionato e il fischio vero con lo scambio di maglia, coi corpi completi e con quelli di riserva. Nelle scene montate da sole i corpi di riserva non compaiono, perché la scena aspetta i corpi completi.

Il difetto più grande era l'abbraccio dello scambio di maglia. Le mani avevano il bersaglio sulla retta del petto dell'altro, col gomito in basso, e per 2,5 s l'avambraccio destro di entrambi attraversava il busto dell'altro, a 6-8% della larghezza delle spalle dal suo asse. Correzione in `_abbraccio1025` / `_ik1025` (src/12):
- la destra va sulla scapola sinistra dell'altro, col gomito che passa sopra la spalla;
- la sinistra va dietro il suo fianco destro, col gomito sotto l'ascella;
- l'omero ruota sul suo asse finché la cerniera del gomito, quella della posa della clip, non sta nel piano spalla-gomito-mano.

Senza la rotazione dell'omero il gomito si piegava di lato o all'indietro (14-22 fotogrammi per braccio). Dopo la correzione la distanza minima dall'asse del busto dell'altro sale a 0,23 e non resta nessun gomito fuori dal suo piano.

Guardiano unico `npm run braccia-1580`, che gioca tre partite in parallelo:
- verde: 0 gomiti fuori dal piano, 0 braccia dentro un altro busto;
- rosso A `__CPM_NO_G1580`: 42 fotogrammi con un braccio dentro un altro busto, minimo 0,064;
- rosso B `__CPM_NO_G1580B`: 76 gomiti fuori dal piano.

Foto `abbraccio-1580-prima-dopo-412.jpg`. Il codice è in comune con il coro dell'esultanza in partita. Verdi: abbraccio-2112, abbraccio-1279, scambio-1025, scambio-1031, maglia-868, test:logic. `esultanze-577` è rosso anche sulla base («ginocchia577: piedi su 58,4 cm»), non per le braccia.

Restano da guardare:
- con i corpi di riserva l'abbraccio viene dalla clip, non dall'IK, e il braccio entra ancora nel busto: distanza minima 0,11;
- autografi: un corpo col gomito fuori dal piano fino a 90° verso i 12 s;
- parata: polsi a 91-100°;
- ritiro: due gomiti piegati all'indietro a piega bassa (22-26°).

## Bambini che applaudono a polsi incrociati (giro 1581 · PO-1808)

Strisce di fotogrammi di 17 scene a CPU x4 (sonda `strisce-braccia-1580.mjs`): l'unico difetto netto era l'applauso dei bambini
in ospedale e a scuola. Causa misurata: il bimbo copia le rotazioni del pilota adulto, ma ha braccia lunghe 1,41 larghezze di
spalle contro 0,98, quindi le mani passavano oltre il centro (2 bimbi su 3, 122-140 fotogrammi incrociati su 140). `_mani1581`
(src/16, in coda a `_tieni1108`) riporta la mano alla posizione di lato del pilota con un IK a due ossa. Guardiano
`npm run mani-bimbi-1581`: verde 0 incroci su 87 fotogrammi, rosso `__CPM_NO_G1581` 64 su 96. Foto
`bimbi-applauso-1581-prima-dopo-412.jpg`. Vale solo per i bambini: gli adulti che applaudono negli autografi li segue l'altro thread.

## Premiazione della coppa: l'applauso non batte (giro 1582 · PO-1809, Antonio 23/12 «festeggiamenti alla vittoria di una coppa»)

Riprodotto con la premiazione forzata (Coppa Nazionale, corpi accesi, camera del gioco, sonda `coppa-strip-1582.mjs`). Chi suona
`applauso577` (l'eroe prima del passaggio, i compagni con `ci%3===1`) resta fermo sull'ultimo fotogramma della clip: mani aperte
all'altezza della gola, gomiti in fuori; nella clip le mani non si toccano mai (distanza minima 0,63 larghezze di spalle, alla fine
0,79). `_applauso1582` (src/12) porta le mani con l'IK davanti al petto e le fa battere (2,2 battiti al secondo, fase diversa per
maglia). Misura sui 4 compagni che applaudono: distanza minima 0,24-0,27, mani 0,38 sotto le spalle; rosso `__CPM_NO_G1582`
0,76-0,77 e mani all'altezza delle spalle. Guardiano `npm run applauso-1582`. Verdi anche festa-composta, premiazione-132,
passaggio-coppa-137 (al primo giro rosso per un campionamento vuoto dopo l'attesa di memoria, verde al secondo). Foto
`coppa-applauso-1582-prima-dopo-412.jpg`. Restano: braccia al cielo tutte uguali coi polsi molli, presa della coppa dell'eroe,
macchie chiare sulle maglie, altre coppe e dopo i rigori.

## Premiazione della coppa: braccia al cielo tutte uguali (giro 1583 · PO-1810)

Misurato con la sonda `cielo-1583.mjs` (premiazione forzata, ossa dei corpi visibili, nel riferimento del corpo): i cinque compagni con
`cielo577` erano copie (direzioni di omero e avambraccio uguali entro 0,02), omero dritto in su e avambraccio piegato avanti e verso il
centro di circa 33 gradi, mani aperte e molli (dita a 16 gradi). `_cielo1583` (src/12) dà a ciascuno una posa sua, scelta dal numero di
maglia con piccole differenze: V a pugni chiusi, un pugno al cielo con l'altro braccio giu', braccia larghe a mani aperte, mani giunte
sopra la testa. Braccia con l'IK del 1025, polso in linea con l'avambraccio, dita chiuse a pugno attorno all'asse del palmo misurato
sulle ossa (`_mano1583`, si disfa in testa al fotogramma con `_dis1583`). Pose ferme: un primo tentativo col pugno che spingeva e
l'applauso sopra la testa portava `festa-composta` (alzata) a 0,057 sul tetto di 0,05 (decisione PO 10/12 «fermi, al più braccia al
cielo»). Risultato: 4 pose diverse su 5 e 2 corpi col pugno chiuso (dita 138-143 gradi); rosso `__CPM_NO_G1583` 1 posa e nessun pugno.
Guardiano `npm run cielo-1583`. Verdi festa-composta (alzata 0,000), premiazione-132, passaggio-coppa-137; esultanze-577 rosso per le
ginocchia come sulla base. Foto `coppa-cielo-1583-prima-dopo-412.jpg`.

## Premiazione della coppa: l'eroe alza il trofeo a braccia rigide (giro 1584 · PO-1811)

Misurato con `alza-1584.mjs` (Coppa Nazionale, corpi accesi, ossa del corpo visibile): con `mx-victory` gomiti a 171 gradi, braccia
parallele (13 gradi fra gli omeri), spalle tirate su (spalla 0,17 larghezze sopra la base del collo, clavicole a 44 gradi), polsi 24 cm
sotto i manici e 7 cm fuori dalla base. I manici non si possono raggiungere: con le braccia tese il polso arriva 0,24 u sotto, e la
coppa non può scendere perché coprirebbe la testa (regola del volto). Quindi la coppa si tiene per la base, come si fa con le coppe
alzate al cielo: `_alza1584` (src/12) abbassa le clavicole (a metà peso), porta i polsi con l'IK ai lati della base (sul bordo per il
piatto di campionato), gomiti piegati e in fuori, dita chiuse attorno alla base. Dopo: polsi a 0,6 cm dal punto di presa, gomiti a
138-143 gradi, 30 gradi fra gli omeri, spalla a 0,08. Guardiano `npm run alza-1584` (rosso `__CPM_NO_G1584`: gomiti 171). Verdi
coppa-mani-191, premiazione-palco-191, cerimonie-192, premiazione-1186 (da solo; con tre prove in parallelo il costo in fotogrammi
era sotto soglia). Foto `coppa-alza-1584-prima-dopo-412.jpg`.

## Premiazione della coppa: la «macchia bianca» sul petto dei compagni (giro 1585 · PO-1812)

Guardata da vicino (camera davanti al petto, corpi accesi) e misurata con un disegno a colori-UV (ogni pixel della maglia dice quale
pixel della sua trama mostra): la macchia bianca bordata di scuro a metà petto sono i pixel 76-79, 151-153 della trama, cioè la scritta
dello sponsor. Sui tre livelli del corpo (lod0/lod1/lod2, stessi UV) il davanti della maglia ha due strati: fuori (UV u 0,64-0,82,
normali verso fuori, due pannelli con la cucitura al centro del petto) e la fodera (UV u 0,3 v 0,6, normali verso dentro, 5 mm più
indietro). Il giro 1090 dipingeva il marchio a (310,622)/1024, che è la fodera: da fuori il marchio non si vedeva mai, e ne usciva solo
la striscia che passa dalla cucitura (e una seconda di lato). Ora il marchio si dipinge dalla mappa del corpo (angolo attorno al busto,
altezza, come i motivi del 061), nel fondo della squadra (una volta, non per numero), con 4x4 campioni per texel: finisce sul davanti di
tutti e due gli strati. Misura (6 compagni): prima scritta 0,6% del petto e forma 0,34-0,41 (striscia alta e stretta); dopo 4,8-6,1% e
forma 5,4-5,9 (scritta larga), 5 compagni su 6 (il sesto ha il braccio davanti). Rosso `__CPM_NO_G1585`. Guardiano `npm run maglie-1585`.
Verdi sponsor-1090, kit-061, maglie-numero, nome-maglia-2112, test:logic. Limite: la trama della maglia è a 256 (scelta del 13/12), e sul
davanti esterno la scritta è alta 5 texel: si legge, morbida. Restano: punte bianche all'orlo (i pantaloncini passano attraverso la
maglia), puntini color pelle dove il corpo buca la maglia vicino al collo. Foto `coppa-sponsor-1585-prima-dopo-412.jpg`.

## Giro 1586 · PO-1813 — punte bianche sull'orlo della maglia (premiazione coppa)

**Difetto (foto di Antonio 23/12 20:12):** sull'orlo delle maglie dei compagni salivano punte bianche.
**Causa misurata:** sono i pantaloncini. Nascosti i pantaloncini l'orlo è dritto; il disegno coi numeri dei triangoli indica
i triangoli 299 e 304 dei pantaloncini (livello di dettaglio 2), con i vertici sui fianchi già fuori dalla maglia da fermi
(raggio 0,160-0,167 m contro 0,155-0,166 della maglia). In più la maglia pesa per il 60-68% sulle cosce e i pantaloncini
sul bacino: in movimento le due superfici si spostano in modo diverso.
**Correzione:** `_orlo1586` (src/11, in `loadGLB` sul solo kit-adapter): la parte dei pantaloncini coperta dalla maglia
(da 3 mm sotto l'orlo) prende i pesi del vertice di maglia più vicino, e quella sopra l'orlo sta almeno 12 mm dentro la
maglia (raggio misurato con un raggio orizzontale dall'asse contro i triangoli della maglia). Sotto l'orlo nessun vertice
si sposta (un primo tentativo che li spostava faceva strisce di pelle). Interruttore `__CPM_NO_G1586`.
**Guardiano:** `npm run orlo-1586` — premiazione forzata, 6 compagni, camera davanti, maglia in colori-UV e pantaloncini in
verde pieno; nella fascia del 12% più basso della maglia si contano i pixel verdi. Verde: media 0,16%, peggiore 0,38%
(soglie 0,6% / 1,2%). Rosso `__CPM_NO_G1586`: media 2,73% (soglia ≥ 1,5%).
**Altri verdi:** maglie-1585, kit-061, test:logic.
**Foto:** `docs/sviluppo/coppa-orlo-1586-prima-dopo-412.jpg`.
**Resta:** puntini color pelle di 1-3 px vicino al collo (il corpo attraversa la maglia), non toccati.

## Giro 1588 · PO-1815 — lo sponsor sul petto grande e nitido in tutte le scene

**Richiesta (Antonio 23/12 22:34):** «lo sponsor non si vede bene, anche negli spogliatoi ad esempio...».
**Misurato prima:** nello spogliatoio e in partita il marchio stava nella trama della maglia a 256 px (scelta del 13/12 per la
memoria): da vicino una macchia coi bordi sbavati, sulle fasce chiare quasi persa. Nella presentazione la maglia era a tinta
unita, senza marchio. Le nazionali passavano da `sponsorMaglia1090` come un club e prendevano un marchio di club.
**Correzione:**
- `_decal1588` (src/12, dentro `kitCG489`): il marchio è uno strato a parte, una griglia di 33x9 punti appoggiata 3 mm fuori dal
  davanti della maglia (raggio dall'asse del busto contro lo strato più esterno), con una trama sua di 512x158 condivisa per
  marchio e colore. La memoria delle maglie resta quella a 256 px: in più c'è una trama piccola per marchio e una geometria
  minuscola per livello di dettaglio. In partita costa un disegno in più per corpo con marchio.
- La lettera di mezzo si spezzava: i due teli del davanti hanno ossa diverse ai lati della cucitura e in posa si accavallano
  (provato a lisciare i pesi su 7, 11 e 25 colonne: piega sempre). Ora la toppa prende i pesi del busto sommati e ridotti alle
  due ossa principali, uguali per tutti i punti: segue il busto come un pezzo stampato.
- Scritta bianca su maglia scura, scura su maglia chiara, sempre col bordo in contrasto.
- Presentazione (src/16): i corpi della serata, portiere escluso, portano lo sponsor di maglia del club.
- Nazionale (src/06): `sponsorMaglia1090` non dà marchio a una squadra con id «-nt», id «nt» o lega «Nazionale». Interruttore
  `__CPM_NO_G1588N`.
- Il cambio di sponsor in carriera arriva al petto per costruzione: tutte le vie leggono `window.__CPM_EROE23.sponsor`.
**Guardiano:** `npm run sponsor-1588`. Primo piano dal davanti, disegnato col decalco e senza; la differenza è la scritta.
Verde: spogliatoio, presentazione e partita (casa, trasferta, portiere) con larghezza 0,52-0,55 delle spalle, centro entro 0,07,
contrasto 89-144 su 255, bordi netti 97-100%; carriera PRIMOMARCHIO → SECONDOMARCHIO; Nazionale senza marchio. Le maglie con la
scritta coperta (busto chinato, braccia davanti: meno dell'85% visibile) non si giudicano. Rosso `__CPM_NO_G1588` (marchio
dipinto nella trama): nessuna scritta come strato; rosso `__CPM_NO_G1588N`: Italia, Brasile e le altre col marchio di un club.
**Altri verdi:** sponsor-1090 (24 maglie su 24 col marchio), kit-061, maglie-numero, nome-maglia-2112, orlo-1586, test:logic 81/81.
`maglie-1585` ora gira con `__CPM_NO_G1588`: misura la via di riserva, il marchio dipinto, che resta per i corpi senza decalco.
**Foto:** `docs/sviluppo/sponsor-1588-prima-dopo-412.jpg`.
**Restano da guardare:** festa e scambio di maglia (stessi corpi della partita, quindi stessa via), maglie appese nello
spogliatoio, figurine, corpi di riserva (senza maglia CGTrader: niente marchio).
