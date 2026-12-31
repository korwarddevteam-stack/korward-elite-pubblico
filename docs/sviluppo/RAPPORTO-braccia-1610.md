# Braccia nelle altre scene 3D (giri 1610-1619 · PO-1837/1846, giro 1710 PO-1937)

Richiesta di Antonio, 23/12: «mi raccomando alle scene 3D, al movimento del braccio e relativa posizione umana, in molte scene sembrano controrcersi».
Scene: ritiro, autografi, parata, festa, spogliatoio (la premiazione e la partita sono di altri thread).

Strumento: `tests/visual/braccia-passi-1610.mjs`, stesse righe di `braccia-cens-1580` ma con l'orologio della pagina a passi di 1/30 s
(400-480 disegni in 45 s invece di 10-20) e foto ingrandita di un corpo dalla camera vera del gioco.

## 1610 · Il braccio quasi disteso tremava (src/12 `_spalle146`)
- Causa: con la clip a 1-3 gradi di piega la regola delle spalle deve piegare il gomito di 6-20 gradi, e il piano del gomito era rumore.
- Misura (ritiro, 6 s): gomiti di lato o all'indietro 77 fotogrammi → 0; l'omero saltava di 20-26 gradi fra due fotogrammi.
- Sotto 25 gradi il piano passa in modo continuo alla cerniera dell'osso; sopra 40 e' quello della clip, come prima.
- Rosso `__CPM_NO_G1610`. In foto ferma non si vede: e' un tremolio.

## 1611 · La corsa si fermava un fotogramma a ogni falcata (src/11 `loadGLB`)
- Causa: le clip che girano in tondo hanno la prima chiave a 1/24 s: a ogni giro 0,042 s di posa ferma, poi lo scatto.
- Misura (ritiro, 6 s): fotogrammi fermi in mezzo alla corsa 50 → 0. Vale anche in partita (passo, corsa, passi di lato e all'indietro).
- I gesti non sono toccati. Rosso `__CPM_NO_G1611`.

## 1612 · Il volto a mosaico (src/16 `_veste470`)
- Visto guardando il ritiro da vicino: la trama del ritratto finiva sulla testa vecchia finche' non arrivava il file della geometria.
- Misura (ritiro, file trattenuti 2,5 s): 22 fotogrammi, fino a 3 visi insieme → 0. Rosso `__CPM_NO_G1612`.
- Foto: `volto-1612-prima-dopo-412.jpg`.

## 1613 · Autografi: mani sulla faccia e sciarpe come tavole (src/12 `_mani1613`, src/16 `_sciarpa1613`)
- Sciarpa: due assi rigide agganciate con gli assi dell'osso del collo, di traverso davanti ai volti (156 letture storte su 156 → 0). Ora e' una
  striscia a bande coi colori del club, sulle quote misurate del petto, che segue il busto.
- Applauso: due clip battono le mani davanti alla bocca. `_spalle146` ha un terzo argomento facoltativo che abbassa le due mani davanti al petto
  quando sono vicine; lo usano solo gli autografi (partita e altre scene identiche). Letture con le mani sulla faccia 209 → 47 (resta la clip che alza la mano).
- Guardiano `autografi-1613`, rosso `__CPM_NO_G1613`. Foto: `autografi-1613-prima-dopo-412.jpg`.
- Verdi: autografi-1613, autografi-1023, autografi-1184, spalle-146, mappa-unica, check-src.

## 1614 · Parata: il braccio che scattava (src/12 `_spalle146`)
- Causa: la spalla alta scende sotto il tetto solo se la mano della clip resta a portata. Con la mano sotto la spalla e il braccio quasi disteso la
  risposta passava da zero a tutto in un fotogramma: gomito 10 → 63 → 10 gradi, omero 27 gradi.
- Ora scende sempre, e a braccio quasi disteso la mano scende con lei. Colpi in 9 s: 5 → 0. Toglie da sola anche quasi tutti i gomiti storti del 1610.
- Vale per ogni corpo che passa da `_spalle146`, anche in partita. Guardiano `spalla-1614`, rosso `__CPM_NO_G1614`.

## 1615 · Parata: maglie del colore del club (src/16 `_maglia1615`)
- Il colore passava due volte in lineare e la curva dei toni schiacciava i colori scuri: il granata #8a1c2b si vedeva #5f312c, marrone.
- La curva si inverte e il riflesso frontale sul cotone e' ridotto: granata #92252c, blu #1d4ed8 → #2d56cb, rosso acceso come prima (pullman-204 verde).
- Guardiano `maglia-1615`, rosso `__CPM_NO_G1615`. Foto: `maglia-1615-prima-dopo-412.jpg`.
- Verdi per 1614-1615: spalla-1614, maglia-1615, pullman-204 (M), braccia-1610 (rosso A ora con entrambi gli interruttori), autografi-1613, spalle-146,
  mappa-unica. Non finito qui per il tempo: braccia-1580 (tre partite).

## Giro 1616 · PO-1843 — Festa nello spogliatoio

- Applausi: eroe, #4 e #5 battevano le mani davanti alla bocca (stesse clip degli autografi). Ora davanti al petto, con una rampa di 0,3 s al cambio di gesto. Letture con le mani in faccia: 44 contro 593-625.
- Secchio: chi lo porta lo teneva DENTRO la pancia (0,16 m di maglia dentro il cono). La presa passa da 0,3 portate a 0,40 m davanti e 0,27 m di lato: 0,02 m. L'alzata e il getto non cambiano (gavettone-895 verde e rosso come attesi).
- Interruttore `__CPM_NO_G1616`, guardiano `npm run festa-1616`. Foto: `festa-1616-prima-dopo-412.jpg`.

## Giro 1617 · PO-1844 — Firma: la foto finale (src/16)
La foto con la sciarpa era così stretta che tagliava eroe, presidente e sciarpa, e i pollici bucavano la stoffa. La camera arretra finché sciarpa e
teste stanno nel quadro anche sul telefono (sciarpa fino a 0,95 del bordo contro 1,96), i pollici stanno distesi dietro la sciarpa (−1,1 cm contro
+3,4 cm davanti). Guardiano `npm run firma-1617`, rosso `__CPM_NO_G1617`. Foto `firma-1617-prima-dopo-412.jpg`.

## Giro 1618 · PO-1845 — Applausi: viso scoperto e battito che si vede (src/12 `_batte1618`, src/16)
Nella serata di presentazione chi saluta la tribuna batteva le mani davanti alla bocca, e in tutte le scene il battito era di 4-7 cm: da lontano le mani
sembravano ferme e in alcune clip non si toccavano mai. Ora l'applauso sta davanti al petto (terzo argomento di `_spalle146`, passato anche da serata e
mister della parata) e l'apertura si allarga partendo dal punto più stretto degli ultimi battiti, che diventa contatto. Serata: mani sul volto 0 passi su
60 contro 58, apertura del battito 19,4 cm contro 6,1. Vale anche per autografi e festa. La clip «clap twice hand up» resta a braccia alte.
Guardiano `npm run applauso-1618`, rosso `__CPM_NO_G1618`. Foto `presentazione-1618-prima-dopo-412.jpg`.
`presentazione-225` pretendeva le mani sopra le spalle per 1,5 s: ora chiede dal petto in su (−25 cm), perché quella posa era il difetto.
Controlli: firma-1617, applauso-1618, autografi-1613, festa-1616, firma-1019, firma-1178, serata-261 verdi; presentazione-225 verde sui bracci verde e
verde256 (bracci rossi non rifatti, oltre il tempo del banco). **spalle-146 rosso** per un solo rilievo, «panchina: nuca 0,005 > 0,005»: al limite, su una
scena che non passa il terzo argomento; non rifatto sulla base. Non girati: catena completa e partita-vera.

## Giro 1619 · PO-1846 — Galà: i presentatori non sono più statue (src/16 `_posa1619`, `_busta1619`)
Chi presentava teneva la busta di lato a braccio teso, con le dita che la bucavano, e l'altra mano ferma a mezz'aria; il collega non si muoveva mai, nemmeno
al vincitore. Ora chi presenta tiene la busta davanti a sé con due mani e la guarda ogni tanto; l'altro aspetta con le mani una sull'altra e al vincitore
si volta verso il trofeo e applaude. Busta di lato dal petto: 0 larghezze di spalle contro 0,85; polsi di chi applaude da 0,28 a 0,79 contro fermi a 1,29;
nessuno scatto (3,7 cm al massimo in 1/30 s). Guardiano `npm run gala-1619`, rosso `__CPM_NO_G1619`. Foto `gala-1619-prima-dopo-412.jpg`.
`_ik1581` ha un argomento facoltativo in più (verso del gomito): senza, i bimbi restano come prima.
Controlli verdi: gala-1619, gala-1029, gala-1175, gala-3d, gala-presentatori-516, mani-bimbi-1581, mappa-unica. Non girati: catena completa, partita-vera.

## Giro 1710 · PO-1937 · infermeria, fisioterapia e sala stampa: l'eroe seduto

Difetto: l'eroe sul lettino sembrava senza collo, con le spalle enormi e i gomiti larghi. Prima ipotesi (busto piegato in avanti) smentita dalla misura: 2 gradi.
Causa: la clip porta la testa avanti (collo-testa 51 gradi, il medico in piedi 35), le spalle 16,8 cm sotto la base del collo, le mani in punta di ginocchio.
Correzione (`_seduto1710`, src/16, una volta sola dopo la clip): collo indietro con lo sguardo invariato, spalle su, mani a meta' coscia sopra la stoffa, gomiti stretti.
In piu': il cartello «AREA MEDICA» col nome del club era coperto dalla finestra; ora sta sopra ed e' intero.

| | prima | dopo |
|---|---|---|
| collo-testa, infermeria / fisioterapia | 51,3 / 54,1 gradi | 32 / 34,6 gradi |
| spalle sotto la base del collo | 16,8 cm | 12,9 cm |
| gomiti in fuori | 5,8 cm | 2,8 cm |
| cartello coperto | 21% | 0 |

Sala stampa (stessa clip, stessa correzione, mani sul tavolo invariate): collo-testa da 43,4 a 23,1 gradi, spalle da 16,8 a 12,9 cm. Verdi anche sala-1187 e dita-sf5.
Pullman guardato: nessun difetto.

Guardiano `npm run seduto-1710` (verde e rosso `__CPM_NO_G1710`). Verdi: infermeria-1018, infermeria-1183, infermiera-1049, braccia-sf3, mappa-unica, test:logic. Non girati: catena completa, partita-vera.

![sala stampa, prima a sinistra e dopo a destra](sala-stampa-1710-prima-dopo.jpg)

![infermeria e fisioterapia, prima e dopo](infermeria-1710-prima-dopo-412.jpg)

## Giro 1711 · PO-1938 · la coppa in mano (Antonio, 23/12: «l'eroe non ha la coppa in mano»)

Difetto: l'eroe la teneva per il piede, coi pugni sotto la base: 1 dito per mano in contatto, il capitano nessuno, e nel passaggio nessuno dei due la toccava.
Causa: i manici erano fuori portata (con la coppa sopra la testa il polso arrivava 24 cm sotto) e il controllo misurava il polso, non le dita.
- Coppe cesellate del giro 1750 con `presa` (`_MAN1711`): stelo piu' corto, conca piu' fonda, manici che scendono dove arrivano le mani. Firma e gala' tengono la forma del 1750.
- `_tiene1711` / `_impugna1711`: mani sui manici (o dietro il bordo del piatto), dita e pollice chiusi sul tubo vero; capitano, passaggio, eroe, pullman scoperto.
- Salita sul palco: l'eroe volava dal prato al centro del palco in mezzo secondo. Ora stacco di 0,3 s (quello del giro 204), poi l'alzata intera dal petto a sopra la testa.
- Piatto sul pullman: oro piu' intenso (saturazione 0,40 -> 0,53).

| | prima | dopo |
|---|---|---|
| dita sul trofeo, eroe (sinistra+destra) | 1+1 | 4+4 |
| dita sul trofeo, capitano | 0+2 | 4+4 |
| passaggio: qualcuno la stringe | 0 su 23 | 23 su 23 |
| alzata, braccio piu' veloce in un fotogramma | 157 gradi | 18 gradi |
| alzata, coppa fra le dita | 0% dei fotogrammi | 100% |

Guardiani `coppa-in-mano-1711` (coppa, europea, scudetto, pullman) e `alzata-passi-1711` (1/30 s per passo). Rosso `__CPM_NO_G1711`.
Foto: `coppa-1711-*.jpg`.

## Giro 1712 · PO-1939 · l'applauso dei compagni e del capitano

Stessa foto: avambracci incrociati di 15 cm, mani infilate una nell'altra. Ora i palmi si toccano davanti al petto con gli avambracci in salita e mai incrociati (`_applauso1712`). Rosso `__CPM_NO_G1712`.

Controlli ritarati: `trofeo-376`, `premiazione-palco-191`, `passaggio-coppa-137`, `coppa-mani-191`, `alza-1584`, `alzata-trofeo` hanno nel braccio rosso anche `__CPM_NO_G1711` (il difetto di allora si vede solo con la presa di allora); `coppe-1750` misura l'ingombro sui manici nuovi e il trofeo senza corpi davanti. Nessuna soglia abbassata.

## Giro 1713 · PO-1940 · le braccia che si contorcono nella premiazione

A meta' festa (cambio festa/alzata) i compagni tornavano alla posa composta e ripartivano da capo: braccia giu', a T e di nuovo su, 154 gradi in un fotogramma da 1/30 s.
Il capitano, data la coppa, restava 0,8 s con le braccia tese e vuote.
- Chi ha cominciato a esultare non ricomincia al momento dopo; il capitano applaude appena la coppa non e' piu' sua.
- `_fluido1713` (src/12, ultimo a scrivere le braccia): nei 0,6 s dopo un cambio di gesto le ossa del braccio hanno una velocita' massima.
- Misura: scatto piu' grande 154 -> 31 gradi; braccia vuote 0,80 -> 0,07 s. Guardiano `braccia-premio-1713`, rosso `__CPM_NO_G1713`. Foto `braccia-1713-prima-dopo.jpg` (sopra prima, sotto dopo, 7 fotogrammi).
- Lezione: col freno sempre acceso i palmi dell'applauso non si toccavano piu' (visto da coppa-in-mano-1711): vale solo dopo il cambio di gesto.

`cerimonie-192` era rosso dopo il giro 1711 per la misura (leggeva il piede della coppa e, sul pullman, il punto d'ancora invece delle mani): ora legge la presa dei manici e le mani dopo la presa; verde, soglie invariate.

## Giro 1714 · PO-1941: finale vinta ai rigori, la coppa non si stacca dalle mani

Provata la finale del Mondiale vera: serie di rigori giocata, poi la premiazione, a passi di 1/30 s.
- **Presa.** Mentre il capitano alzava la coppa sopra le spalle le dita lasciavano i manici per 6 fotogrammi (0,2 s, coppa circa 10 cm sopra le mani). Causa: il freno del 1713 rallentava omero e gomito nel cambio di impugnatura. Ora si raccorda la presa: il palmo resta sul manico e intorno a quel punto girano mano, gomito, dita e spalla, per 0,35 s (`_cambio1714`, src/12). Fotogrammi senza dita: 0; braccio piu' veloce 28 gradi per fotogramma.
- **Avversari spaiati.** Dopo i rigori restavano in quadro, soli in mezzo al campo, il portiere avversario e un suo compagno. Nella premiazione con la coppa non si disegnano piu'.
- **Finale persa ai rigori:** nessuna scena in campo, si passa al risultato («2° posto»): niente da correggere.
- **Coppa internazionale** (coppe europee, Mondiale, Europeo: stessa scena): 12 s misurati, nessuno scatto.
- Guardiano `npm run presa-coppa-1714`, rosso `__CPM_NO_G1714` (6 fotogrammi a vuoto). Foto `presa-1714-prima-dopo.jpg`.

## Giro 1715 · PO-1942: con la coppa in alto le spalle non si allargano; nuca in panchina

- **Spalle.** Alzando il trofeo le spalle dell'eroe erano 2,63 volte le anche, contro 2,34-2,41 nelle altre scene. Due cause: la clavicola puntava quasi tutta di lato, e la presa si disfaceva DOPO la clip e la regola delle spalle, che a clip ferma prendeva per posa della clip la spalla gia' spostata. Ora la spalla va su e indietro e la presa si disfa in testa al fotogramma: 2,39 in due prove. Rosso `__CPM_NO_G1715`. Foto `spalle-1715-prima-dopo.jpg`.
- **Nuca in panchina.** Nessun difetto del corpo: il controllo mescolava i fotogrammi da fermo (nuca -0,004) con quelli di corsa (fino a +0,018, busto inclinato). `spalle-146` ora giudica il primo secondo, da fermo, campionato piu' fitto; soglie invariate. L'ingresso 3D dalla panchina dal giro 1564 non si vede piu' in partita: il banco lo riaccende per misurare il corpo.
- `spalle-146`: verde senza rilievi, i due rossi cadono.

## Giro 1716 · PO-1943: le scarpe poggiano sul pavimento, la punta ha il colore della scarpa

Misurato con una sonda nuova (`piedi-1716.mjs`: vertici veri delle suole contro il pavimento sotto, 17 scene).

- **Difetto.** In infermeria, a bordocampo, alla firma, in ufficio e nello spogliatoio le suole stavano 7-10 cm sotto il pavimento: nella clip da fermo il piede scende di 53-57 gradi, a riposo 26. Della scarpa si vedeva meta'.
- **Correzione.** `_piedi1716` (src/16), dopo la clip e dopo le spalle: se la punta scende sotto la sua quota d'appoggio il piede ruota sulla caviglia. Corpo e caviglia fermi; chi e' sulle punte o ha i piedi per aria non cambia. Usata anche nella festa e nel ritiro. Dopo: suole fra -0,9 e +1,8 cm.
- **Colore.** La punta, ora visibile, era del colore dei pantaloni con un bordo a denti: la zona scarpa della trama non contava l'osso `ball_` (src/12, `_trama573`).
- Guardiano `piedi-a-terra-1716` (1 minuto): verde, rosso `__CPM_NO_G1716` affonda in 5 scene su 5. Foto `piedi-1716-prima-dopo.jpg`.
- Verdi: mappa-unica, spogliatoio-854, infermeria-1018, bordocampo-876, firma-1019, firma-1617, ufficio-862, gavettone-931, abito-581, tuta-1106, ritiro-971, festa-composta, fascia-434. Al secondo giro infermiera-1049 (al primo aveva misurato 0 pixel, sotto carico) e spogliatoio-1026 (il suo braccio rosso misurava 7,4 cm contro 8: ora prende il massimo delle due scene d'applauso, soglia invariata).
- festa-882: primo giro rosso (pozza d'acqua mancante in un campione su due, sotto carico), rigirato da solo per intero: verde.
- Senza difetti nelle altre misure: dita, mani dentro corpi o mobili, corpi fusi (14 scene).
- Non toccati: scena del filmato d'avvio (suole -5 cm), autografi, presentazione, gala', impegni (suole entro 2 cm).

## Giro 1717 · PO-1944 · i pantaloni della tuta e dell'abito

Difetto (medico in infermeria, mister, presidente): una punta di stoffa dietro il polpaccio, due anelli scuri al ginocchio, una riga di puntini chiari dietro la gamba.

Cause misurate:
- la punta: `_pantaloni581` allargava la gamba attorno al centro calcolato sui vertici della fetta; fra 0,24 e 0,30 di altezza non ce ne sono e il centro cadeva fuori. Ora il centro viene dal taglio dei triangoli;
- gli anelli: righe del calzettone rimaste al 12% nella tinta, e pixel trasparenti della trama al 90% del colore. Ora tinta unita;
- i puntini chiari: i due lati della cucitura del modello non hanno gli stessi vertici, e a gamba piegata si aprono. 46 spigoli per gamba chiusi con triangolini (circa 90 vertici cuciti, nessun vertice nuovo).

Strada scartata: girare i triangoli che guardano in dentro (sono la fodera: affioravano al ginocchio) e disegnare la stoffa da due lati (il giro 1049 l'aveva tolto perche' luccicava).

| | prima | dopo |
|---|---|---|
| salto della sezione in 1 cm di altezza | 9,3 mm | 3,9 mm |
| cuciture aperte per gamba | 46 | 0 |
| tinta unica | 34% | 97% |

Guardiano `npm run pantaloni-1717` (1 minuto, tre scene, verde e rosso `__CPM_NO_G1717`). Foto `pantaloni-1717-prima-dopo.jpg`. Verdi: mappa-unica, tuta-1106, abito-581, vesti-1252, bordocampo-876, firma-1019, piedi-a-terra-1716; infermiera-1049 rosso sotto carico (0 pixel misurati), verde rifatto. Non girato: validate-situations.

## Giro 1718 · PO-1945 · Chi cammina non striscia i piedi

Presentazione, filmato d'avvio e spogliatoio. Metro: i metri percorsi dal piede piu' fermo dei due (chi cammina davvero ne ha sempre uno fermo), sulle suole vere.
Cause: la clip del passo girava con una fase sua, slegata dalla strada fatta; il portiere del filmato andava di lato con una posa da fermo; la clip con cui
l'eroe si alza dalla panca tiene fermo il bacino e trascina i piedi all'indietro.
Rimedi (src/16 `_appoggio1718`, `_passoClip1718`, `ALZATA17`; src/19 per il filmato): la fase del passo viene dalla strada; chi si gira o si sposta poco tiene un piede piantato e fa
passi di correzione; l'eroe si alza portando il corpo sopra i piedi, quindi davanti alla panca. Allo stacco verso la porta la camera parte dall'eroe (prima circa 1 s di muro vuoto).

| scivolata del piede fermo | prima | dopo |
|---|---|---|
| spogliatoio | 2,39 m | 0,02 m |
| presentazione | 0,81 m | 0,08 m |
| filmato d'avvio, portiere | 3,9-4,3 m | 0,12-0,2 m |
| suola piu' bassa del pavimento | fino a 10 cm | al massimo 2,1 cm |

Guardiano `npm run passi-1718` (verde e rosso `__CPM_NO_G1718`). Foto `passi-1718-prima-dopo.jpg`. Due guardiani cambiano metro, non soglia: intro-118 e presentazione-225 controllo C
giudicano la suola vera invece dell'osso della punta (il tallone che rotola alza la punta di 6 cm con la suola a terra).
Verdi: presentazione-225 (bracci verde, rosso, verde256), passi-1718, teste-norma-1505, spogliatoio-854, spogliatoio-1177, serata-261, intro-118, mappa-unica, piedi-a-terra-1716, spalle-146,
lampeggi-1340, pantaloni-1717. spogliatoio-1026: verde; una volta rosso sotto carico solo nel braccio rosso (7,4 cm contro 8), rifatto da solo 8,9 cm.
presentazione-142 rosso anche sulla base (altezza delle mani nel saluto): non di questo giro. Gate completo non girato.

## Giro 1719 · PO-1946 · Agli autografi l'eroe firma

Prima l'eroe, con la penna in mano, applaudiva per tutta la scena: la penna gli attraversava la maglia, e nella foto le mani si incrociavano sulla pancia.
Ora (src/16 `_firma1719`, `_capo1719`, `_spalla1719`): la sinistra regge una cartolina coi colori del club, la destra ci scrive con la penna fra pollice e indice e lascia
l'inchiostro, lo sguardo sta sul foglio e sale sul tifoso fra una firma e l'altra; nella foto niente penna, le braccia dietro i due tifosi accanto e la testa dritta.
Le gambe restano quelle della clip di prima (con la clip ferma stava a gambe larghe e alzava un piede).

Misure: punta della penna a 0,9 cm dal foglio mentre scrive, cartolina a 4,8 cm dalle nocche, polsi 24 cm davanti al petto; nella foto mani a 14,5 cm al massimo dalle spalle dei
tifosi (prima 39), testa 0,07 rad dalla verticale. Guardiano `npm run autografi-1719` (verde e rosso `__CPM_NO_G1719`). Foto `autografi-1719-prima-dopo.jpg`.
Verdi: autografi-883, 1023, 1184, 1613, gesti-1346, spalle-146, firma-1019, pelle-1043, mappa-unica. autografi-883 e 1023 erano rossi con tre prove in parallelo, verdi da soli. gesti-1346: il
braccio rosso spegne anche il 1719 (l'eroe che applaudiva contava fra i gemelli) e deve superare il limite del verde (piu' di 1 coppia: qui 2, sul codice di prima 3; una coppia sta a 2,9 gradi su 3 e dipende dal carico). Il verde resta 0. Gate completo non girato.

## Giro 1815 · PO-2042 · Scambio di maglia: le braccia non mulinano piu'

- **Difetto.** Durante l'incontro, la stretta di mano e il congedo le braccia dei due giocatori giravano su se stesse, circa 5 giri al secondo: mani fino a 12 u/s, braccia sopra la testa mentre ci si stringe la mano.
- **Causa.** La correzione del gomito (giro 1592) si scrive per prima e si disfa per confronto; veniva disfatta PRIMA della «vita» dello scambio (1031), che aveva gia' mosso le stesse ossa. Il confronto falliva e la correzione si sommava a ogni fotogramma.
- **Correzione.** `_updateAvatarMixerLod` (src/12): si disfa in ordine inverso di scrittura, il gomito per ultimo. Rosso `__CPM_NO_G1815`.
- **Misura.** Mano piu' veloce da 11,99 a 3,17 u/s. Foto `scambio-1815-prima-dopo.jpg` (sopra prima, sotto dopo; 0,6 · 0,9 · 1,2 · 1,8 s).
- **Controlli.** `scambio-1031`: braccio nuovo `rosso1815`; la prova «la maglia pende» non si giudica piu' mentre la maglia passa sopra la testa (fase `indossa`), dove sta appoggiata sul capo. **E' un controllo allentato su quella fase, detto apposta**: nelle foto a 5,7-5,9 s la maglia sta distesa sopra la testa per circa tre decimi, difetto minore ancora aperto. `scambio-1025`: rosso gia' prima di questo giro (il braccio rosso dava 7,32 contro 10 atteso): limite del verde stretto da 7,5 a 5, atteso del rosso 6,5.

## Giro 1816 · PO-2043 · Chi palleggia guarda il pallone

- **Difetto.** Nello spot e alla scuola calcio l'eroe palleggiava con la testa dritta davanti a se', mai sul pallone.
- **Correzione.** `ImpegnoStage863` (src/16): lo sguardo comune (`_sguardo891`) segue il pallone a peso 0,6, con un ritardo di 0,25 s. Rosso `__CPM_NO_G1816`.
- **Misura.** Scarto medio fra viso e pallone 13,5 gradi contro 34. Guardiano `guarda-palla-1816`, foto `palleggio-1816-prima-dopo.jpg`.

## Giro 1817 · PO-2044 · La pelle non buca la maglia sotto il colletto

- **Difetto.** Chiazze di pelle sul petto e sulle spalle, appena sotto il colletto, quando il busto si piega.
- **Correzione.** `_colletto1817` (src/11, chiamata al caricamento e sulla testa preparata in src/16): la pelle coperta dalla maglia rientra e prende i pesi della stoffa. Vale per tutti i corpi, **anche in partita**. Rosso `__CPM_NO_G1817`.
- **Misura.** Pelle fuori posto 0 px contro 543-662. Guardiano `colletto-1817`, foto `colletto-1817-prima-dopo.jpg`.

## Giro 1818 · PO-2045 · Scambio di maglia: la maglia non resta distesa in aria

- **Difetto.** Quando la maglia passa sopra la testa si stendeva in piano per circa tre decimi (il difetto minore lasciato aperto dal giro 1815).
- **Correzione.** La maglia passa addosso a 5,7 s invece di 6,05, quando la stoffa copre il capo (`TEMPI868`, src/12). Rosso `__CPM_NO_G1818`.
- **Controlli.** Tolto l'allentamento del giro 1815: `scambio-1031` torna a giudicare «la maglia pende» in tutte le fasi, col braccio nuovo `rosso1818`. Foto `scambio-1818-prima-dopo.jpg`.

## Giro 1819 · PO-2046 · Firma del contratto: la penna sta fra le dita

- **Difetto.** La penna entrava dal palmo e usciva dal dorso della mano, vicino al polso.
- **Correzione.** `_penna1819` (src/16): l'asta poggia sull'indice, dalla parte del pollice, e la punta resta sul foglio. Rosso `__CPM_NO_G1819`.
- **Misura.** Asta dentro la mano in 0 letture su 30, contro 30 su 30. Guardiano `penna-firma-1819`, foto `penna-1819-prima-dopo.jpg`.

## Giro 1820 · PO-2047 · La foto della firma: gambe composte e braccio lungo il fianco

- **Difetto.** Nella foto finale eroe e presidente stavano a gambe larghe (caviglie a 48 cm) e il braccio libero del presidente restava staccato dal corpo, a 41 cm dal bacino.
- **Correzione.** `_gambe1820` (src/16) stringe le gambe della clip da fermo senza spostare la quota delle caviglie; il braccio libero usa la regola gia' esistente `braccia_SF3`. Rosso `__CPM_NO_G1820`.
- **Misura.** Caviglie a 29 cm, mano a 20 cm dal bacino, caviglie alla stessa altezza. Guardiano `foto-firma-1820`, foto `foto-firma-1820-prima-dopo.jpg`.

## Giro 1821 / PO-2048: chi sta in piedi fermo non sta a gambe larghe
Medico in infermeria, mister a bordo campo e nello spogliatoio, compagni in piedi: caviglie a 42-49 cm. La regola del giro 1820 (`_gambe1820`) ora vale
anche per loro (`_gambeSu1821`, tolta prima del mixer e rimessa a ogni fotogramma, su tutte le clip da fermo: solo su `idle` i piedi si aprivano e
chiudevano a ogni gesto). Caviglie a circa 31 cm, il corpo non sale. Guardiano `gambe-1821`, rosso `__CPM_NO_G1821`. Foto `gambe-1821-prima-dopo.jpg`.

## Giro 1822 / PO-2049: il mister applaude davanti al petto
Spogliatoio e ritiro: la clip portava le mani 22 cm sopra la base del collo. Ora clip di applauso normale con la correzione al petto (`_petto1613`): mani 32 cm sotto.
Guardiano `forza-mister-1822`, rosso `__CPM_NO_G1822`. Foto `mister-1822-prima-dopo.jpg` (sopra prima, sotto dopo).

## Giro 1823 / PO-2050: spogliatoio, braccia e gambe del colore del viso
La compensazione delle luci dell'eroe, tarata sul viso in ombra, valeva anche per il corpo: braccia quasi bianche, calzettoni rossi fucsia (la maschera della
pelle prende il rosso). Ora il corpo ha la sua (`RESA240.spogliatoio.*.corpo`), uguale per eroe e compagni. Ginocchia di tutti dalla pelle della figurina: 112 → 47;
calzettone dell'eroe dai compagni: 70 → 5. Le altre nove scene con pelle scoperta, misurate, erano gia' coerenti. Guardiano `corpo-eroe-1823`, rosso `__CPM_NO_G1823`.
Foto `corpo-eroe-1823-prima-dopo.jpg` (sinistra prima, destra dopo).

## Giro 1824 / PO-2051: nella corsa del ritiro il gruppo resta in quadro
La camera inseguiva con tre ritardi in fila e dopo circa dieci secondi inquadrava un prato vuoto. Ora un solo ritardo di 0,4 s. In 24 s: momenti con meno di 4 corridori
in quadro 9 → 0 (minimo 2 → 8), giro massimo dello sguardo 63 → 3 gradi al secondo. Guardiano `corsa-ritiro-1824`, rosso `__CPM_NO_G1824`.
Foto `corsa-ritiro-1824-prima-dopo.jpg` (sopra prima, sotto dopo, a 4, 10, 16 e 22 s). Tolto da package.json lo script `seduto-1623`, che puntava a un file rinominato (`seduto-1710`).

### Controlli dei giri 1821-1824
Verdi: mappa-unica, test:logic, i quattro guardiani nuovi (verde e rosso), foto-firma-1820, spogliatoio-854/871/879/1026/1177, bordocampo-876/1029/1173,
infermeria-1018/1029, seduto-1710, braccia-sf3, piedi-a-terra-1716, festa-882/1185/1616, spalle-146, ritiro-489/701/971.
- `spogliatoio-1026`: il braccio rosso non si vedeva piu' perche' il mister applaude con un'altra clip; ora il braccio rosso toglie anche il giro 1822 (rosso 14,2 cm, verde).
- `festa-1616`: secchio a 6,9 cm una volta sotto carico, 2,3 cm rifatto (soglia 3): vicino alla soglia, va tenuto d'occhio.
- `pelle-240`: rosso per «rosso630 non giudicato» (nella prova in partita nessun viso supera la soglia del braccio rosso): riguarda i visi in partita, non toccati qui; le misure di pelle sono verdi. Non confrontato con la base.
Non girati: catena completa, partita-vera, validate-situations.


### Controlli dei giri 1816-1820
Verdi: mappa-unica, guarda-palla-1816, colletto-1817, penna-firma-1819, foto-firma-1820, orlo-1586, collo-1197, teste-470, teste-488, chioma-bordocampo-1029, spalle-146, palleggio-sf8, impegni-863, firma-1019, firma-1029, firma-1178, firma-1617, scambio-1025, scambio-1031, maglia-868, piedi-a-terra-1716, test:logic. palleggio-sf8, impegni-863 e firma-1617 sono caduti una volta sotto carico (poche letture o tempi) e sono verdi rifatti da soli. Non girati: catena completa, partita-vera, validate-situations.

## Controlli dei giri 1610-1612
Verdi: braccia-1610, volto-1612 (verde e rossi), spalle-146, braccia-sf3, teste-norma-1505, loco-directional, test:logic, check-src, mappa-unica.
passi-riserva-1345: verde; il braccio rosso e' caduto due volte su tre (0 con tre prove in parallelo, 33 e 36 rifatto).
passi-1029: bracci verdi buoni (1,9%), i bracci rossi non cadono abbastanza sul banco; gia' segnalato debole sulla base prima di questi giri.
Non girati: catena completa, presentazione-225, serata-261, partita-vera (li gioca il trenino).

## Giro 1875 · PO-2102 · Le braccia non si attorcigliano piu' (causa comune)

Richiesta (Antonio, 24/12 08:40): «mi raccomando alla naturalezza dei gesti, in particolare delle braccia...sembrano sempre un pò storte».

- **Causa misurata**: in tutte le scene fuori partita gli ossi di torsione dell'avambraccio e dell'omero erano sempre a 0 gradi, mentre la mano ruotava fino a
  105 gradi: tutta la torsione finiva sul polso, che si strozzava. In piu' molti polsi restavano piegati 60-117 gradi.
- **Correzione** (src/12, dentro `_spalle146`, disfatta in testa al fotogramma come il resto): `_torsione1875` porta l'80% della rotazione della mano
  sull'avambraccio e scarica l'omero; `_gomito1875` gira il gomito attorno alla linea spalla-mano (mano ferma); `_polso1875` oltre 45 gradi riallinea la mano
  all'avambraccio attorno alle nocche, o al punto `hand.userData.perno1875` scelto dalla scena (0 = non toccare). Le scene che sistemano le mani dopo
  (`penna`, autografi) rifanno la torsione appena prima del disegno (`_ultima1875`, chiamata da `_antiZ1241`).
- **Firma del contratto**: mentre l'immagine sfumava la mano tornava a posto di scatto e la penna restava per aria (12 cm); ora restano sul foglio.
- **Numeri** (firma, autografi, festa): quota di torsione portata dall'avambraccio 0 -> 0,80; polso piu' piegato 117 -> 65 gradi; nessuno scatto (max 6 gradi
  per passo). Costo: 0,07 ms a corpo per fotogramma sul banco.
- **Guardiano** `npm run braccia-1875`, rosso `__CPM_NO_G1875` (solo gomito e polso: `__CPM_NO_G1875G`). Foto `braccia-1875-prima-dopo.jpg` (sinistra prima).
- `mani-bimbi-1581`: il braccio rosso ora spegne anche il 1875 (la correzione dei polsi da sola toglieva quasi tutti gli incroci).
- **Verdi**: spalle-146 (tre bracci separati), braccia-sf3, applauso-1582, mani-bimbi-1581, coppa-in-mano-1711, presa-coppa-1714, braccia-premio-1713,
  foto-firma-1820, penna-firma-1819, firma-1617/1019/1178/1029, festa-1616, autografi-1613/1719, palleggio-sf8, serata-261, dita-sf5, teste-norma-1505,
  gesti-sguardi-992, infermeria-1018, braccia-1580, scambio-1025, alza-1584, cielo-1583, fluidita-1331, volano-366, test:logic, mappa-unica.
- **Rossi non di questo giro**: coppa-mani-191 (il suo braccio rosso non cade piu' nemmeno sulla base di prima del 1718, i verdi sono a posto);
  difesa-343 (verde a posto, nel braccio rosso 1 intervento non giudicato).
- **Non girati**: presentazione-225 (oltre il tempo massimo di 9 minuti, due volte), catena completa, partita-vera, validate-situations.

## Giro 1876 / PO-2103: le mani hanno il colore degli avambracci
- Sintomo: da vicino (festa, spogliatoio, autografi) le mani sembravano guanti piu' scuri.
- Causa misurata: la trama del pacchetto dei corpi dipinge le mani a 181,117,96 e l'avambraccio a circa 212,152,122.
- Correzione: in `_pelle225` (src/16) la trama delle braccia si riporta verso il suo colore di base prima della tinta (rapporto fra 0,6 e 1,7). Vale in ogni scena, partita compresa.
- Guardiano `npm run mani-1876`: un corpo alla volta con la sola luce d'ambiente. Scarto mediano mano/avambraccio 8 (peggiore 19) contro 20 (peggiore 46-48) col rosso `__CPM_NO_G1876`.

## Giro 1877 / PO-2104: autografi, telefono nella mano e foto naturale
- Sintomi: telefono per aria sopra il polso; nella foto le braccia dell'eroe tese a T; mani dei tifosi davanti ai visi.
- Correzione (src/16): `_telefono1877` mette il telefono nel palmo a ogni fotogramma con le dita chiuse; i due tifosi accanto a 0,49 m e la mano dell'eroe piu' in basso dietro la spalla; clip della foto scelte misurando ogni posto; i due agli estremi a 0,98 m restano nel quadro.
- Guardiano `npm run autografi-1877`: telefono a 0,01 m dal centro della presa (rosso 0,155), braccia in discesa di almeno 23 gradi (rosso 3-4), mani davanti ai visi 1 ogni 100 fotogrammi (rosso 218). Rosso `__CPM_NO_G1877`.
- Foto: `autografi-1877-prima-dopo.jpg`.

Rosso gia' presente sulla base 1850602e: `pelle-1043` (viso dell'eroe nello spot 15 e alla scuola calcio 11, soglia 6): e' un difetto a parte.

## Giro 1878 / PO-2105 — il polso del portiere nel tuffo
Segnalato dal thread degli highlight. Nel tuffo la piega fra avambraccio e mano arrivava a 116 gradi (misurato qui; 125-141 da loro): la regola delle spalle spostava l'avambraccio e la mano restava ferma, il filtro del giro 1875 (0,12 s) non ci arrivava. Tetto rigido a 75 gradi nello stesso fotogramma. Guardiano `polso-1878`: verde 75,2, rosso `__CPM_NO_G1878` 116.

## Giro 1879 / PO-2106 — braccia del colore del viso
Misura dalla camera vera, viso contro avambraccio dello stesso corpo (CIE76, prima → dopo): infermeria 35 → 5, spot 27 → 2, scuola calcio 25 → 2, autografi 24 → 4, ritiro di giorno 17 → 6; spogliatoio e festa tarati (eroe 15 → 1 e 13 → 1). Causa: la testa ha una correzione di luce per scena (D532) che il corpo non aveva. Ora `CORPO1879` per scena e ruolo.
Nello spot e alla scuola calcio il viso dell'eroe era sceso a 12-17 dalla figurina: ritarato, `pelle-1043` torna verde.
Guardiano `viso-braccia-1879`, rosso `__CPM_NO_G1879`. Foto `viso-braccia-1879-prima-dopo.jpg`.
Limite: ritiro al tramonto ancora 17 su due compagni col viso in ombra; in festa l'acqua sul viso falsa la misura a fine scena.
Verdi: viso-braccia-1879, pelle-1043, corpo-eroe-1823, mani-1876, spogliatoio-854, infermeria-1018, autografi-883, festa-1616, braccia-1875, autografi-1877, firma-1617, mappa-unica, test:logic. impegni-863: braccio verde verde, un braccio rosso (barba) chiuso a tempo. Oltre il tempo: pelle-1046, pelle-scura-433, portiere-265 (non giudicati). Non girati: catena completa, partita-vera, validate-situations.

## Giro 1880 / PO-2107 — bambini con la pelle di un colore solo
Sintomo: alla scuola calcio i bambini di pelle scura avevano le gambe pallide, quello di pelle chiara era bianco carta; in ospedale lo stesso bianco sul bambino seduto e calzamaglia piu' chiara dei calzoncini del pigiama.
Causa: la gamba e' una trama dipinta prima che la scena converta i colori dei materiali; braccia e viso sono colori convertiti, le gambe no. I toni chiari erano troppo alti per la luce 1,6 di queste scene.
Correzione: `_gambe1880` (src/16) ridipinge la gamba dal colore vero del braccio, scurisce e scalda i soli toni chiari, e nel pigiama la gamba prende il colore dei calzoncini.
Guardiano `bimbi-pelle-1880`: scarto gamba/braccio 1-9 (rosso `__CPM_NO_G1880` 12-30), blu/rosso del viso piu' chiaro 0,66 e 0,71 (rosso 0,81 e 0,87). Foto `bimbi-pelle-1880-prima-dopo.jpg`.
Verdi: bimbi-pelle-1880, bimbo-1108, mani-bimbi-1581, mappa-unica, test:logic, pelle-scura-433 (rifatto in sottofondo, in parte sul codice del 1880). bimbo-1109: braccio verde verde, i due bracci rossi oltre il tempo. Non giudicati: pelle-1046, portiere-265. Non girati: catena completa, partita-vera, validate-situations.

## Giro 1881 / PO-2108 — in ospedale e alla beneficenza l'eroe ha le braccia sciolte e saluta
Sintomo: per tutta la scena mani congiunte sulla pancia, spalle alte e squadrate (clip di applauso Rohr sul corpo in tuta).
Correzione (`_vivo1881`, src/16): clip di attesa, braccia lungo i fianchi, gambe alla larghezza naturale, due saluti con la destra (gomito basso, palmo avanti, avambraccio che ondeggia), sguardo che passa sui bambini davanti o sulla platea. La mira della mano si corregge a passi: con le ossa a scala non uniforme un passo solo sbagliava di 1-2 cm e la mano scattava.
Guardiano `saluto-1881`: polsi distanti 1,28 larghezze di spalle (rosso `__CPM_NO_G1881` 0,33), saluto oltre 3 s sopra la spalla, polso piegato al massimo 29 gradi, scatti 1-2,7 cm per passo (soglia 3,5). Foto `saluto-1881-prima-dopo.jpg`.

## Giro 1882 / PO-2109 — alla firma le mani posano sulla scrivania
Sintomo: le due mani del presidente e la sinistra dell'eroe tese a mezz'aria sopra il piano.
Causa misurata sulla pelle: punto piu' basso 6-15 mm sopra il sottomano, dita fino a 50 mm; il pollice della posa distesa pende 6 cm e teneva su la mano.
Correzione (`_posaMano1882`): mano in piano, dita appena piegate, pollice accanto all'indice, polso che scende finche' la pelle tocca, ombra di contatto. 86 ms una volta sola all'apertura.
Guardiano `mani-firma-1882`: pelle a 1,4-1,6 mm, dita entro 12 mm (rosso `__CPM_NO_G1882` 14-50). Foto `mani-firma-1882-prima-dopo.jpg`.
Verdi per i due giri: saluto-1881, mani-firma-1882, ospedale-1170, ospedale-1772, impegni-863 (braccio verde), pelle-1043, bimbi-pelle-1880, braccia-1875, polso-1878, viso-braccia-1879, firma-1019 (da solo), firma-1029, firma-1178 (attesa aggiornata: una applique dal giro 1775), firma-1617, firma-1754, penna-firma-1819, foto-firma-1820, test:logic, mappa-unica. Pelle-1046 verde sul 1880.
Rossi gia' presenti sulla base 1f1bb2a4 (rifatti li'): bimbi-1095 B (teste cotte 0/4 e 0/3), piedi-a-terra-1716 (il braccio rosso non cade piu'). Non girati: catena completa, partita-vera, validate-situations.

## Giro 1883 · PO-2110 · le dita della mano che firma
Nel primo piano della firma l'anulare usciva a pezzi fra medio e mignolo. Causa: `_presa1019` somma la chiusura alla piega che la mano ha gia' (dita a 108° dal palmo), e tutte attorno allo stesso asse. Ora le dita si accostano (`_ditaSF5`), ognuna si piega attorno al suo asse e la chiusura e' quella di chi scrive (78°). Vale anche per gli autografi. Rosso `__CPM_NO_G1883`.
Guardiano `dita-firma-1883` (soglia 90°). Foto `dita-firma-1883-prima-dopo.jpg`.
Verdi: dita-firma-1883, penna-firma-1819, mani-firma-1882, foto-firma-1820, firma-1019, firma-1029, firma-1178, firma-1617, autografi-1613, autografi-1719, autografi-1877, test:logic, mappa-unica. Non girati: catena completa, partita-vera, validate-situations.

## Giro 1884 · PO-2111 · da seduti le mani stanno sulle cosce
Nello spogliatoio i giocatori seduti tenevano mani e avambracci a mezz'aria sopra le ginocchia. Ora il palmo scende sulla coscia vera del corpo (altezza letta dalla pelle e dal pantaloncino), dita appena piegate, gomito largo quanto basta (`_maniSu1884`, disfatta in testa al fotogramma). Chi tiene la testa bassa fra le ginocchia resta com'e'. Rosso `__CPM_NO_G1884`.

## Giro 2012 · PO-2239 · il pantaloncino da seduto non e' un tubo
Da seduti l'orlo del pantaloncino stava largo attorno al ginocchio, come un tubo vuoto. `_gambale2012` lo accosta alla coscia nella posa seduta (tessuto esterno a 8 mm dalla pelle, fodera a 1 mm), con rampa quando ci si alza. Rosso `__CPM_NO_G2012`. Il conto (50 ms sul banco) si fa un corpo a fotogramma, sotto il velo.
Guardiano unico `mani-cosce-1884`: mani a 5-6 mm (rosso 24), orlo 84 mm (rosso 102). Foto `mani-cosce-1884-prima-dopo.jpg`.
Verdi: mani-cosce-1884, mani-firma-1882, spogliatoio-854, spogliatoio-879, spogliatoio-1026 (da solo), spogliatoio-1177 (da solo, dopo aver distribuito il conto), spogliatoio-1752 (da solo), fascia-434, gesti-884, braccia-1875, polso-1878, test:logic, mappa-unica.
Rossi: passi-1718 anche sulla base fd983302 (presentazione: un piede si riaggancia male nella camminata di ritorno, scia 1,54 m in alcune corse e 0,13 in altre; la suola «sotto il pavimento» e' misurata dal velo dell'ombra 1895): giro 2013. viso-braccia-1879: bracci verdi tutti verdi, due bracci ROSSI (autografi 13, ritiro 12) sotto la soglia 14, scene non toccate qui, non rifatto sulla base. Non girati: catena completa, partita-vera, validate-situations.

## Giro 2013 · PO-2240 · nella presentazione il piede non scatta e non striscia
Sintomo: camminando avanti e indietro davanti ai tifosi il piede saltava di 45 cm in 1/15 s, e a volte strisciava (scia fino a 1,54 m).
Causa: la strada del passo si leggeva dalla punta piu' bassa; all'atterraggio di tallone la piu' bassa e' quella del piede che sta passando, quindi la strada restava ferma per sei campioni su 48 e la clip li saltava in un fotogramma. In piu' il piede d'appoggio atterrava 5 cm sopra il prato (gamba gia' dritta) e quello che passava strisciava.
Correzione (`_cammino225` e `_appoggio1718`, src/16): l'appoggio e' il piede che arretra; il bacino scende di quanto manca alla gamba (al massimo 5 cm); il piede che passa sta 2 cm sopra il prato; niente passetto di assestamento mentre l'altro piede parte. Il passo vero e' 35 cm piu' lungo: il chiamato arriva 35 cm piu' avanti. Rosso `__CPM_NO_G2013`.
Guardiano `passo-2013` (piede piu' veloce 5,2 m/s, rosso 7,2). passi-1718 torna verde: scia 0,03 m. piedi-1716 non misura piu' dal velo dell'ombra 1895. Foto `passo-presentazione-2013-prima-dopo.jpg`.
Verdi: passo-2013, passi-1718, presentazione-1179, 200, 214, 522, 550, 1313, 1758, serata-261 (da solo; con tre lavori insieme 4,2° su 4), serata-314, teste-norma-1505, collo-1197, spogliatoio-1026, braccia-1875, polso-1878, test:logic, mappa-unica.
Rosso gia' noto sulla base: presentazione-142 (non rifatto sulla base in questo giro). Non girati: presentazione-225 (28 minuti), catena completa, partita-vera, validate-situations.

## Giro 2014 · PO-2241 · tuta e giacca con le maniche lunghe
Sintomo: mister, vice, medico e presidente portavano una maglia a maniche corte sopra un braccio tinto dello stesso colore: orlo largo a campana al gomito, avambraccio sottile e lucido, riga del club interrotta. Le braccia sembravano staccate dalle maniche.
Causa: la tuta e' la maglia da gioco ridipinta; l'avambraccio era pelle colorata, con un altro materiale.
Correzione (`_maniche2014`, src/12): alla copia della maglia si aggiunge un tubo di stoffa per braccio, da sotto l'orlo corto al polso, con riga del club (tuta), filetto e polsino; pesi delle ossa misti maglia/avambraccio; l'orlo corto rientra sotto il tubo; luce della maglia sulla sovrapposizione. Una geometria per maglia e colore, tenuta in cache: 147 ms sul banco, una volta. Vale in spogliatoio, ufficio, bordo campo, infermeria, firma, beneficenza e per mister e vice in panchina. Rosso `__CPM_NO_G2014`.
Guardiano `maniche-2014`: la stoffa arriva a 1,05-1,10 dell'avambraccio (rosso 0,08-0,27), 0 punti del braccio fuori dalla stoffa. infermiera-1049 adattato: la manica ora e' un pezzo della maglia (si dipinge come braccio) e l'orologio si ferma prima delle foto, perche' la scena si chiudeva da sola fra una e l'altra. Foto `maniche-2014-prima-dopo.jpg`.
Verdi sul codice finale: maniche-2014, infermiera-1049, mister-1248, mister-578, panchina-2112, panchina-glb, figurina-mister-896, firma-1178, bordocampo-876, vesti-1252, spogliatoio-854, spogliatoio-1177, test:logic, mappa-unica. Verdi prima degli ultimi ritocchi (orlo, luce, riga) e non rifatti: polsini-1105, pantaloni-1717, tuta-1106, spogliatoio-1026, braccia-1875, polso-1878, mani-cosce-1884, ufficio-1169, bordocampo-1029, dita-sf5.
Rossi gia' sulla base 71250546: bordocampo-1173 (prato 7,09 contro 2 x 3,62), panchina-127 (0 fotogrammi raccolti, non conclude in 9 minuti). panchina-1372: solo il braccio verde (4/4). Non girati: memoria-938, presentazione-225, catena completa, partita-vera, validate-situations.

## Giro 2015 · PO-2242 · la panchina sta come le persone
Sintomo: in partita mister e vice stavano a gambe divaricate (caviglie a 58 cm) e braccia larghe (omero a 42 gradi dalla verticale); le riserve sedute guardavano per terra (21 gradi).
Causa: erano gli unici corpi in piedi fuori dalle regole delle altre scene (gambe 1821, braccia SF3); i seduti sono un fotogramma fermo mai passato dalla regola delle spalle ne' dallo sguardo.
Correzione (`_staff2015`, src/12): caviglie a 32 cm, braccia che pendono, i quattro in momenti diversi della clip; per i seduti spalle, polsi, sguardo e pantaloncino si sistemano una volta, alla nascita, un pezzo a fotogramma. Rosso `__CPM_NO_G2015`.
Guardiano `panchina-2015`: caviglie 0,319 m (rosso 0,582), omero 20,9 gradi (rosso 42,4), sguardo dei seduti 4,8 gradi (rosso 21,5). La soglia dell'omero (26) e' fissata dopo la prima misura. Foto `panchina-2015-prima-dopo.jpg` (camera del banco, non della regia).
Verdi: panchina-2015, panchina-glb, panchina-2112, mister-553, sguardo-564, test:logic, mappa-unica. Rosso gia' sulla base con lo stesso valore: panchina-293 (piedi dal suolo 0,151 contro 0,15). Non girati: memoria-938, catena completa, partita-vera, validate-situations.

## Giro 2016 · PO-2243 · le riserve in panchina hanno la pelle
Sintomo: visi bianchi come il gesso accanto al mister. Causa: senza figurina nessuno tingeva la pelle dei seduti (la trama chiara del pacchetto). Correzione (`_riserva2016`, src/12): pelle e capelli da una figurina, senza la testa cotta (memoria). Rosso `__CPM_NO_G2016`.
Guardiano `panchina-2015` (stessa pagina): rosso meno blu del viso 70-94, col rosso 25-26. Verdi: panchina-2015, panchina-glb, panchina-2112, mister-553. memoria-938 non conclusa in 9 minuti (prima partita: 312 e 297 MB): non giudicata.

## Giro 2017 · PO-2244 · «Braccio storto nella scena 3d in ospedale con i bimbi» (Antonio 24/12)
Era una regressione del giro 1881 (uscita nella 7.999.688), anche sul palco della beneficenza. Causa misurata: x andava dalla spalla sinistra alla destra, quindi x per y punta dietro la schiena. Nel saluto la mano stava 0,39 larghezze di spalle DIETRO la spalla, il palmo guardava all'indietro (coseno -1,00) e il gomito era quasi all'altezza della spalla (0,125 sotto); a riposo il polso stava 0,15 dietro il gomito, cioe' il gomito era piegato al contrario.
Correzione (`_vivo1881`, src/16): «avanti» vero; saluto costruito dal gomito (basso, vicino al busto), avambraccio che sale passando davanti, palmo verso chi guarda, dita aperte (`_dita2017`, posa di riposo del modello), mani a riposo allineate all'avambraccio. Rosso `__CPM_NO_G2017`.
Guardiano `saluto-1881`, prova D nuova con «avanti» preso dai piedi (il guardiano di prima misurava quote e distanze, non il verso: per questo era verde): verde polso davanti 0,20 · mano davanti 0,33 · palmo 0,92 · gomito 0,34 sotto; rosso -0,15 · -0,39 · -1,00 · 0,125.
Verdi: saluto-1881, mani-bimbi-1581 (al secondo giro, il primo «pochi fotogrammi» con piu' lavori insieme), bimbi-pelle-1880, ospedale-1170, ospedale-1772, test:logic, mappa-unica. impegni-863: braccio verde pulito, il braccio rosso __CPM_NO_G1234 non e' riconosciuto, identico sulla 7.999.688. Foto `ospedale-2017-prima-dopo.jpg`.

## Giro 2018 · PO-2245 — il braccio del portiere non gira all'atterraggio
Segnalato dal giro 2000. In tuffo la retta delle anche diventa verticale e il «su» della regola delle spalle (`_spalle146`) degenerava: omero e avambraccio sinistri giravano di 156-178 gradi in un
fotogramma. Ora a corpo steso «su» e' la direzione del busto. Guardiano `atterra-braccio-2018` (verde 0 scatti, rosso `__CPM_NO_G2018` 7). `polso-1878`: il suo braccio rosso spegne anche il 2018, che ha tolto la causa a monte.

## Giro 2019 · PO-2246 — spalle come negli highlights in tutte le scene 3D
Antonio 24/12: «Occhio alle spalle, devono essere larghe il giusto come negli highlights in tutte le scene 3D».
- Misura (17 scene, stessa funzione degli highlights): larghezza fra le articolazioni gia' uguale (2,34 volte le anche; highlights 2,34-2,40). Diversa la QUOTA: spalle 0,68-0,97 anche sotto il collo contro
  0,44-0,52, linea visibile a 31-44 gradi contro 15-20. Scene: ospedale, beneficenza, firma, sala stampa, ufficio, infermeria/fisioterapia, bordo campo, spogliatoio, ritiro.
- Correzione in `_spalle146` (src/12): quota minima `pav` −0,52 delle anche; la mano resta dov'e' e sale solo se non ci arriva. In partita (`_corrPostura23`) non cambia niente. Rosso `__CPM_NO_G2019`.
- Dopo: quota −0,52, linea 20-27 gradi (presentatore del gala' 32, giacca).
- Guardiano unico `spalle-scene-2019` (17 scene, 189 s, rosso che cade in 9 scene su 9); highlights, premiazione, intro e panchina restano in `spalle-146`.
- `spalle-146` era rosso gia' sulla 7.999.688: portiere in guardia a gambe piegate (rapporti con la statura) ed eroe dell'intro che corre inclinato. Ora quei due non si giudicano su quelle grandezze; soglie invariate.
- `seduto-1710` e `saluto-1881`: i bracci rossi spengono anche il 2019. Tolta da package.json la voce `seduto-1623` (file inesistente, e' `seduto-1710`).
- Verdi: spalle-146 (verde), mani-cosce-1884, dita-sf5, braccia-sf3, braccia-1875, panchina-2015, sala-1187, saluto-1881, seduto-1710, firma-1617, firma-2037, mani-firma-1882, mani-1876, mani-1747, maniche-2014, colletto-1817,
  coppa-in-mano-1711, polso-1878, bordocampo-1029, ospedale-1772, braccia-passi-1610, autografi-1613, gala-1029, gomito-1592, spogliatoio-1026, test:logic, mappa-unica.
- Aperto: `saluto-1881` con altri lavori pesanti insieme puo' uscire rosso (scatto del polso), anche col 2019 spento: da solo e' verde.
Foto: `spalle-2019-prima-dopo.jpg`.

## Giro 2020 · PO-2247 — in ritiro chi corre guarda avanti
- Sintomo: nel giro di campo tutti correvano con la testa bassa (sguardo 28-30 gradi sotto l'orizzonte, punte di 33) e passavano sopra due palloni e un conetto fermi.
- Causa: la clip di corsa inclina il busto e la testa lo segue; gli oggetti stavano sul tracciato. Correzione (`_guarda2020`, src/16): collo e testa risalgono di 22 gradi dopo clip e spalle, con rampa di 0,3 s, e si tolgono
  prima del mixer; palloni e conetto fuori dal tracciato. Rosso `__CPM_NO_G2020`.
- Guardiano `corsa-sguardo-2020`: sguardo 6,6-7,1 gradi sotto, oggetti calpestati 0; rosso 28,6-29,1 e 3. Foto `corsa-sguardo-2020-prima-dopo.jpg`.

## Giro 2021 · PO-2248 — il pugno al cielo si alza davvero
- Sintomo: nella festa dello spogliatoio l'eroe teneva per 3 secondi la mano ad artiglio davanti alla tempia; la stessa clip (`rohr-fist-up-cheering`) e' usata in autografi, parata, tifosi e premi.
- Correzione alla radice (`_pugno2021`, src/11, una volta al caricamento): omero, avambraccio, mano e dita sinistre della clip prendono una posa calcolata sul corpo CGTrader, pugno chiuso sopra e di lato alla testa,
  palmo avanti, tre spinte in 3,7 s. Il resto del corpo e' la clip. Rosso `__CPM_NO_G2021`.
- Guardiano `pugno-2021`: mano 16 cm sopra il centro della testa e 33 di lato (rosso 2 e 21), palmo avanti, dita chiuse. Foto `pugno-2021-prima-dopo.jpg`.

## Giro 2148 · PO-2375 — le riserve siedono sulla panca, non dentro
- Sintomo: seduta a 0,77, bacino 12-15 cm sotto il piano, cosce che attraversavano la panca, suole 8-11 cm sopra il pavimento; la panca era una mensola sospesa.
- Causa: seduta fatta per le vecchie figure; il divario si divideva a meta' fra bacino e piedi (7.904). Correzione (src/12, `_sed2148`): seduta a 0,40 con un sostegno, suole a terra. Solo coi corpi CGTrader. Rosso `__CPM_NO_G2148`.
- Mani: stavano a mezz'aria sopra le ginocchia; ora poggiano sulle cosce con la regola dello spogliatoio (`_maniSu1884`), che sul modello lontano campiona anche i triangoli (i vertici distano piu' di 5 cm).
- Guardiano `panchina-2015` (stessa pagina): punte 3,7 cm (osso, suola a 0), bacino 10,5-16,8 cm sopra la seduta; rosso 15,1 cm e -15..-12. Mediana della pelle della mano entro 4,2 cm dalla coscia (rosso 10,4). Foto `panca-2148-prima-dopo.jpg` (camera del banco).
- `mani-1876`: soglia del peggiore del rosso 32 → 26, perche' dal giro 1879 le braccia seguono il viso (rosso misurato 28 due volte, verde 11 con tetto 22). `panchina-2015`: omero del rosso oltre 30 (misure 33-42, verde sotto 26).
- Verdi (2020, 2021, 2148): corsa-sguardo-2020, pugno-2021, panchina-2015, panchina-glb, panchina-2112, mani-1876, polso-1878, braccia-1875, braccia-1610, spalle-scene-2019, autografi-1613, gesti-1346, parata-1193, festa-387, festa-1185,
  corsa-ritiro-1824, ritiro-1905, ritiro-1911, ritiro-701, ritiro-518, test:logic, mappa-unica. Molti rossi del primo giro erano della macchina carica: rifatti da soli, verdi.
- Rosso anche sulla base: `festa-882`, prova SECCHIO (pozza d'acqua 0 in un campione su due, stesso esito senza questi giri).
- `panchina-293`: piedi 0,039 (prima 0,151, rosso sulla base) e bacino 0,078 in regola; fallisce solo il pavimento dei fotogrammi (2,54 contro 3), uguale nel braccio di prima: e' la macchina software.
- Verdi anche ritiro-489 e mani-cosce-1884.
- Non girati qui: tunnel-245 (oltre 15 minuti), catena completa, partita-vera, validate-situations.

## Giro 2149 / PO-2376: i bambini dell'ingresso in campo

Ingresso vero, corpi accesi. Prima: collo del bambino in avanti di 45-57 gradi, caviglie a 32-54 cm, pelle e capelli bianchi e grigi (il colore del materiale, gia' sRGB, veniva schiarito dal disegno). Ora: collo a 14 gradi, caviglie a 14 cm, colori convertiti una volta (`_bimboGiu2149`, `_bimboSu2149`, `_bimboColore2149` in src/12). Rosso `__CPM_NO_G2149`.

## Giro 2150 / PO-2377: mano nella mano, davvero

Il codice diceva «mano nella mano», ma le mani stavano a 48 cm in cammino e 54 in fila. Ora le due braccia si cercano prima del disegno (2-3 cm fra le dita, in cammino e in fila) e le ossa del calciatore si rimettono subito dopo (`_filaSu2150`, `_mano2150`): cosi' le regole del passo ritrovano il corpo come l'avevano lasciato (rimetterle piu' tardi accumulava la rotazione delle cosce: gambe a calcio). Arrivati in fila i calciatori si voltano verso la camera come i bambini (prima restavano di profilo, 83 gradi di scarto), caviglie da 48 a 27 cm, collo da 31 a 16 gradi. Rosso `__CPM_NO_G2150`.

Guardiano unico `ingresso-2149` (meno di due minuti, verde e rosso). Foto `ingresso-2149-prima-dopo.jpg`.

Controlli dei giri 2149-2150: verdi ingresso-2149, bimbo-1109 (braccio verde; la mano destra e' fuori dallo scarto di posa perche' tiene quella del calciatore), bambini-294, ingresso-camminata-245, fila-206, fila-227, walkout-fermi-197, ingresso-1439, mappa-unica, test:logic. Oltre 9 minuti sul banco, quindi non giudicati qui: ingresso-206, ingresso-285, bambini-124. Non girati: catena intera, partita-vera, validate-situations.

## Giro 2151 / PO-2378: l'indice al cielo non passa piu' sulla fronte

Clip `rohr-pointing-up-cheering` (parata, gavettone, festa, autografi): due volte in 3,7 s l'avambraccio copriva la fronte (mano a 14 cm di lato dal centro della testa). Il braccio resta ora nella parte buona della stessa clip (mano sempre a 29 cm o piu' di lato, scatto massimo 5 cm in 1/12 s, anche alla ripartenza) e medio, anulare e mignolo sono chiusi. `_indice2151` in src/11, rosso `__CPM_NO_G2151`, guardiano `indice-2151` (mezzo minuto). Foto `indice-2151-prima-dopo.jpg`.

## Giro 2152 / PO-2379: i vestiti dei tifosi

Agli autografi: (F) la fascia di maglione e felpa si strappava a punta sulla cucitura in mezzo al petto, perche' la mappa del busto era mediata su 5 texel a cavallo dei due teli: ora si usa la mappa esatta; (M) maglioni, felpe e giubbotti avevano sulle maniche la riga della tuta: tolta; (C) fra le cosce la stoffa prendeva la luce piena del davanti (17 contro 10 delle cosce accanto) e si leggeva una toppa chiara dal bordo strappato: ora e' in ombra (5-13 contro 9-10), per chiunque abbia tuta o pantaloni lunghi. Rosso `__CPM_NO_G2152`, guardiano `vesti-2152` (un minuto). `orlo-2049` giudica le pieghe con l'ombra nuova spenta. Foto `vesti-2152-prima-dopo.jpg`.

## Giro 2153 / PO-2380: puntini chiari sulle maniche della tuta

`tuta-2091` era diventato rosso con le maniche lunghe del giro 2014: l'orlo della manica corta, sotto il tubo, e' una scheggia vista di taglio; la sfumatura dei bordi del motivo cresceva con l'inclinazione e le dava mezza riga bianca (puntini 175,166,167 su 68,4,18). Ora la sfumatura ha un tetto di otto volte il lato corto dell'impronta del punto, solo nel motivo della tuta. Rosso `__CPM_NO_G2153` dentro `tuta-2091` (salto dei bordi 0 mm, senza 0,277).

Nota sull'unione con la 7.999.696: i difetti F, M e C del giro 2152 erano gia' stati corretti dal giro 2050 (PO-2277, altro thread). Resta la sua correzione; del 2152 resta solo il guardiano `vesti-2152`, col rosso `__CPM_NO_G2050`.

## Giro 2154 / PO-2381: il pugno al cielo spinge davvero

`parata-838` era rosso dal giro 2021: tre compagni sul pullman con le mani ferme (0,023 contro la soglia 0,05), perche' la spinta era di 7 cm. Ora 18 cm sulla stessa strada, salita piu' svelta della discesa (`_CORSA2154` in src/11): 0,068. Rosso `__CPM_NO_G2154`. Guardiani `parata-838` e `pugno-2021`.

## Giro 2155 · PO-2382 — Parata: ognuno con la sua pelle e il suo volto
- Visto: sul pullman scoperto tutti con la pelle quasi bianca (249,234,216) e la stessa testa.
- Causa misurata: `ParataBus3D` era l'unica scena coi corpi a non aspettare l'elenco delle figurine. Aperta su una pagina appena ricaricata, `figurina240` non trovava nessuno: 0 corpi su 17 con figurina e tinta. Se le figurine sono gia' in memoria il difetto non c'e'.
- Correzione: `voltiPronti225(4000)` nell'attesa dei corpi (src/16). Rosso `__CPM_NO_G2155`.
- Misura: 17 su 17 con figurina e tinta, 17 volti diversi; differenza viso-avambracci da 8-15 a 1-4 (eroe 15 a 4).
- Provato e scartato: tagliare il riflesso sulla pelle (differenza 7 invece di 3).
- Guardiano `npm run parata-figurine-2155` (verde + rosso). `viso-braccia-1879` ora ha l'eroe con la figurina e l'opzione DSF.
- Foto: `docs/sviluppo/parata-figurine-2155-prima-dopo.jpg`.

## Giro 2156 · PO-2383 — Infermeria e fisioterapia: seduto sul lettino sul serio
- Visto: dalla camera si guardava dentro i gambali, fra le gambe il pantaloncino pendeva come un sacco, le mani stavano sopra le cosce senza toccarle.
- Causa misurata: la posa viene da chi si alza da una panca bassa, con le ginocchia 9 cm sopra le anche (pendenza 0,20-0,22); la correzione del pantaloncino da seduti (giro 2012) e le mani sulle cosce (1884) erano collegate solo a spogliatoio e panchina.
- Correzione (src/16): `_cosceGiu2156` distende le cosce sul lettino tenendo il verso degli stinchi, poi `_gambale2012` e `_maniSu1884` sulla posa ferma. Rosso `__CPM_NO_G2156`.
- Misura: pendenza da 0,20-0,22 a -0,02; orlo medio dall'asse della coscia da 9,4 a 7,8 cm; mani a 2 mm dal pantaloncino.
- Guardiano `npm run lettino-2156` (verde + rosso, infermeria e fisio). Verdi: infermeria-1018, 1029, 1183, 1753, seduto-1710, infermiera-1049.
- Foto: `docs/sviluppo/lettino-2156-prima-dopo.jpg`.

## Giro 2157 · PO-2384 — Festa col secchio: il pugno scende prima
- Visto: mentre il compagno alza il secchio, il braccio sinistro alzato dell'eroe gli finiva fra le braccia.
- Misura: spazio minimo fra le braccia dei due 7 cm e mano a 29 cm dal centro del secchio (cioe' sul bordo); ora 17 cm e 53 cm.
- Correzione (src/16, `gav887Prima`): un secondo prima che il secchio salga l'eroe abbassa le braccia. Provate altre tre pose (applausi, braccia che ondeggiano): 1-6 cm. Rosso `__CPM_NO_G2157`.
- Guardiano `npm run secchio-pugno-2157`. Verdi: pugno-2021, gavettone-895, 930, 931, festa-composta.

## Giro 2218 · PO-2445 — Festa col selfie: in piedi diritti, telefono in mano
- Visto: chi scattava stava piegato all'indietro con le braccia larghe e il telefono appoggiato al polso.
- Misura prima → ora: busto indietro 9 → 0 gradi; braccio libero 61 → 22 cm oltre l'anca; telefono 14 → 4 cm dalla nocca, 8 → 40 cm davanti al viso.
- Correzione (src/16, `_selfie2218`): clip da fermo, braccia lungo i fianchi, la destra alza il telefono in 0,8 s e poi lo riabbassa, dita chiuse attorno al telefono, schermo verso gli occhi. Rosso `__CPM_NO_G2218`.
- Guardiano `npm run selfie-2218`. Verdi: scene-spogliatoio, festa-composta, festa-1616, secchio-pugno-2157, mappa-unica, test:logic. Foto `selfie-2218-prima-dopo.jpg`.
- `spogliatoio-1177` riparato: fotografava dopo 10 s di orologio, col velo d'apertura ancora chiuso (foto nera nei due bracci, a volte verde per 0 a 0, anche sulla 7.999.697). Ora aspetta che il velo si alzi, e una foto nera e' rossa «non giudicata». Verde: parete 7,7 contro 4,2, pavimento 6,5 contro 2,6. Nel gioco il velo si alza regolarmente.

## Giro 2219 · PO-2446 — Festa: le mani di chi rovescia il secchio stanno sul secchio
- Segnalazione del thread ambienti (braccio corto, polso piegato agli autografi e in festa). Misurate le braccia in 14 scene: ossa sempre della stessa lunghezza, nessun polso visibile oltre 60 gradi. Il difetto vero era il compagno col secchio: mano sinistra storta davanti alla parete senza toccarla, dita della destra dentro il secchio quando si rovescia.
- Misura prima → ora: dita dentro la parete 9,3 → 0,2 cm; palmo dalla parete fino a 9,6 → 3,4 cm.
- Correzione (src/16, `_mani2219`): ogni palmo appoggiato alla sua parete, dita distese lungo la parete, segue il secchio mentre ruota. Rosso `__CPM_NO_G2219`.
- Guardiano `npm run mani-secchio-2219`. Verdi: secchio-pugno-2157, gavettone-895 (terzo braccio ora senza le mani nuove), 930, 931, festa-composta, pugno-2021. festa-882 rosso SECCHIO come sulla base. Foto `mani-secchio-2219-prima-dopo.jpg`.

## Giro 2220 · PO-2447 · chi palleggia ha le mani sciolte e i piedi per terra (spot e scuola calcio)

- Difetto (visto ingrandendo la camera vera): per tutta la scena l'eroe teneva le mani a tenaglia, polso piegato di 28-33 gradi e dita chiuse a C, uguali a ogni tocco. La cattura del palleggio non contiene le mani.
- I piedi sembravano sospesi sul prato. Misurato sulle suole vere: il piede d'appoggio e' a terra e piatto (2-6 gradi). Mancava l'ombra di contatto: il cerchio sotto il corpo e' largo e pallido.
- Correzione (`_palleggia2220`, src/16): la mano segue l'avambraccio col palmo verso la coscia, dita appena piegate e accostate; un'ombra stretta sotto ogni scarpa, che si spegne quando il piede sale. Le braccia restano quelle della cattura.
- Misura: polso 3-4 gradi (prima 28-33), palmo verso il corpo 0,88-0,91, ombra a 4 cm dal piede d'appoggio.
- Guardiano `npm run palleggio-mani-2220`, rosso `__CPM_NO_G2220`. Foto `palleggio-2220-prima-dopo.jpg`.
- `palleggio-sf8` riparato: aspettava 12 s di orologio e qui misurava 68-102 fotogrammi (non giudicato, anche sulla 7.999.697); ora aspetta 100 fotogrammi e 10 tocchi, e il rosso deve cadere per il pallone nella gamba. Verdi anche saluto-1881, mani-secchio-2219, mappa-unica, test:logic.
- Guardati senza difetti: ufficio, bordocampo, ospedale, beneficenza.

## Giro 2221 · PO-2448 · nel ritiro nessuno attraversa nessuno
- Difetto (misurato sulle dieci scene del ritiro, distanza fra ogni coppia di corpi a orologio finto): nella corsa di gruppo il mister stava sulla corsia esterna e quattro giocatori, eroe compreso, gli passavano dentro (5-21 cm fra i bacini). Nella partitella i compagni si attraversavano (12-20 cm) e stavano fermi il 60% del tempo. Negli scatti i dieci correvano con passi identici e arrivavano nello stesso istante; anche corsa e slalom avevano passi quasi uguali (somiglianza 0,98).
- Causa: i sorteggi `R(n)` di indici vicini danno valori vicini; la meta dopo cadeva quasi dov'era quella di prima.
- Correzione (src/16): mister fuori dalla pista (`_g2221`); nella partitella chi ha un altro davanti gli gira attorno e nessuno sceglie una meta occupata; mete sparse davvero (`caso2221`); passi sfasati (`passo2221`); arrivi degli scatti distanziati fino a 0,3 s.
- Misura: nessuna coppia sotto 45 cm in tutte e dieci le scene; somiglianza dei passi sotto 0,3; partitella ferma il 28% del tempo invece del 60%, strada percorsa in 34 s 87-103 m a testa.
- Guardiano `npm run ritiro-corpi-2221`, rosso `__CPM_NO_G2221`. Foto `ritiro-2221-prima-dopo.jpg`.

## Giro 2222 · PO-2449 · nel tuffo il gomito del portiere non cambia lato
- Difetto (segnalato dal controllo tuffo-braccio-2000 sulla 7.999.699): sulla presa, a 1,16 s della clip, l'omero destro girava di 104 gradi in un fotogramma.
- Causa misurata: non la regola delle spalle ma la presa del pallone (`_ik1025`). Il pallone e' a mezzo braccio dalla spalla e la mano della clip gli sta quasi davanti: il lato del gomito, ricavato dalla clip, si ribaltava due volte in 0,15 s. Il giro 2018 spostava la spalla di pochi centimetri, quanto bastava per cadere nella zona incerta.
- Correzione (src/12 `_polo2222`): nel tuffo e nelle parate dei rigori il lato del gomito parte da quello del fotogramma prima e gira al massimo di 420 gradi al secondo.
- Misura: rotazione massima del braccio 55 gradi per fotogramma invece di 104. Guardiano `npm run tuffo-braccio-2000` con un terzo braccio, rosso `__CPM_NO_G2222`.

## Giro 2223 · PO-2450 · serata di presentazione: il primo fotogramma del saluto si misura da solo
- Segnalazione: serata-261 parte C rossa («gradino al primo fotogramma del saluto: omero destro 4,3°, avambraccio destro 4,2° > 4»).
- Misura: il saluto non fa nessuno scatto. Confrontando il braccio prima e dopo il saluto nello stesso fotogramma il gradino e' 0,03 e 0,09 gradi. Il controllo confrontava due fotogrammi vicini, e fra i due c'e' anche la fine del passo, che non e' rallentata: 1,5-2,1 gradi qui, 4,3 su una macchina piu' lenta.
- Correzione, solo nel controllo: testimone di banco `g2223` in src/16 e soglia 1 grado invece di 4 (piu' stretta). Il rosso `__CPM_NO_G261` da' 1,3 e 3,2 gradi e cade.

## Giri 2224-2226 (PO-2451, PO-2452, PO-2453) · fluidità fuori dalla partita
Richiesta di Antonio, 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».
Censimento nuovo `tests/visual/fluidita-2224.mjs <scene>`: per ogni corpo visibile, tratti senza alcun movimento e scatti fra due passi dell'orologio finto.
- **2224** · In infermeria, fisioterapia, ufficio, firma, sala stampa, bordocampo, ritiro (riposo) e spogliatoio i corpi fermi restavano immobili come statue. `_respira2224` (src/16): petto, collo e peso si muovono piano; le mani appoggiate restano al loro posto (IK a due ossa). Non rimette mai la posa del fotogramma prima: lo fa chi riscrive la posa. Rosso `__CPM_NO_G2224`.
- **2225** · Spogliatoio: il piede in spinta scattava quando `_piedi1716` lo prendeva quasi verticale (ora sfuma fra 59 e 72 gradi) e le braccia del mister saltavano dopo l'applauso (ora in 0,6 s). Rosso `__CPM_NO_G2225`.
- **2226** · Ritiro, tiri: il portiere restava disteso e ricompariva in piedi al centro. Ora si rialza, torna in porta camminando e riprende la guardia. Il corpo specchiato passa dalla regola delle spalle raddrizzato e poi rispecchiato (i quaternioni di mondo di un corpo specchiato non sono rotazioni). Rosso `__CPM_NO_G2226`. Foto `portiere-ritiro-2226-prima-dopo.jpg` (sopra prima, sotto dopo).

Guardiano `npm run fluidita-2224` (verde + tre rossi, circa 2 minuti e mezzo).
Controlli adattati: `infermeria-1018` (mani ammesse 3 cm di strada, piedi sempre 5 mm), `ufficio-862` (lo spostamento della testa pesa un quarto, mani sempre entro 0,5 cm), `lettino-2156` (il rosso deve far cadere A e B: l'orlo non distingue più i due bracci, già così sulla 7.999.700).
Trovato e corretto dai controlli: nella foto della firma le braccia tornavano davanti alla sciarpa.
Rosso già sulla base: `piedi-a-terra-1716`. Oltre 9 minuti qui, non giudicato: `ritiro-518`.

## Giri 2283-2285 / PO-2510-2512: l'ingresso in campo scorre (25/12)

Richiesta di Antonio 25/12 01:44 UTC: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».
Misura: ventidue corpi a passi di 1/30 s dell'orologio finto, dalla bocca del tunnel alla fila.

- **2283** (src/12 `animWalk`, rosso `__CPM_NO_G2283`). A 15 cm dal posto ogni giocatore ci saltava in un fotogramma (4,45 u/s contro una camminata a 2) e si girava di colpo; chi usciva dal tunnel perdeva un passo (2,1 / 0,2 / 2,1 u/s). Ora gli ultimi passi frenano fino al posto esatto, il giro verso la camera ha una velocita' che sale e scende, il fotogramma sulla bocca del tunnel si divide fra colonna e prato, e la camminata si scioglie nella posa ferma mentre il corpo rallenta (da 1,15 a 0,35 u/s). Velocita' massima 2,2, passi persi 0.
- **2284** (src/12 `_braccia1693`, rosso `__CPM_NO_G2284`). Il mixer non riscrive un osso che nella clip non e' cambiato: a corpo fermo la correzione delle braccia ripartiva dal proprio risultato e la mano destra saltava di 13 cm e tornava. Ora prima di misurare si rimette l'ingresso della clip. Vale anche per i giocatori fermi in partita.
- **2285** (src/11 `_giunta2285` al caricamento, rosso `__CPM_NO_G2285`). Le clip di camminata, corsa, corsa all'indietro e passi laterali finivano mezzo fotogramma prima di tornare alla prima chiave: a ogni falcata tutto il corpo saltava quel mezzo fotogramma (ginocchio 3,9 gradi, omero 2,5, mano 3-4 cm). Si aggiunge la chiave di chiusura alla distanza che tiene la velocita' delle chiavi vicine. Scatti della mano in tutto l'ingresso: 85 prima, 4 dopo. Vale per ogni scena e per la partita.

Guardiano `npm run ingresso-fluido-2283` (verde e tre rossi).

## Giri 2286-2287 / PO-2513-2514: ritiro, tiri e riposo (25/12)
- **2286** (src/16 modo «tiri», rosso `__CPM_NO_G2286`). Al tiro dopo il pallone saltava dalla porta al dischetto (15,9 m in un fotogramma). Ora il preparatore passa rasoterra un pallone nuovo, quello calciato rallenta e si ferma, e i palloni tornano al mucchio solo dopo quattro tiri. Guardiano `pallone-ritiro-2286`: passo massimo 0,82 m, 3 palloni arrivati rotolando, 3 fermi; rosso 15,89.
- **2287** (src/16 modo «riposo», rosso `__CPM_NO_G2287`). I sei seduti erano la stessa posa sei volte, chini e fermi, col bacino 10 cm sotto il piano di un cassone alto 46. Ora la panca a doghe e' alta 31, i busti sono diversi, a coppie si voltano a parlarsi e poi guardano il campo, quattro hanno le mani sulle gambe e il pantaloncino e' chiuso sulla coscia. `_gambale2012` ha l'opzione `cavallo2287` (il telo fra le gambe resta fermo: assegnato a una gamba o all'altra faceva denti chiari) e `_coscia1884` l'opzione `giu1884` (3,5 cm: il telo rado del corpo lontano). Guardiano `riposo-2287`: bacino 5 cm sopra la panca, 6 teste che si voltano, mani a 10,5-12,7 cm dall'asse del femore; rosso: bacino 10 cm sotto, 0 teste.
- `walkout-fermi-197`: il braccio rosso spegne anche 2283, che da solo gia' cura quel difetto.
- `fluidita-2224`: ripresa dello spogliatoio 13 s (il passo misurato cadeva sul bordo), il rosso del riposo spegne anche 2287.
- Rossi GIA' sulla base 5f76ed47: mani-cosce-1884 (37 mm, ora 28), braccia-1875, panchina-2015, passi-1718, passi-1029 (il braccio rosso non e' rosso).
- Foto e filmato: `riposo-2287-prima-dopo.jpg`, `ingresso-2283-prima-dopo.mp4`.

## Giri 2288-2289 / PO-2515-2516: la panchina in partita (25/12)
- **2288** (src/11 `abbassaSedili2288`, src/12 `_abbassa2148`, rosso `__CPM_NO_G2288`). I sedili nuovi del giro 2107 erano a 0,77 e le riserve sedute a 0,40: erano dentro il sedile. Ora il piano segue la seduta dei corpi. Misura coi raggi sulla geometria disegnata: bacino da -25,7..-19,4 cm (dentro) a 11,3..17,6 cm sopra il piano (il bacino e' un osso, sta dentro il corpo).
- **2289** (src/12 `_posto2289`, tabella `POSTO2289`, rosso `__CPM_NO_G2289`). Le dodici riserve erano la stessa posa dodici volte. Ora ognuna ha il suo busto (17 gradi fra il piu' avanti e il piu' indietro, prima 0) e il suo sguardo (69 gradi, prima 3); le mani restano sulle cosce. Pantaloncino senza denti chiari al cavallo.

Guardiano aggiornato: `npm run panchina-2015` (verde e rosso). Il busto si misura dal bacino al collo.
Foto: `panchina-2289-prima-dopo.jpg` (sopra prima, sotto dopo).

## Giro 2290 / PO-2517: ritiro, tiri, si vede chi calcia (25/12)
- **2290** (src/16 modo «tiri», `cam518` con `segue`, rosso `__CPM_NO_G2290`). Partito dalla pausa del portiere fra un tiro e l'altro: misurata e guardata al telefono, e' gia' a posto dal 2226. Il difetto era un altro: nel quadro stretto del telefono tre tiri su quattro partivano da fuori quadro (l'eroe, primo tiratore, a 4 mezzi quadri di distanza). Ora la camera sta dietro al tiratore con la porta intera davanti e scorre lungo l'arco fino al prossimo; l'ordine va e torna sull'arco, l'eroe calcia per primo e due volte ogni sei tiri; mister e compagni in attesa stanno di lato.
- Guardiano `npm run tiratore-quadro-2290` (verde e rosso): tiratore e pali nel quadro a ogni tiro, nessuno davanti, camera senza strappi (passo massimo 0,23 m, cambio 0,009 m).
- Foto: `tiri-camera-2290-prima-dopo.jpg` (la prima a sinistra e' il prima).

## Giro 2291 / PO-2518: le mani di chi porta il secchio (25/12)
- **2291** (src/16 `_mani2219`, rosso `__CPM_NO_G2291`). Nella festa chi porta il secchio aveva il polso destro piegato di 79 gradi per tutta la scena, e alzandolo il gomito scattava di 35 gradi in un fotogramma (polso fino a 107). Ora tiene i gomiti bassi e indietro (polso 64) e, alzando il secchio, verso delle dita e del gomito cambiano in 0,1 s: polso al massimo 88, scatto 14. `braccia-1875` torna verde (era rosso gia' sulla base per questo polso).
- `mani-cosce-1884`: il gioco era giusto, il controllo misurava a 3,4 s due compagni che stanno ancora portando le mani giu'. Ora misura a 4,4 s: 15-18 mm, soglia 20 invariata, rosso 31.

## Giri 2292 / PO-2519 e 2227 / PO-2454: ritiro, partitella, scatti e discorso del mister (25/12)
- **2292** (src/16 `partita2292`, rosso `__CPM_NO_G2292`). Nella partitella gli otto andavano ognuno a una meta a caso e il pallone volava da un piede all'altro, anche a un avversario, senza che nessuno calciasse; al telefono era fuori dal quadro il 42% del tempo. Ora sono due squadre: chi ha il pallone si gira verso il compagno e lo calcia, il pallone rotola, il compagno gli va incontro; gli altri si smarcano, gli avversari marcano e uno va in pressione, ogni tanto un passaggio e' intercettato. La camera segue il pallone.
- Guardiano `npm run partitella-2292` (verde e rosso): pallone nel quadro 100%, mai quattro addosso al pallone, 7 passaggi in 20 s, nessun pallone che parte da solo. `ritiro-corpi-2221`: nel braccio rosso si spegne anche il 2292 (le mete a caso non ci sono piu').
- **2227** (src/16, rosso `__CPM_NO_G2227`). Scatti: camera di lato che corre con la batteria, stacco alla partenza dopo, tabellone in fondo alle corsie, ultima batteria da due nelle corsie centrali. Discorso: il mister era tagliato a meta' dal bordo, ora e' intero col gruppo davanti e il preparatore accanto.
- Guardiano `npm run ritiro-quadro-2227` (verde e rosso): almeno due corridori nel quadro nel 94% delle letture (prima 34%), mister intero 100% (prima 15%).
- Foto: `partitella-2292-prima-dopo.jpg`, `ritiro-quadro-2227-prima-dopo.jpg` (sopra prima, sotto dopo).

## Giro 2343 / PO-2570: ritiro, il passo nasce dalla velocita' (25/12)
- **2343** (src/16 `loco2343`, `_fase2343`, rosso `__CPM_NO_G2343`). Negli scatti si passava da 0 a 6 m/s e da 6 a 0 in un fotogramma (52 partenze o fermate secche in 14 s) e a ogni cambio di passo la clip ripartiva da capo: piedi e mani saltavano fino a 38 cm. Ora le clip di passo, corsetta e corsa girano insieme con le gambe in fase e pesano secondo la velocita' del corpo; il passaggio entra ed esce sopra. Lo scatto ha spinta, traguardo, frenata, fiato e ritorno di corsetta; ognuno parte e corre con tempi suoi; il tabellone segna 2,92-3,22.
- Guardiano `npm run passo-ritiro-2343` (verde e rosso): salto massimo 7-8 cm (rosso 38 e 22), cambi secchi 0 e 1 (rosso 52 negli scatti). `ritiro-corpi-2221`: il braccio rosso spegne anche il 2343.
- `ritiro-1905`: il braccio rosso spegne anche le camere nuove (2227, 2290, 2292, 2343), che curavano da sole gli stessi tagli.
- Guardate anche: gala' (presentatori interi e vivi), scuola (il palleggio non ha giunte), autografi (lo strappo misurato e' lo stacco sulla foto): niente da correggere.
- Foto: `scatti-2343.jpg` (partenza, corsa, frenata).

## Giro 2344 / PO-2571: rossi del treno grande sulle scene fuori partita (25/12)
Rifatti uno per uno sul banco i rossi della corsa 51672791801 che toccano queste scene.
- **Difetti veri, corretti (2344):** ritiro di giorno, mani e avambracci arancioni accanto al viso (`CORPO1879['ritiro-day']`, rosso `__CPM_NO_G2344`): mano/viso da 17 a 5, avambraccio/viso da 9 a 3-8. Gala', il presentatore passava di 3 mm l'altezza massima (1,95 m): ora la statura estratta si ferma prima.
- **Gioco giusto, controlli da riparare:** `viso-braccia-1879` (materiale di misura diviso fra gruppi con e senza colore per copia: three r128 cade; ora misura anche la mano), `dita-1029` (la presa del 1711 scrive gia' le dita: i bracci che provano la correzione spengono anche il 1711), `autografi-883` (fiducia 70 sopra il tetto del giro 2099, scendeva da sola: ora 55), `passi-1029` (l'arbitro non e' piu' disegnato in scelta: il suo sobbalzo si legge alla fonte, soglia 0,01 nel verde e 0,05 nel rosso), `coppa-mani-191` (il difetto del 191 non nasce piu', che il controllo veda lo prova il rosso del 443).
- **Verdi al primo giro qui:** coppa-in-mano-1711, mani-1876, mani-1747, pantaloni-1717, firma-1019, spogliatoio-854.
- Resta rosso `festa-882` (prova SECCHIO), gia' rosso prima di questi giri.
- Foto: `ritiro-colore-2344-prima-dopo.jpg` (a sinistra prima).

## Giro 2345 · PO-2572 — il secchio d'acqua cade sulla testa di chi ha segnato
- **Difetto vero** (rosso nel treno grande: `gavettone-887`, `festa-882` voce SECCHIO). A 30 fotogrammi al secondo di orologio finto arrivavano sulla testa 8-56 gocce su 170: il resto cadeva davanti al viso.
- **Cause misurate**: (1) il centro della testa si calcolava dalla direzione collo-testa; dal giro 2157 chi aspetta l'acqua usa la clip da fermo, che ha il collo inclinato di 50 gradi e la testa dritta, e la mira finiva 8 cm davanti; (2) appena arriva la prima goccia il giocatore si scuote e la testa si sposta di 10 cm, con il getto ancora in volo (0,6 s); (3) con pochi fotogrammi al secondo l'acqua scendeva al rallentatore (passo massimo 0,05 s).
- **Correzione** (src/16): `_cranio2345` legge il centro del cranio dai vertici della testa; le gocce ancora in alto correggono piano verso la testa; il volo si calcola a passi brevi. Ora 170 su 170. Rosso `__CPM_NO_G2345` (33%).
- **Guardiano**: prova «acqua» dentro `gavettone-887` (verde almeno 90%, rosso al massimo 60%).
- **Controlli riparati**: `polsini-1105` (la fila degli autografi dal giro 2051 finisce prima della misura), `piedi-a-terra-1716` (i giri 1744 e 2049 curano gli stessi difetti: il braccio rosso spegne anche loro).
- `mister-578`: il verde passa; il rosso non riproduce piu' la frase doppia. E' una scheda della partita, non toccata qui.
- Foto: `secchio-2345-prima-dopo.jpg` (tre momenti prima, tre dopo).
- `capelli-1029` riparato: dal giro 1521 i corpi nascono uno alla volta e le mappe non si moltiplicano piu' da sole; il braccio rosso spegne anche quello (rosso 9 mappe, verde 3).
- `vesti-1522` (ritiro): immagini identiche fra i bracci, ma il fermo piu' lungo ora e' il primo disegno della scena (programmi della scheda grafica, 2-3,7 s sul banco senza scheda), uguale nei due bracci. Provata e SCARTATA la nascita della squadra un corpo alla volta: il fermo di 1,1-1,3 s si spezza, ma la scena e' pronta 3 s dopo e il fermo maggiore resta. Voce per le prestazioni.
- Corpi aggiornati (mani dei giri 2113 e 2182): riguardati da vicino autografi, ospedale, scuola, beneficenza, firma, ufficio, panchina: nessun difetto.

## Giro 2346 · PO-2573 — Autografi: la mano non salta più fra una firma e l'altra
Causa: il ciclo della firma dura 3,2 s e nel fotogramma in cui ricomincia la punta della penna tornava dalla fine all'inizio del foglio (7,8 cm in un fotogramma, camera ferma).
Ora torna indietro a penna alzata fra 2,45 e 3,15 s. Polso al massimo: 2,35 m/s prima, 0,41 dopo. Guardiano `autografi-1719` (tetto del polso da 4 a 1 m/s, braccio rosso `__CPM_NO_G2346`).
Foto: `autografi-2346-prima-dopo.jpg`.
Sonda `fluidita-2224` corretta: scarta gli scatti coperti dal velo nero (filtro CSS, invisibile nelle foto della tela) o da uno stacco di camera.
Sospetti chiusi senza modifiche: spogliatoio (mani a 0,13 s sotto il velo; arresto a fine scena, a dissolvenza in corso da 0,9 s), autografi a 6,3 s (stacco), firma (cambio di posto a schermo nero),
scuola calcio (saltello registrato a 0,77 s dentro la clip: prima e ultima chiave sono uguali). Galà e parata: nessuno scatto.
Non girati: gate completo, partita-vera.

## Giro 2347 · PO-2574 — Autografi: la dedica, poi la firma
Alla ripresa del ciclo il cartoncino tornava bianco in un fotogramma, in mano all'eroe. Ora scrive la dedica, alza gli occhi verso il tifoso e comincia la firma sulla riga sotto.
Nella scena (4,6 s) la seconda riga si vede solo cominciare. Guardiano `autografi-1719`: cartoncino cancellato 0 volte nel verde, 1 nel rosso `__CPM_NO_G2347`.

## Giri 2348 e 2349 · PO-2575 e PO-2576 — Ritiro, riposo: le mani sulle cosce
2349: regressione della 7.999.708. Il conto veloce della coscia (giro 2354) non sottraeva più `giu1884`, i 3,5 cm del telo rado dei corpi lontani: le mani galleggiavano sopra le cosce (14,3-16,4 cm dall'asse
del femore, tetto 13). Rimessa la sottrazione, il conto veloce resta. Ora 10,8-12,9 cm.
2348: ogni seduto prendeva la posa in un fotogramma suo e le mani saltavano (fino a 18 cm); fra una fase e l'altra del ritiro lo stacco non passa dal nero, quindi si vedeva. Ora si posano in mezzo secondo (massimo 2 cm a fotogramma).
Guardiano `riposo-2287`, secondo braccio rosso `__CPM_NO_G2348` + `__CPM_NO_G2349`. `mani-2354` verde (solo braccio verde letto). Foto `riposo-2349-prima-dopo.jpg`.
Infermeria, ospedale e beneficenza rimisurati: nessuno scatto. Non girati: gate completo, partita-vera.

## Giro 2350 · PO-2577 — il cerchio nello spogliatoio (25/12)
Le varianti dello spogliatoio (cerchio, capitano, sconfitta, fascia, festa in cerchio, selfie) non erano mai state misurate: la sonda apriva sempre la prima.
Difetti nel cerchio prima della partita: 1) il protagonista saltava di 47 cm in un fotogramma e tornava dopo 0,3 s (l'ancora dei piedi dell'alzata, `ALZATA17`, valeva ancora dopo la camminata);
2) uscendo passava a 9 cm dal centro di un compagno; 3) la camera della camminata stava alle spalle del mister, che copriva lo schermo per circa 4 s. Nella scena del capitano il capitano copriva l'eroe nel 29% dei fotogrammi.
Correzione: `_g2350` (src/16), via larga `_via2350`, camera dal lato della panca, 0,3 s in piu' alla fine del cerchio. Rosso `__CPM_NO_G2350`.
Guardiano `cerchio-2350`: salto 5,1 cm (rosso 47,2) · compagno piu' vicino 65 cm (9) · corpo davanti alla camera 214 cm (25) · eroe coperto 0% (100; capitano 0% contro 29). Foto cerchio-2350-prima-dopo.jpg.
Senza scatti: capitano, sconfitta, fascia, festa in cerchio, selfie. «giro», «incrocio» e «potenza» del ritiro sono tipi di tiro, non fasi: il loro zero del censimento precedente non vale.

## Giro 2351 (PO-2578): filmato d'avvio, l'esultanza e il portiere
- Misurato con `fluidita-2224` (22 s): dopo il gol il protagonista restava immobile in affondo, mani davanti al viso, per 5,5 s; al tuffo le mani del portiere scattavano di 26-30 cm.
- Causa 1: finita la corsa, la clip del tiro restava congelata sull'ultimo fotogramma. Ora si alternano pugno al cielo e braccia alzate verso la curva (clip gia' nel pacchetto dei corpi). Scartata la clip dell'applauso: portava le mani davanti alla bocca.
- Causa 2: per il tuffo il portiere viene specchiato, e spalle e appoggio dei piedi erano calcolati sul corpo specchiato, dove i quaternioni di mondo non sono rotazioni. Ora `_dritto2351` raddrizza, calcola e rispecchia.
- Dopo: protagonista fermo al massimo 0,6 s, scatti del portiere 0-5 cm. Guardiano `npm run intro-2351` (verde e rosso `__CPM_NO_G2351`).
- Foto: `intro-2351-prima-dopo.jpg`. Non girati: gate completo, partita-vera.

## Giro 2352 (PO-2579): ingresso in campo, la siepe dentro il tunnel
- Trovato guardando l'ingresso da vicino: un blocco verde tagliava le gambe a chi era ancora nel tunnel. E' la recinzione della Tribuna Ovest (siepe, cancellata o vetro, lunga quanto la tribuna): il giro 411 aveva scavato il corridoio nel basamento ma non aveva aperto la recinzione, e i ventidue ci passavano attraverso.
- Ora la recinzione si apre sulla bocca, larga quanto il corridoio (src/11, `recinto2352`). Rosso `__CPM_NO_G2352`.
- Guardiano `npm run tunnel-siepe-2352`: 18 tipologie di stadio in una pagina, 99 raggi nel corridoio. Verde: 0 raggi sbarrati ovunque. Rosso: 7 stadi con l'ostacolo nei primi 8,5 u (borgo 1,3 · catino 1,8 · provincia 2,2 ...); negli stadi grandi stava piu' in fondo, a 10-14 u.
- Corpi, mani dei bambini e passo dell'ingresso riguardati ingranditi: a posto.

## Giri 2441-2443 (PO-2668-2670): fascia della fisioterapia, mani sulle cosce, testa del mister
- 2441: sul polpaccio c'era una mattonella rigida staccata dalla pelle, coi cavi per aria. Ora una fascia morbida calcolata sulle sezioni vere della gamba (`_fascia2441`, src/16), due elettrodi tondi, cavi che cadono a terra. Guardiano `npm run fascia-2441`: 98 raggi, 0 punti bucati, distacco medio 7,5 mm e massimo 1,0 cm. Rosso `__CPM_NO_G2441`. Foto `fascia-2441-prima-dopo.jpg`.
- 2442: due cause. Con le mani nuove il palmo di chi e' seduto restava alto: ora il punto piu' sporgente affonda fino a 9 mm. E la posa, calcolata una volta come angoli, seguiva il respiro del busto: la mano saliva fino a 11 mm e scendeva di 6. Ora il polso si ricorda il suo punto sulla coscia e gomito e spalla lo rincorrono (`_segueCoscia2442`). `mani-cosce-1884`: massimo 14 mm (limite 20, prima 22). Rosso `__CPM_NO_G2442`. `lettino-2156` misura ora il contatto della pelle (<= 15 mm) e non piu' l'osso della nocca, che dipendeva dalla mano montata.
- 2443: segnalato rosso `gesto-1224` (= `gesti-sguardi-992` col solo ufficio). Causa: il respiro del giro 2224 spostava la testa del mister seduto di 0,93 cm (limite 0,5). Respiro ridotto (k 0,85 -> 0,42): 0,31 cm, limite invariato. Rosso `__CPM_NO_G2443`. Il controllo apriva la finestra «dopo il gesto» a tempo fisso e leggeva una posizione rinnovata ogni mezzo secondo: ora parte dalla fine vera del gesto piu' un rinnovo (mani 0,04 cm, due volte su due).
- Verdi: infermeria-1018 (solo braccio verde), lettino-2156, mani-cosce-1884, riposo-2287, braccia-1875, panchina-2015, mani-2354 (braccio verde); `fluidita-2224` su infermeria, ufficio, sala, riposo e spogliatoio (ritiro ai tiri non giudicato: tempo finito). Non girati: gate completo, partita-vera, il resto di gesti-sguardi-992.

## Giri 2444-2445 (PO-2671, PO-2672): autografi, la firma intera e da vicino
- 2444: la fila dura 4,6 s, dedica e firma ne chiedevano 5,7: lo stacco della foto arrivava a meta' firma (52%). Tempo della penna x1,2: ora la firma e' finita (94-95%, il punto in cui la penna si stacca) e la penna e' alzata. Rosso `__CPM_NO_G2444`.
- 2445: a 412x915 l'eroe era alto il 20% dello schermo. Ora la camera va dal capannello al primo piano di chi firma in 3,1 s: 41,7% allo stacco. Rosso `__CPM_NO_G2445`.
- Guardiano `autografi-1719` esteso con le due misure (limiti 90% e 40%), verde e rosso. Verdi anche autografi-883 (da solo; con tre lavori insieme sbagliava i tempi), 1023, 1184, 1613, 1877. autografi-2040 non finito in 2 minuti. Foto `autografi-2445-prima-dopo.jpg`. Non girati: gate completo, partita-vera.

## Giri 2446-2447 (PO-2673, PO-2674): alla firma si vede chi firma; scuola e ospedale arrivano prima al gruppo
- 2446: a 412x915 le riprese larghe avevano al centro la libreria: dell'eroe restava il braccio, il presidente era tagliato; nel primo piano mezzo quadro era la cartella scura. Ora la camera sta dal lato del presidente (viso, mani, penna e contratto insieme), poi una ripresa e' per il presidente. Da li' si vedeva il vuoto: aggiunta la quarta parete (carta, boiserie, porta, foto dello stadio), a una faccia sola perche' la camera della foto finale le sta dietro. Rosso `__CPM_NO_G2446`.
  Guardiano `firma-volto-2446`: viso e mano dell'eroe nel quadro 100% (rosso 0%), viso del presidente 100% (rosso 0%), la parete non copre mai la foto finale. `firma-1754` e `firma-1178` misurano riquadri fissi dell'arredo: girano con la camera di prima. `firma-2037` riconosce il primo piano entro 1,75 m (era 1,4).
- 2447: a scuola e in ospedale l'avvicinamento durava tutta la scena: ora meta'. La distanza finale resta quella che tiene dentro tutti (giro 1095). Rosso `__CPM_NO_G2447`. Guardiano `arrivo-2447`: a 4 s grandezza 100% della finale (rosso 90%).
  `scuola-1172` D confronta i fotogrammi con e senza arredi: con la camera nuova il braccio spoglio corre di piu' (18,1 di media contro 15,8) e il rapporto scende sotto 0,85, mentre il gioco vero resta uguale (14,3 contro 14,0, tre misure per parte). Il controllo gira quindi con la camera su cui e' tarato, in tutti e due i bracci.
- Verdi: firma-volto-2446, arrivo-2447, firma-1019, 1029, 1178, 1617, 1754, 2037, mani-firma-1882, penna-firma-1819, dita-firma-1883, scuola-1770, ospedale-1170, ospedale-1772, bimbi-1095, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.
- Unione con la 7.999.710: dal giro 2416 l'ufficio della firma cambia col club (piccolo, medio, grande). La parete alle spalle dell'eroe segue lo stesso livello: porta chiara e zoccolo senza specchi nel piccolo, filo di luce nel grande. Foto: `firma-2446-uffici.jpg`.

## Giri 2448-2450 (PO-2675, 2676, 2677): festa e presentazione da vicino, l'autista del pullman
- 2450, Antonio 25/12: «Autista terribile». L'autista era una sagoma piatta disegnata sul parabrezza; il pullman della parata era rosso acceso con la squadra granata e gli specchietti erano blocchi quadrati.
  Ora nella parata e nell'arrivo allo stadio c'e' un corpo vero dello staff, seduto, in divisa scura, con le mani chiuse sul volante e lo sguardo sulla strada, dentro una cabina con parabrezza trasparente. Il volto e' uno di otto scelti a vista.
  La carrozzeria passa dalla correzione del giro 1615, gli specchietti sono sagomati. Rosso `__CPM_NO_G2450`. Foto `autista-2450.jpg`.
  Guardiano `autista-2450`: dita a 0,1-0,9 cm dal centro del tubo, viso verso la strada 0,99, scocca a dE 6,1 dal granata (rosso 10,6) e 2,4 all'arrivo (rosso 13,9), disegni 378 contro 378 e 103 contro 94.
  Trovato da `viaggi-1900`: col volto dell'autista in arrivo il velo nero dei volti (giro 1029) copriva l'arrivo del pullman. La scena ora dichiara `noVelo1029`.
- 2448: la festa nello spogliatoio era inquadrata larga, mezzo schermo di soffitto e tappeto. L'ottica si stringe scena per scena e lo sguardo scende sui corpi. Rosso `__CPM_NO_G2448`, guardiano `festa-vicino-2448`. Foto `festa-2448-prima-dopo.jpg`.
- 2449: alla serata di presentazione chi viene chiamato occupa il 43% dello schermo (era 22%), l'eroe 33% (18%), il primo della fila 23% (6%). Rosso `__CPM_NO_G2449`, guardiano `serata-vicino-2449`. Foto `presentazione-2449-prima-dopo.jpg`.
- Verdi: autista-2450, festa-vicino-2448, serata-vicino-2449, parata-705, 833, 838, 1163, 1755, vicino-1448, figurine-2155, legibility, pullman-1180, 1315, 1361, 1401, viaggi-1900, festa-882, gavettone-930, gocce-893, mani-secchio-2219, selfie-2218, spogliatoio-1752.
- Rossi anche sulla base: pullman-1020 (scena vera ferma in formazioni), pullman-1362 (luce 0 sul banco), pullman-204 (maglie della premiazione). Non finiti qui: cerimonie-192. Non girati: gate completo, partita-vera.

## Giri 2623-2624 (PO-2850, PO-2851): il pullman dell'arrivo allo stadio, la serata di beneficenza
- 2623, Antonio 25/12: «Cura tutte le scene 3d». Il pullman dell'arrivo aveva ruote staccate dalla carrozzeria, muso a scatola e finestrini dipinti. Ora passaruota scavati con dentro scuro, ruote con pneumatico, cerchio e dadi, muso e paraurti curvi, fari a LED, stemma sulla mascherina, vetri trasparenti con file di sedili, cappelliere e luci. Rosso `__CPM_NO_G2623`. Foto `pullman-arrivo-2623.jpg`.
  Guardiano `pullman-arrivo-2623`: raggi nel vano ruota sul fondo scuro e mai sulla carrozzeria (rosso 45 sulla carrozzeria), sedili veri dietro i vetri (rosso 0), sei ruote a terra entro 2 cm, 94 disegni contro 107.
- 2624: alla serata della fondazione l'eroe stava muto con le braccia lungo i fianchi, alto il 36% dello schermo. Ora tiene il microfono con la sinistra davanti alla bocca, saluta con la destra, e a meta' scena la camera gli e' davanti sopra la spalla della prima fila (44%). Rosso `__CPM_NO_G2624`. Foto `beneficenza-2624.jpg`.
  Platea (vale anche in sala stampa): un ciuffo squadrato copriva un orecchio solo (il centro della testa era spostato di 1,2 cm), capelli piu' fini.
  Guardiano `palco-microfono-2624`: testata a 8-10 cm dalla bocca, polso piegato al massimo 33 gradi, palmo verso il centro.
- `saluto-1881`: sul palco misura la posa senza microfono; due pagine alla volta invece di tre (sotto carico l'orologio di scena saltava il saluto).
- Verdi: pullman-arrivo-2623, palco-microfono-2624, autista-2450, pullman-1180, 1315, 1361, viaggi-1900, dettagli-2053, impegni-863, mappa-unica, test:logic 81/0.
- Rossi non di questi giri: pullman-1401 (aspetta i fondali di prima dei giri 2508-2511), ritmo-2051 sullo spogliatoio (9,75 s contro 10, uguale sulla base). Non girati: gate completo, partita-vera.
- Trovato da `ritmo-2051`: dal giro 2450 la scena aspettava l'autista fino a 3 s e l'arrivo durava 9,3 s. Ora l'attesa e' al massimo 0,4 s: 7,15 s. Verdi anche ritmo-2051 (pullman), saluto-1881, capelli-2230.

## Giro 2625 (PO-2852): il pullman scoperto della parata da vicino
- Antonio 25/12: «Cura tutte le scene 3d». Le ruote erano dischi a 18 lati che uscivano dalla fiancata (x 3,30 contro 3,20) senza passaruota, il pannello bianco della scritta tagliava ruota e finestrini, il retro era un muro senza fanali e sotto il pullman mancava l'ombra.
  Ora: passaruota scavati con la vasca scura, le stesse ruote del pullman dell'arrivo (`_pezziRuota2623`, usata da tutti e due), scritta su due fiancate che segue la ruota, retro con lunotto, fanali, griglia e targa, ombra sulla strada. Rosso `__CPM_NO_G2625`. Foto `parata-bus-2625-prima-dopo.jpg` (sopra prima, sotto dopo).
- Trovato guardando di sbieco: la vela trasparente scriveva la profondita' e copriva la scritta appena questa diventava trasparente. Ora non la scrive.
- Guardiano `parata-bus-2625`: ruote dentro 3,14 (rosso 3,30), 20 punti su 20 aperti attorno alle gomme (rosso 0), scritta visibile di sbieco su due fiancate, ombra e fanali, disegni entro 10 dal braccio rosso.
- Verdi: parata-bus-2625, pullman-1029, parata-1029, 1755, gente-2534, porta-2206, autista-2450, pullman-arrivo-2623, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 2626 (PO-2853): gomiti dell'eroe seduto sul lettino
- Segnalato dal thread degli ambienti: `seduto-1710` rosso anche sulla base (infermeria 4,3 cm, fisioterapia 4,2 cm, soglia 4).
- Causa misurata: le mani sulle cosce (`_maniSu1884`) riscrivono i gomiti dopo la posa del giro 1710, con l'apertura delle altre scene sedute (0,55). Spento quel passo i gomiti stanno a 2,1 cm.
- Correzione: solo sul lettino l'apertura e' 0,30. Gomiti a 3,6 e 3,5 cm; le altre scene sedute non cambiano. La soglia non e' stata toccata.
- Guardiano: `seduto-1710`, con un braccio rosso nuovo (`__CPM_NO_G2626`: 4,3 cm). Verdi anche lettino-2156, mani-cosce-1884, infermeria-1183, mappa-unica, test:logic 81/0. Non girati: gate completo e partita-vera.
- Foto: lettino-gomiti-2626.jpg (il «dopo» e' preso con 0,35, a occhio identico a 0,30).

## Giro 2627 / PO-2854: il fisioterapista lavora
- Difetto misurato: per 16 secondi il fisioterapista restava una statua, con le mani ferme sulla fascia e il polso alto piegato di 79 gradi.
- Correzione (src/16, `_g2627`): i palmi scorrono lungo la gamba (periodo 2,8 s, una mano segue l'altra), il busto respira; seduto 6 cm piu' indietro con il gomito vicino al corpo.
- Misure: corsa delle mani 3,5 e 3,8 cm, mai piu' di 0,14 cm in un fotogramma, polso 50 gradi, gomito mai teso, testa a 31 cm dal ginocchio come prima.
- Guardiano: `fisio-mani-2627`, rosso `__CPM_NO_G2627` (mani a 0 cm, polso 76).
- Due guardiani adeguati, perche' davano per scontato un fisioterapista immobile: `infermeria-1018` (strada delle mani del solo fisioterapista fino a 3 m sommati; i piedi restano fermi) e `seduto-1710` (giudica solo l'eroe).
- Verdi: fascia-2441, lettino-2156, seduto-1710, infermeria-1183, infermeria-1018 verde (visita e fisio, chiusura a tempo), mappa-unica, test:logic 81/0. Non girati: bracci rossi di infermeria-1018, gate completo, partita-vera.
- Foto: fisio-mani-2627.jpg (prima e dopo).

## Giro 2628 / PO-2855: al murale ognuno si volta sui piedi
- Difetto misurato: a meta' scena eroe e cinque tifosi cambiavano verso di 180 gradi nello stesso fotogramma, con la camera quasi ferma; prima della scopertura i tifosi erano statue per 3,6-4 secondi (caricamento compreso).
- Correzione (src/16, `_volta2628`): si volta prima l'eroe, poi gli altri con partenze sfalsate; tre passi sul posto con un piede sempre piantato, lo sguardo accompagna il corpo; la camera scende sui volti in una ripresa sola; chi aspetta respira. La mano sul cuore parte a voltata finita.
- Misure: al massimo 7,2 gradi per fotogramma (prima 180), partenze distribuite in 0,87 s, piede fermo entro 1,4 cm (mediana 0,07), statue fino a 0,5 s i tifosi e 0,9 s l'eroe.
- Guardiano: `volta-2628`, rosso `__CPM_NO_G2628`. Verdi anche gente-2580 (braccio verde), mappa-unica, test:logic 81/0. Non girati: braccio rosso di gente-2580, gate completo, partita-vera.
- La sonda `fluidita-2224` ora legge anche le ossa dei bambini: scuola calcio, ospedale e autografi senza scatti ne' statue.
- Misurate e a posto anche nozze, neonato, casa al mare, discorso del presidente, trainer, mental coach, preparatore, investimenti, accademia, vivaio.
- Foto: volta-2628.jpg.

## Giri 2629-2630 · PO-2856-2857 · braccia, mani, gambe e piedi in movimento
Antonio 25/12 20:10: «Occhio sempre alla naturalezza della braccia, mani, gambe e piedi nelle scene 3d».
Sonda nuova `corpo-2629.mjs` (orologio finto a 1/30 s): piede appoggiato che striscia, ginocchio rovescio o di lato, punta del piede, piedi incrociati, polso, gomito, dita, tremolio, scatti.
- 2629 brindisi col presidente: chi e' seduto brinda col gomito a 92-94 gradi e 10 cm sotto la spalla (prima 115-118 e 4 cm); il bicchiere sta piu' vicino. Per un istante, mentre lo prendono, due compagni distendono ancora quasi tutto il braccio.
- 2630 investimento: col pugno il protagonista scivolava indietro di circa 1,9 m per rimettersi dritto (ora il piede sinistro torna giu', 26 cm); a braccia a V restava in posa da pugile coi piedi che strisciavano per 57 cm (ora 0) e il braccio a mezz'aria (ora lungo il fianco); con la perdita i piedi scivolavano di 24-27 cm (ora 0).
- Misurate senza difetti: nozze, neonato, mare, dieci acquisti, mental coach, accademia, sei serate del presidente.
- Guardiano `naturale-2629` (verde + rossi `__CPM_NO_G2629`, `__CPM_NO_G2630`). Verdi anche staff-2576, presidente-2588, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 2769 · PO-2996: il ginocchio non scatta (presentazione e spogliatoio)
- Sintomo: nel ritorno in fila alla presentazione della squadra il ginocchio destro saltava di 11,6 cm in un fotogramma; nello spogliatoio, andando al tunnel, 8 scatti fino a 8 cm.
- Causa misurata: `_appoggio1718` porta la caviglia sul punto d'appoggio. Con la gamba quasi dritta due centimetri di bersaglio valgono circa 25 gradi di ginocchio (176 → 155 in un fotogramma).
- Correzione: la correzione del ginocchio rispetto alla clip cambia al massimo di 200 gradi al secondo; la gamba non resta mai piu' lunga del dovuto di oltre 2,4 cm.
- Dopo: presentazione 3 scatti → 0, spogliatoio 8 → 2 (massimo 5,5 cm). Costo: allo spogliatoio, in un solo fotogramma d'appoggio, la punta scende 0,6 cm in piu' (-3,6 contro -3,0).
- Guardiano `ginocchio-2769` (verde + rosso `__CPM_NO_G2769`); passi-1718 verde.

## Giro 2773 · PO-3000: la maschera dell'ossigeno aderisce al viso
Antonio 25/12: «La maschera dell'ossigeno. Quando urlo non è disegnata molto bene, non è attaccata al viso. Mi raccomando, tutti i dettagli delle scene 3D.»
- Dove: test da sforzo del centro (preparatore, livello 3), unica scena del gioco con la maschera; l'eroe corre per tutta la scena, non c'e' un momento da fermo.
- Causa: la maschera era una palla appesa davanti al naso (bordo fino a 58 mm dalla pelle, bocca scoperta), con una fascia sola all'altezza sbagliata e nessun tubo.
- Correzione (src/16 `_viso2773`, `_maschera2773`, `_tubo2773`): il guscio e' costruito sulla forma del viso di quell'eroe, dalla radice del naso al mento, con bordo morbido, due valvole e raccordo; due elastici (sopra l'orecchio e sotto il lobo) che girano sulla testa; tubo corrugato fino all'analizzatore sul tappeto, che segue la corsa. Bordo ed elastici si muovono con la pelle; quando arriva il volto vero la maschera si rifa' su quello.
- Misure in corsa, tre volti: bordo a 1,7 mm dalla pelle, viso mai fuori dal guscio, elastici entro 7,6 mm, mano mai a meno di 9 cm dal tubo.
- Guardiano `maschera-2773`, rosso `__CPM_NO_G2773`. Verdi: staff-2576, memoria-2576, prova-2579, mappa-unica, test:logic 81/0. Guardati a occhio sette volti (barba, ricci, chiari, scuri). Non girati: gate completo, partita-vera.
- Foto: maschera-2773.jpg.

## Giri 2770-2772 · PO-2997-2999: sotto la curva gambe e braccia non scattano
Antonio 25/12 20:10: «Occhio sempre alla naturalezza della braccia, mani, gambe e piedi nelle scene 3d».
- 2770 salti della fila: il salto si carica e atterra con le ginocchia (`_salto2583`); ginocchia che scattano 47 → 0 (massimo 11,4 cm → 0).
- 2771 passi rimasti accesi: spegnendo un canale di passo a meta' dissolvenza restava un peso che muoveva le gambe di chi era fermo; compagni con un passo acceso 8 → 0. ⚠️ La pulizia sta nel codice dei corpi usato anche in partita (src/12, dopo `_locoFade`).
- 2772 gomiti: il verso del gomito passa dalla clip al gesto insieme al peso del gesto (`_polo2772`), e la mano di chi applaude fa un arco invece di tagliare davanti al viso; scatti dell'avambraccio 26 → 0 nelle scuse, 19 → 1 (4 cm) in trasferta.
- Guardiano `curva-gambe-2770`, rossi `__CPM_NO_G2770/2771/2772`. Verdi: sotto-curva-2583, curva-gambe-2614, loco-directional, fluidita-2224, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giri 2774-2776 (PO-3001/3002/3003): oggetti addosso e in mano

Richiesta: Antonio 25/12 21:29 «mi raccomando, tutti i dettagli delle scene 3D». Primi piani di teste e mani in 14 scene (sonda `macro-2774.mjs`).

| Voce | Prima | Dopo |
|---|---|---|
| 2774 cappello di Natale: bordo-testa, spicchio peggiore | 36-41 mm (un anello rigido, storto) | 2-4 mm, costruito sul contorno della testa; lo chignon sta sotto |
| 2775 pollice-oggetto: firma · autografo · bicchieri · penna della cartellina | 35 · 30 · 10-15 · 15 mm | a contatto (circa -1 mm) |
| 2776 tavoletta e cartellina dello staff: osso della nocca dal fondo | 102-105 mm, sospesa | 24-25 mm (lo spessore della mano), pollice sul bordo |

Guardiano `oggetti-2774` (verde + rosso, `__CPM_NO_G2774` · `__CPM_NO_G2775` · `__CPM_NO_G2776`). Verdi anche staff-2576, presidente-2588, autografi-1719, firma-volto-2446, maschera-2773, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera (solo src/16 toccato). Foto `oggetti-2774-prima-dopo.jpg`.
Aperto: sciarpa della firma non stretta fra dita e pollice.

## Giri 2777-2778 (PO-3004/3005): la foto della firma

| Voce | Prima | Dopo |
|---|---|---|
| 2777 sciarpa: dita davanti al tessuto e sotto il bordo | 0 dita su 4 (dietro, sospese), polsi a 87° | almeno 3 su 4 per mano, pollice dietro, polsi 36-44° |
| 2778 mano del presidente sulla spalla | dentro la spalla (6-15 cm), polso 68° | posata sopra la tuta, braccio dietro il collo, polso 43-45° |

Guardiano `sciarpa-2777` (due volti, verde + rosso, `__CPM_NO_G2777` · `__CPM_NO_G2778`). `firma-1617` ora giudica il solo pollice, perché le dita passano davanti di proposito. Non girati: gate completo, partita-vera (solo src/16 toccato). Foto `firma-2777-prima-dopo.jpg`.

## Giri 2830-2831 (PO-3057/3058) — i tifosi della parata visti da vicino
Trovato con la sonda dei primi piani (macro-2774): sul marciapiede davanti alla camera i 48 tifosi avevano tutti lo stesso volto, e uno ogni nove
faceva la mossa del selfie senza telefono in mano (un braccio piegato sopra la testa, l'altro aperto, ginocchia piegate): spesso era il piu' vicino.
- 2830: al posto del selfie un applauso (`rohr-clapping-and-agree`). Rosso `__CPM_NO_G2830`.
- 2831: sei volti da figurina a turno (`tifoso2831/0-5`), condivisi; due vicini non hanno mai lo stesso. Sono cotti dalla Home insieme alla squadra
  (giro 2716): senza, il velo della parata li aspettava (volti-parata-2716 rosso, 62 corpi su 66 senza testa; ora 0 su 66). Rosso `__CPM_NO_G2831`.
- Guardiano `tifosi-parata-2830`: verde 0 selfie, 48 volti pronti su 48, 0 coppie uguali; rosso 8 selfie, 0 volti.
- `parata-1029` riparato: era rosso anche su main, guardava una finestra fissa in cui l'inquadratura e' tutta sul tetto; ora aspetta il marciapiede (93% saltati).
- Verdi: volti-parata-2716, parata-705, 969, 1029, 1074, parata-gente-2534, viso-parata-2664, capelli-parata-1029, bimbi-pelle-1880, mappa-unica, test:logic 81/0.
- Rosso uguale su main: parata-1755 (trame +2,1 Mpx contro il limite di 1,5: main 36,28 contro 34,19, qui 34,70 contro 32,62).
- Rosso uguale su main: pelle-240 sulla parata (capelli dell’autista).
Foto: parata-tifosi-2830-prima-dopo.jpg.

## Giro 2832 (PO-3059) — nella premiazione nessuno sta a gambe larghe
Le clip da fermo tengono le caviglie a 48-57 cm: eroe e capitano accanto alla coppa, e tutta la squadra dietro, stavano come portieri. Ora chi e' fermo
(attesa, applauso, coppa alzata) ha le caviglie a 30-33 cm, con la stessa regola delle altre scene (giri 1820-1821), dopo la clip e prima delle mani.
Chi cammina non si tocca; rampa 0,5 s; escluso lo scambio di maglia. Fuori dalla cerimonia il codice non fa niente. Rosso `__CPM_NO_G2832`.
- Guardiano `gambe-premio-2832`: verde massimo 0,333 m su 10 corpi; rosso eroe 0,513 e 0,477.
- Verdi: coppa-in-mano-1711, coppa-capitano-2122, coppa-mani-191, passaggio-coppa-137, premiazione-132, 1186, 1561, sotto-curva-2583, mappa-unica, test:logic 81/0.
- Non giudicato: premiazione-434 (supera i 10 minuti qui). Non girati: gate completo e partita-vera.
Foto: premiazione-gambe-2832-prima-dopo.jpg.

## Giro 2833 / PO-3060 · Presentazione: la fila non sta a gambe larghe
La posa ferma teneva le caviglie a 45 cm; ora 32 cm (`_gambeSu1821`, prima dell'appoggio dei piedi, svanisce col peso del passo). Foto `presentazione-gambe-2833-prima-dopo.jpg`. Guardiano `gambe-serata-2833` (rosso `__CPM_NO_G2833`: 0,454 m).

## Giro 2834 / PO-3061 · Ritiro: il passo tiene il terreno
Corsa di gruppo, slalom e arrivo giravano la clip a ritmo fisso mentre la velocità del corpo cambiava. Ora ritmo = velocità vera / velocità del piede nella clip (`ritmo2834`), e le svolte dello slalom sono curve. Scivolata del piede appoggiato, peggiore: corsa 9 → 5 cm (fino a 16 sul giro lungo), slalom 21 → 11, arrivo 18 → 11 (mediana 15 → 6). Guardiano `passo-ritiro-2834` (rosso `__CPM_NO_G2834`).

## Giro 2835 / PO-3062 · Presentazione: i visi hanno il colore della figurina in ogni festa
Il giro 2559 ha dato alla presentazione tredici feste con luci diverse, ma la compensazione della pelle era una sola. Misurato sul fotogramma del giocatore (`viso-serata-2835`, distanza CIE76 mediana dal ritratto): stadio spento 22 → 6, droni 17 → 2, merenda 8,7 → 4, furgone 8,8 → 6,5, tifo 6,3 → 2,3. Le altre feste stavano già sotto 6,5; `fuochi` 4. A stadio spento e coi droni braccia e gambe hanno un fattore loro. `presentazione-225` (braccio verde), rosso su main 727, torna verde. Foto `presentazione-visi-2835-prima-dopo.jpg`. Rosso `__CPM_NO_G2835`.

## Giro 2836 / PO-3063 · Fisioterapia: chi massaggia ha la schiena quasi dritta
Visto da vicino: il fisioterapista era piegato di 40 gradi in piu' della posa seduta, con la fronte davanti alla mano e al ginocchio del giocatore. Ora il busto si piega di 21 gradi, lo sgabello sta 7 cm piu' vicino e la mano alta segue l'avambraccio. Testa-ginocchio da 31 a 35 cm, polso 50 (com'era), gomito 146, scarto delle mani dalla fascia sotto 1 cm. Guardiano `fisio-schiena-2836` (rosso `__CPM_NO_G2836`); verdi anche fisio-mani-2627, fascia-2441, infermeria-1018, seduto-1710. `infermeria-pelle-2506` e' rosso anche senza questa modifica: il verde e' dentro il limite, il braccio rosso si distingue di 3,7 gradi invece di 4. Foto `fisio-schiena-2836-prima-dopo.jpg`.

## Giri 2837-2838 / PO-3064-3065 · Vivaio: il ragazzo si ferma coi piedi a terra; ombre piccole e morbide
**2837.** Nella scena del ragazzo dell'accademia che ce l'ha fatta, quando lui si fermava i piedi strisciavano (37 cm di strada, 17 netti): la falcata si spegneva a meta' passo e il pugno al cielo cambiava anche le gambe. Ora l'ultimo passo finisce col piede in volo che scende accanto all'altro, il corpo si sposta di qualche centimetro sopra i piedi invece dei piedi sotto il corpo, e il pugno muove solo dal busto in su. Striscio 5-8 cm su tre ragazzi diversi. Rosso `__CPM_NO_G2837`.
**2838.** L'ombra di contatto condivisa (`_ombre1029`, quasi tutte le scene fuori partita) era un disco di un metro scuro fino al bordo, uguale anche sotto un ragazzino di 1,20. Ora si spegne presto (opacita' a sette decimi del raggio da 68 a 22 su 255) e sotto i ragazzini e' il 72%. Rosso `__CPM_NO_G2838`.
Guardiano `vivaio-piedi-2837` per tutti e due; verdi anche ombre-1029 e gala-1029. Foto `vivaio-2837-2838-prima-dopo.jpg`.

## Giro 2839 / PO-3066 · Pullman: il viso dell'autista non e' piu' bianco
La compensazione era tarata col testimone che inquadra la bocca, in ombra dietro il parabrezza: sul fotogramma del giocatore, di profilo, il viso usciva 200,186,167 contro 209,143,113 della figurina (quasi bianco) a tutte e tre le ore. Rimisurato a schermo: notte 173,126,105, giorno 183,136,110, tramonto 182,126,105. Guardiano `viso-autista-2839` (rosso `__CPM_NO_G2839`); verde anche pullman-1362. Foto `autista-viso-2839-prima-dopo.jpg` (la prima e' la vecchia, poi notte, giorno, tramonto).

## Giro 2868 / PO-3095 · Da solo con la casa o l'auto nuova: viso alto, gomiti morbidi
Chi non ha compagna ne' padre in scena stava sull'attenti: viso 25° verso il basso, braccia tese (176-178°), caviglie a 27 cm. Ora guarda le chiavi e a 2,4 s alza il viso (10°), gomiti 152-160° (quota del polso calcolata sulla lunghezza del braccio), caviglie a 19 cm; con la famiglia il viso e' piu' alto (forza 0,72). Guardiano `chiavi-solo-2868` (rosso `__CPM_NO_G2868`); verde braccia-vita-2570. Foto `chiavi-solo-2868-prima-dopo.jpg`.
Fuori ambito, trovato: autista-2450 rosso sulla PARATA (0 punti di scocca letti nel braccio verde): questo giro e il 2839 non toccano la parata.

## Giri 2869-2870 / PO-3096-3097 · Il colloquio in felpa, e i pantaloni interi di chi sta seduto
2869: dal mental coach il protagonista stava in completo da partita coi calzettoni; ora felpa del club e pantaloni lunghi. 2870: da seduti il cavallo dei calzoncini del modello restava un lembo strappato fra le cosce e sotto si vedeva la sedia, in tutte le scene di StaffStage2576 con persone sedute (mental coach, notte prima della finale, mercato, salotto). `_grembo2870` attacca al bacino un ovale di stoffa dello stesso colore e toglie il lembo. Guardiano `grembo-2869` (stesso fotogramma con e senza stoffa: 53-177 punti che erano sedia o maglia ora sono pantaloni; rossi `__CPM_NO_G2869`, `__CPM_NO_G2870`). Verde staff-2576. In due prove durante la messa a punto, prima dei valori finali, la stoffa era uscita nera: con quelli finali mai, in piu' di 15 caricamenti (causa non trovata; il guardiano la prenderebbe). La riunione tecnica non l'ho guardata da vicino (vuole dati suoi). Foto `grembo-2869-2870-prima-dopo.jpg`.

## Giri 2871-2872 / PO-3098-3099 · Il pullman della parata nel colore del club anche sul muso, la polo dello staff
2871: `autista-2450` era rosso sulla parata con zero punti letti: il muso nuovo e' una tela sola e la scocca nuda in quadro e' poca. Griglia di raggi due volte piu' fitta, stesso minimo (200) e stesse soglie. Riaperto l'occhio, il granata era slavato (distanza 9,5, massimo 8): le luci della strada si spargevano sulla vernice opaca. Vernice piu' lucida (0,36 -> 0,26) e luce ritarata: 4,1 il granata, 5,6 il blu. Rosso `__CPM_NO_G2871`.
2872: il secondo colore della polo copriva le spalle a brandelli e il tattico portava la croce rossa del medico. Ora il colore sta sul giro del collo, il profilo si ferma sotto l'ascella e la croce resta sulle sole polo bianche. Guardiano `polo-2872` (giallo nel riquadro delle spalle 0,8 per mille contro 39,7 col rosso; croce 0 contro 65 punti), rosso `__CPM_NO_G2872`. Foto `polo-2872-prima-dopo.jpg`.
Pelle quasi bianca del protagonista sul pullman: solo sul banco senza nome (testa generica); col nome del giocatore, come nel gioco, prende la figurina. Niente da correggere.

## Giro 2873 / PO-3100 · Le mani del mental coach
Nello studio la luce cade sulle mani di chi siede a destra: con la taratura del medico erano quasi arancioni sotto un viso scuro (distanza di colore mani-viso mediana 30,5). Ora hanno una taratura loro (`mentale` in CORPO1879 e C2230): 8,5 al livello 2, 4,6 al livello 1, 9,8 al livello 3. Sala atletica e campo: non toccati. Guardiano `mani-staff-2873`, rosso `__CPM_NO_G2873`. Foto `mani-staff-2873-prima-dopo.jpg`.
La lettura nulla di `grembo-2869` e' spiegata: a banco carico il fotogramma 90 cade quando la scena sta ancora caricando sotto il velo.

## Giro 2874 / PO-3101: i piedi dei tifosi davanti al murale
- Difetto: quando cade il telo i cinque tifosi passano dalla posa da fermi alla clip dell'applauso, che ha le sue gambe: i due piedi strisciavano fino a 16 cm senza un passo.
- Correzione (src/16, `_busto2874`): dalla clip si tolgono bacino e gambe, restano quelle della posa da fermo. L'eroe tiene le mani lungo i fianchi col gomito un po' piegato (era del tutto dritto). Rosso `__CPM_NO_G2874`.
- Misura: verde 6 corpi, 0 strisce; rosso 5 corpi su 6, massimo 16 cm. `npm run murale-piedi-2874`; volta-2628 verde.
- Foto: docs/sviluppo/murale-piedi-2874-prima-dopo.jpg

## Giro 2875 / PO-3102: vivaio, due inquadrature diverse
- Difetto: il ragazzino che corre e lui cresciuto erano ripresi quasi dallo stesso punto (21 cm di differenza): allo stacco l'eroe, prima tagliato a meta' sul bordo, compariva di colpo dall'altra parte.
- Correzione (src/16, scena vivaio): la prima ripresa e' bassa, ad altezza di bambino, dal lato opposto all'eroe, e accompagna la corsa. Il ragazzo arriva gia' girato: da fermo i piedi non ruotano piu'. Rosso `__CPM_NO_G2875`.
- Misura: verde ai tre livelli, camera 3,28 m, eroe fuori quadro prima dello stacco, piedi 0 cm; rosso 0,21 m ed eroe nel quadro. `npm run vivaio-stacco-2875`; vivaio-piedi-2837 verde.
- L'accademia e' stata guardata: li' lo stacco e' coperto dai ragazzi che passano davanti alla camera, non si tocca.
- Foto: docs/sviluppo/vivaio-stacco-2875-prima-dopo.jpg

## Giro 2876 / PO-3103: le sedie della riunione tecnica
- Difetto: lo schienale era fatto di cinque assicelle dritte affiancate; da dietro, l'inquadratura di tutta la riunione, il bordo faceva gradini di quasi 2 cm.
- Correzione (src/16): guscio curvo in un pezzo con gli angoli tondi, fascia del club sulla stessa curva, seduta con gli angoli tondi. Rosso `__CPM_NO_G2876`.
- Misura: gradino massimo 0,1 mm (rosso 18,5). `npm run sedie-2876`.
- Infermeria: cinque visi guardati, pelle a posto. Il controllo infermeria-pelle-2506 era rosso perche' confrontava due mediane di visi diversi: ora confronta lo stesso viso nei due bracci, soglie invariate.
- Foto: docs/sviluppo/sedie-2876-prima-dopo.jpg

## Giro 2877 / PO-3104: seduti di notte coi piedi per terra
- Difetto: nella notte prima della partita i due seduti sul letto tenevano le suole sospese (2-5 cm); nella notte del mercato le scarpe entravano 2-3 cm nel tappeto. Nessuna ombra sotto le scarpe.
- Correzione (src/16, `_piediGiu2877`): il bacino resta sul materasso, si gira la coscia attorno all'anca di quanto manca alla suola; le mani tornano ad appoggiarsi. `_ombrePiedi2877`: ombra di contatto sotto ogni scarpa. Rosso `__CPM_NO_G2877`.
- Misura: suole a 0,3-0,4 cm dal pavimento e a 0-0,1 cm dal tappeto; rosso fino a 5,1 cm. `npm run piedi-notte-2877`; notte-2804 e mercato-2805 verdi.
- Foto: docs/sviluppo/piedi-notte-2877-prima-dopo.jpg

## Giro 2900 / PO-3127: l'ombra di ogni scarpa, in tutte le scene fuori partita
- Censimento delle suole in 22 scene: scarti di 0-3 cm, ma chi e' seduto o a gambe larghe non aveva ombra sotto le scarpe (la macchia sta sotto il bacino) e sembrava sospeso.
- Correzione (src/16, `_orme2900`, chiamata da `_antiZ1241`, il punto che precede ogni disegno): due macchie strette per persona seguono caviglia e punta e spariscono quando il piede si alza. Una InstancedMesh per scena. Le ombre fisse del giro 2877 sono sostituite da queste. Rosso `__CPM_NO_G2900`. Escluso il filmato d'avvio.
- Misura: 18 scene con piedi a terra nel quadro, nessuna scarpa senza ombra e nessuna ombra coperta dal pavimento; rosso 20 su 20 senza. Costo 0,04-0,12 ms per fotogramma sul banco (solo processore), una chiamata di disegno in piu'.
- `npm run orme-2900` (`--censimento` per tutte). Foto: docs/sviluppo/orme-2900-prima-dopo.jpg

## Giri 2901-2902 / PO-3128-3129: chi sta seduto col mental coach
- 2901: una scarpa del mental coach entrava 2,7 cm nel pavimento; ora passa da `_piediGiu2877` (suole entro 0,5 cm nei tre livelli). Rosso `__CPM_NO_G2901`.
- 2902: macchia nera a puntini e toppa chiara sulla coscia di chi e' seduto (mental coach, notte prima della partita, mercato). Causa misurata colorando i materiali: la forma liscia dell'inguine (giro 2050) e' pensata per chi sta in piedi; con la coscia girata di 90 gradi puntava dalla parte opposta della stoffa. Ora, solo per chi e' seduto, vale dove concorda con la stoffa (src/12 `_bacino2050`, terzo parametro; acceso da `_grembo2870`). In partita lo shader non cambia. Rosso `__CPM_NO_G2902`: 26,6% di punti neri contro 0%.
- `npm run seduti-2902`; grembo-2869, mani-staff-2873, notte-2804, mercato-2805 verdi. Foto: docs/sviluppo/seduti-2902-prima-dopo.jpg
- Uniti alla 7.999.734 (26/12): conflitto con le scarpe e le tute nuove (giri 2858, 2859, 2895) risolto tenendo entrambe le parti di `_bacino2050`; orme-2900, seduti-2902, piedi-notte-2877, grembo-2869, pantaloni-tuta-2858, pieghe-pantaloni-2859 e scarpe-vere-2895 verdi sull'unione.

## Giro 2903 · PO-3130: l'aereo da vicino
Difetti visti ingrandendo la camera del gioco: porte disegnate due volte e arrampicate sul tetto; finestrini gialli su bianco bruciato (contrasto 101 su 255); ali a tavola spesse 32 cm che scendevano verso la punta, con le alette staccate di 102 cm; nuvola a striscia rosa continua; addetti immobili.
Ora: tela della fusoliera a larghezza doppia, porte con la soglia al livello del pavimento e scaletta che ci arriva (scarto 4 cm), ali e piani di coda a profilo alare, aletta raccordata (0 cm), raccordo ala-pancia, piloni, contrasto dei finestrini 220, nuvole separate, respiro degli addetti in attesa.
Guardiano `npm run aereo-vicino-2903` (verde e rosso `__CPM_NO_G2903`); verdi anche aereo-1348, aereo-1181, viaggi-1759. `aereo-252` (colpo di testa in partita, non questa scena) rosso: il suo braccio rosso non cade; non rifatto sulla base. Foto `aereo-vicino-2903.jpg`.

## Giro 2904 · PO-3131: lo studio del sorteggio da vicino
Difetti visti alla camera del gioco: pulviscolo in file di puntini diritte (100% dei grani su un reticolo, colpa del sorteggio lineare); emblemi della parete scritti a rovescio; macchia azzurra bruciata sul pavimento (2,55% del quarto basso); parete quasi nera e nero sopra il tabellone; coni di luce dal bordo netto davanti alle scritte; linee degli abbinamenti fuori dalla cornice; seconda fila di poltrone sospesa a 35 cm; targhetta «TU» a contatto col nome.
Ora: grani sparsi (0%), emblemi diritti e tondi su una parete accesa e alta, fari dietro il tabellone con luce che sfuma, macchia 0%, tabellone specchiato nel pavimento con le caselle che girano, linee dentro, gradone, colore del club su ogni casella. Vale anche per la forma a coppia (Coppa Nazionale).
Guardiano `npm run sorteggio-vicino-2904` (verde e rosso `__CPM_NO_G2904`); verde anche sorteggio-1021. Foto `sorteggio-vicino-2904.jpg` (prima, dopo, prima, dopo).

## Giro 2905 · PO-3132: cio' che e' sparso non sta in fila
Causa: il generatore R(n) delle scene e' lineare, quindi due coordinate prese con R(i+a) e R(i+b) mettono tutti i punti su una diagonale. Colpiva gli alberi del ritiro (84% dei passi ripetuti), le nuvole e la grana dell'asfalto di pullman e aeroporto. Ora chi sparge oggetti usa `_spargi2905`; le scelte singole restano su R, quindi persone e tempi delle scene non cambiano.
In piu' il ritiro ha un bosco sul fondo e ai lati (110 alberi istanziati, stesse chiamate di disegno): dietro la rete c'erano 4 alberi nel quadro, ora 21.
Guardiano `npm run sparsi-2905` (rosso `__CPM_NO_G2905`). Verdi: ritiro-1774, 1182, 1911, 2417, aereo-1348, aereo-1181, aereo-vicino-2903. Rossi gia' sulla base 577e5619: pullman-1020 (altezza del pullman nel quadro 0,146), ritiro-1905 (corpi tagliati nella partitella). Foto `bosco-ritiro-2905.jpg` (prima, dopo, prima, dopo).

## Giro 2906 · PO-3133: il ritiro si vede
Nel gioco vero la finestra 3D del racconto del ritiro occupava il 30% dello schermo, con due fasce vuote sopra e sotto. Ora prende lo spazio libero, fino al 56% (384x758) e senza mai spingere fuori i tasti (anche a 360x640). L'ottica si apre in verticale quanto basta a tenere il gruppo: i corpi sono in media 1,24 volte quelli di prima. La pagina della foto di squadra non cambia.
Guardiano `npm run ritiro-grande-2906` (rosso `__CPM_NO_G2906`). Verdi: griglia-mobile, design-system, ritiro-971, ritiro-1514, ritiro-quadro-2227 (il suo braccio rosso ora spegne anche questo giro). Rossi anche sulla base: ritiro-489 (rosso973), ritiro-1905 (un corpo che attraversa il bordo negli scatti; prima arrivo e partitella). ritiro-518 oltre 9 minuti: solo GitHub. Foto `ritiro-grande-2906.jpg` (prima, dopo, prima, dopo).

## Giri 2907-2908 · PO-3134-3135: ritiro e autografi si aprono prima
Antonio, 26/12: «mi raccomando all'uniformità, fruibilità di tutte le schermate ed i tempi di caricamento!». Misure sul banco (scheda grafica simulata, processore rallentato x2), non sul telefono: sonda `tests/visual/tempi-aperture-2907.mjs`.
- 2907 ritiro (src/18): la lista dei volti preparati in anticipo (giro 2228) non aveva i sei tifosi a bordo campo, che si cuocevano sotto il velo fino al suo limite di 10 s; e partiva solo col percorso d'apertura. Ora ci sono anche loro e la fila comincia dalla Home, sul disco. Seconda apertura 14,2 → 9,9 s; la prima resta 8-9 s. Rosso `__CPM_NO_G2907`.
- 2908 autografi (src/12): la forma della manica e la maschera di mani e scarpe nella trama dipendono dal corpo, non dal colore, e si rifacevano per ogni tifoso. Ora si calcolano una volta: 7 maniche e 15 maschere riusate a ogni apertura. Guadagno piccolo (seconda apertura 11,6 → 11,3 s, quasi rumore): il grosso che resta e' il tessuto delle giacche (`_giaccaTex573`, giro 2921 di un altro ramo) e la compilazione dei programmi. Rosso `__CPM_NO_G2908`.
- Bosco (2905) e finestra grande (2906) non rallentano: ritiro 7,7 e 8,1 s con loro, 8,7 e 8,8 s senza.
Guardiano `npm run apri-2907`: vestiti identici punto per punto fra i due bracci (54 su 54), i 18 volti pronti dalla Home, velo che si alza senza arrivare al limite. Verdi anche volti-ritiro-2228, casa-2356, volti-autografi-2715, mappa-unica, test:logic 81/0.
Insieme agli abiti riusati (giro 2921, ramo 065a35f2, unione di prova): autografi 11,5 s alla prima apertura e 6,7-7,8 s alla seconda; ritiro 8,1 e 9,6 s. Vestiti identici anche li'.

## Giro 2909 · PO-3136: la croce rossa solo su chi cura
polo-2872 era rosso gia' sul ramo prima dei giri 2907-2908: il disegno nuovo del giro 2891 aveva rimesso la croce rossa sulla polo di tattico e allenatori. Ora la porta solo la polo bianca. Il guardiano non conta piu' il giallo al collo: dal 2891 e' un colletto vero. Verde e rosso come atteso.

## Giro 2975 · PO-3202 · La prima parata si apre senza conti ripetuti (26/12)
- **Causa misurata** (banco, CPU x2, scheda grafica simulata, prima apertura 20-29 s): (1) la testa dell'autista non era nella lista preparata dalla Home, il velo la aspettava (~8 s di cottura) fino al suo limite; (2) `_giaccaTex573` ricalcolava altezza, angolo e distanza di ogni punto per ognuno dei 20-30 strati e `max` creava due elenchi a ogni chiamata.
- **Fatto**: `chiAutista2450` (src/16) usata sia dalla scena sia da `scaldaParata2716`; in src/12 i conti per punto si fanno una volta. Rosso `__CPM_NO_G2975`.
- **Misura**: giacca dell'autista 1551→1210 ms e 1562→1213 ms (minimo di 9 turni, x0,78); rosso x1,03 e x0,99. Impronte delle tele uguali su 7 stili. Volti pronti alla parata 24 su 24, limite del velo mai raggiunto. Il tempo intero dell'apertura sul banco balla di 5-7 s fra una corsa e l'altra: non si dichiara un guadagno sul totale.
- **Provato e tolto**: velo tenuto giu' anche fra giocatori e folla (21,9/22,5/24,2 s contro 26,0/19,3/19,0): nessun vantaggio.
- **Resta** (telefono vero): compilazione ~4 s sul banco e vestizione di eroe, compagni e tifosi ~5 s; il resto e' la scheda grafica simulata.
- **Guardiano** `npm run abiti-2975` (+ `:rosso`). Verdi: volti-parata-2716, autista-2450, abiti-2921, polo-2872, maniche-2014, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 2976 · PO-3203 · Vestire i corpi senza lavoro inutile (26/12)
- **Causa misurata** (profilo della sola vestizione, src/12): le trame di pantaloni e maniche leggevano da `window` due interruttori per ognuno dei 262 mila punti; la mappa del busto creava cinque elenchi per ogni punto vuoto; la lisciatura della mappa (27% della vestizione dell'autista) calcolava cinque canali quando gli abiti dei ruoli ne leggono uno, l'altezza, e scorreva le colonne saltando per tutta la mappa.
- **Fatto**: interruttori letti una volta, niente elenchi, solo l'altezza dove basta, colonne scorse riga per riga. Stesse somme nello stesso ordine. Rosso `__CPM_NO_G2976`.
- **Misura** (senza rallentamento, minimo di 9 turni): autista + felpa + maglia a strisce 1472→1056 e 1514→1073 ms (x0,72 e x0,71); rosso x1,04. Il solo abito dell'autista, con 2975 e 2976 insieme, da 1551 a circa 816 ms, in corse diverse. Impronte uguali su 39 trame di 10 vestiti. Vale per ogni scena coi corpi vestiti, partita compresa.
- **Guardiano**: `npm run abiti-2975` (B2). Verdi: abiti-2921, volti-parata-2716, polo-2872, maniche-2014, mappa-unica, test:logic. Non girati: gate completo, partita-vera.

### 2975-2976 riportati sulla 7.999.744 (26/12)
Il conflitto in src/12 veniva dal giro 2921, tolto dalla 743: i due giri ora non ne dipendono piu' (niente cache degli abiti ne' della forma). Rimisurato: autista 1172→833 ms (x0,71) col solo 2975 spento, autista + felpa + maglia 1529→1100 (x0,72), rosso x1,00 e x0,98, impronte uguali su 39 trame. Verdi: abiti-2975, volti-parata-2716 (rosso una volta con cinque browser insieme, verde da solo), autista-2450, maniche-2014, mappa-unica, test:logic 81/0.

## Giro 2977 · PO-3204 (26/12) — le braccia storte avevano una causa sola: l'omero corto

Richiesta di Antonio (26/12): «Mi raccomando alle braccia sembrano sempre un po' storte in tutte le scene».

**Causa misurata.** Su un corpo di 1,80 m la distanza spalla-gomito era 20,4 cm e quella gomito-polso 24,6 (rapporto 0,83; in una persona la parte alta e' la piu' lunga). Il gomito cadeva quasi sull'orlo della manica corta e ogni posa sembrava piegata nel punto sbagliato.

**Correzione, in un punto solo.** `_omero2977` (src/11, al caricamento del modello, una volta): omero 26,5 cm (rapporto 1,08), ossa, tracce delle clip e carne del braccio insieme; l'orlo della manica corta resta dov'era. Vale per ogni corpo adulto, in partita e fuori. Rosso `__CPM_NO_G2977`.

**Seguiti.** src/12: anelli delle maniche lunghe, riga e polsino della tuta rifatti attorno al gomito nuovo. src/16: gomiti dei seduti, braccio del presidente, abbraccio di coppia (polso 65 -> 45 gradi), saluto al matrimonio (gomito 50 -> 60), mano sinistra alla firma, mani del mister sulla scrivania 10 cm piu' avanti.

**Occhio.** 44 scene guardate con la correzione. Giudizio di chi non sapeva quale fosse la nuova, su 10 coppie: 5 nuova (tre nette), 3 vecchia (ufficio, spiaggia, festa, tutte di poco), 2 pari; ha trovato il gomito a punta del mister in ufficio, poi corretto.

**Guardiani.** Nuovo `omero-2977` (verde + rosso). Verdi: braccia-1875, polso-1878, applauso-1618, sciarpa-2777, seduto-1710, mani-firma-1882, firma-1617, mani-cosce-1884, braccia-vita-2570, oggetti-2774, gomito-1592, coppa-in-mano-1711, maniche-2014, maniche-1799, polo-2872, pieghe-maniche-2860, strisce-corpo, grembo-2869, ufficio-862, viso-ufficio-2507, mappa-unica, test:logic 81/0. In quattro bracci rossi e' stata aggiunta `__CPM_NO_G2977` (l'omero giusto da solo toglie parte del difetto di prima); braccia-1875 rosso oltre 75 invece che oltre 90, la stessa soglia del verde.
`spalle-146`: la banda omero/statura era 0,10-0,13, cioe' il braccio corto; ora 0,135-0,165. Resta un campione dell'eroe in highlight a 2,256 (minimo 2,30), da riguardare.
Rossi non legati a questo giro: `tuta-2091` (rosso uguale con `__CPM_NO_G2977`), `orlo-1586` (non riproduce il rosso neppure con l'omero vecchio).
Non girati: gate completo, partita-vera, catena.
Dopo l'unione con main: omero-2977, abiti-2975, firma-1617, volti-parata-2716 (da solo) verdi. `gesto-1224`: il braccio rosso 1224 spegne anche il 2977 e torna a cadere (0,062 m); il rosso della FESTA nello stesso script balla fra 74,5 e 79,6 gradi contro la soglia di 75: strumento instabile, da riparare.

## Giro 2978 · PO-3205 (26/12) — la manica corta poggia sul braccio

La foto di Antonio e' il selfie della festa nello spogliatoio («Foto nel diario»). Con l'omero giusto (2977) il braccio col telefono e' naturale; restava la manica, un tubo vuoto: sopra il braccio la stoffa stava 2,2 cm alta, sotto e davanti circa 1. In `_omero2977` (src/11) la parte di sopra dell'orlo scende fino a 0,6-1,0 cm. Rosso `__CPM_NO_G2978`, guardiano `manica-2978`.
Verdi: manica-2978, omero-2977, selfie-2218, maniche-2014, polo-2872, strisce-corpo, mappa-unica. Non girati: gate completo, partita-vera.

## Giri 2979-2980 · PO-3206/3207 (26/12) — il capitano dopo la coppa, i polsi di chi esulta

- **2979** (src/12): nella premiazione il capitano, data la coppa, restava per circa mezzo secondo a braccia alzate nel vuoto (l'applauso partiva subito): mani a 1,46. Ora scendono lungo i fianchi (1,04) e applaude quando l'eroe alza la coppa. Rosso `__CPM_NO_G2979`, guardiano `capitano-2979`.
- **2980** (src/11 e src/16): nelle clip di festa la mano alzata era piegata sul polso di 33-67 gradi per tutta la durata; ora 15-28. Una correzione al caricamento, vale per spogliatoio, curva, parata e tifosi. Nel selfie chi sta davanti applaude a mani basse: nessuna mano copre un viso. Rosso `__CPM_NO_G2980`, guardiano `polsi-festa-2980`.
- `coppa-mani-191`: il suo braccio rosso (443) non cadeva piu' per le proporzioni nuove del 2977 (0,19 contro 0,20): aggiunta la bandiera 2977 a quel rosso, il verde non cambia.
- Riviste a occhio: lite, notte in hotel, mercato, premiazione.
- Verdi: capitano-2979, polsi-festa-2980, coppa-capitano-2122, braccia-premio-1713, passaggio-coppa-137, coppa-mani-191, selfie-2218, festa-vicino-2448, cerchio-2350, applauso-1582, cielo-1583, pugno-2021. Non girati: gate completo, partita-vera.


### Dopo 2980: spalle-146 (solo controllo)
Rosso rifatto da solo: 1 campione su 61 (eroe all'ingresso in campo) con omero/statura 0,1652 contro il tetto 0,165 messo al giro 2977.
L'osso e' 0,147 della statura; la statura misurata si accorcia durante la corsa. Tetto portato a 0,17 (persona vera circa 0,18).
Rifatto: verde, i rossi `__CPM_NO_G146` e `__CPM_NO_G146B` cadono. Il gioco non cambia.

## Giro 2981 · PO-3208 (26/12) — braccia e mani dell'eroe quando esulta

Antonio, guardando il video della campagna: «Occhio a braccia e mani, sembra offeso l'eroe». Le scene sono «GOOOL!» e «Lo stadio esplode». Causa nel gioco, non nel montaggio: l'urlo (`pugni577`) aveva mani aperte e gomiti larghi, dopo il gol partiva `fiato577` (mani sui fianchi, testa bassa), nell'abbraccio il braccio vicino al compagno restava appeso sul fianco e l'altro era dritto a mano aperta.

- src/12: `K2981` (urlo a pugni raccolti, respiro dopo il gol a testa alta, applauso davanti al petto), dita chiuse (`_chiudi2981`, `_dita2981`), pugno alto a gomito piegato (`_pugno2677`), pugno al petto (`_petto2981`), mano attorno alla vita che si ferma a meta' schiena. La posa delle mani sui fianchi resta solo per chi ha sbagliato (`sconforto577`). Rosso `__CPM_NO_G2981`.
- Guardiano nuovo `pugni-2981` (verde + `:rosso`).
- Guardiani adattati: `abbraccio-1279` (nell'urlo il marcatore non alza piu' le braccia: si giudica il totale), `abbraccio-2676` (la mano dell'eroe non e' piu' dietro il compagno: la giudica pugni-2981), `fiato-2121` (accetta `sconforto577` dopo un errore); ai bracci rossi di `applauso-1582`, `capitano-2979`, `vita-2677`, `abbraccio-1279` si aggiunge la bandiera 2981.
- Verdi: pugni-2981, coro-2679, festa-2678, braccia-tese-3008, fiato-2121, omero-2977, polsi-festa-2980, spalle-146, capitano-2979, applauso-1582, cielo-1583, esultanze-577, esultanze-637, rigore-reazione-1628, protesta-2124, aereo-2381, coppa-capitano-2122, coppa-in-mano-1711, spalle-2680, scambio-1025, mappa-unica, test:logic 81/0. I dieci da applauso-1582 a scambio-1025 sono stati girati prima dell'ultimo ritocco (altezza del pugno, mano alla vita).
- Rossi che ci sono anche senza questo giro: `abbraccio-2676` (mano del compagno -0,08), `vita-2677` (sguardo dei compagni 39 con la bandiera spenta, soglia 35; piedi), `fiato-2683` (nessuna clip da giudicare).
- Instabili: `abbraccio-1279` badge_tap (dipende da quali compagni arrivano: verde 4 volte su 6 qui, 5 su 8 sulla versione online, dove arriva a 0,45), `abbraccio-raccordo-2688` (il braccio rosso 2689 non e' caduto; il verde e' 0 e 0).
- Non girati: gate completo, partita-vera.

## Giri 2982-2983 · PO-3209, PO-3210 (Antonio 26/12 «Spingi di più … cura le scene 3d»)
- Tutte le esultanze del catalogo riguardate da vicino, di notte, con la pesca imposta. A posto: braccia al cielo, corsa verso i compagni, corsa lunga, corsa sotto la curva, aeroplano, stemma, applauso, contenuta, pugni.
- **2982, mani alle orecchie**: le mani stavano larghe e davanti al viso (punta delle dita fino a 49 cm dal centro della testa). Ora sono dietro le orecchie, dita in su, 18 cm al massimo. `_orecchie2982`, rosso `__CPM_NO_G2982`.
- **2983, scivolata sulle ginocchia**: il riferimento a terra si prendeva al primo fotogramma del gesto, dentro la corsa coi piedi staccati (0,194): ginocchia a 13-15 cm dal prato. Ora la pelle tocca (da -0,3 a +2 cm). Rosso `__CPM_NO_G2983`.
- Guardiano `esultanza-vicino-2982` (e `:rosso`). Verdi: ginocchia-1406, esultanze-577, aereo-2381, spalle-2680, applauso-1582, cielo-1583, pugni-2981, mappa-unica, test:logic 81/0. Rosso anche senza questi giri: il braccio rosso di scivolata-2684 (3,43 s). Non girati: gate completo, partita-vera.

## Giri 3108-3111 (PO-3335-3338) · spogliatoio e festa visti da vicino
Antonio 26/12 23:54 «cura le scene 3d». Filmate a passi di mezzo secondo tutte le versioni dello spogliatoio (mister, cerchio, capitano), della festa (secchio, cerchio, selfie) e la premiazione (a posto).
- **3108** passo di chi cammina: 83 cm fra le caviglie alla velocità di una stanza, sembravano affondi. `_passoCorto3108` (src/16): gambe al 70% verso la posa in piedi, bacino +2,8 cm perché le suole restino a terra; ora 66 cm, piede d'appoggio 0,13 m/s. Rosso `__CPM_NO_G3108`.
- **3109** chi posa il secchio, e chi ondeggiava le braccia, nella foto applaude: prima un braccio di traverso o la mano davanti al viso. Rosso `__CPM_NO_G3109`.
- **3110-3111** sguardi: il festeggiato guarda davanti a sé finché l'acqua non lo tocca (36 → 2 gradi); nel selfie e nella foto i compagni guardano l'obiettivo (peggiore 77 → 31 gradi). Rosso `__CPM_NO_G3110`.
- Guardiano `spogliatoio-vicino-3108` (+ `:rosso`), riga src/16.
- Bracci rossi aggiornati (il verde non cambia): `fluidita-2224` spogliatoio (+3108), `gavettone-887` acqua (+3110).
- Rossi già sulla base (rifatti sulla versione senza questi giri): `festa-1616` (tre motivi, il braccio che sfiora il secchio balla fra 1 e 6 cm da un giro all'altro). `gavettone-895`: verde passa, il suo secondo rosso (`rosso1500`) è cieco; non rifatto sulla base. Non girati: gate completo, partita-vera.

## Giri 3112 e 3123 (PO-3339 e PO-3350) · zona mista e colloquio col mental coach
Riguardate da vicino e a posto: presentazione, ufficio del mister, firma, sala stampa.
- **3112** zona mista: col braccio lungo il giusto (giro 2977) la mano del giornalista era rimasta al posto di prima, gomito 111 gradi e polso piegato di 37-41. Ora il braccio si tende: gomito ~133, polso ~22. Rosso `__CPM_NO_G3112`. `zona-mista-2048` (era rosso dal 2977): la fascia dell'omero segue la misura nuova (0,13-0,165 della statura), quella del polso non cambia; `orlo-2049` di nuovo verde.
- **3123** mental coach: ginocchia in fuori 14 → 5 gradi, piede 25 → 7 (`_strette3123`, prima di posare le mani; vale per chiunque si sieda nelle scene di `StaffStage2576`, notte, riunione e mercato compresi); via il lembo strappato dei pantaloni sul fianco (`_seduta2804`) e il piede della sedia che bucava il sedile. Rosso `__CPM_NO_G3123`, guardiano `gambe-sedute-3123`.
- Guardiani aggiornati: `seduti-2902` (il suo rosso con le gambe di prima, il riquadro guardava quella coscia), `grembo-2869` (giudica la stoffa a gambe aperte, il caso in cui si vede: a gambe raccolte restano pochi punti di bordo).

## Giri 3124-3126 (27/12): parata, scuola calcio, vita privata viste da vicino

- **3124 / PO-3351, parata.** Le ombre sotto le scarpe (giro 2900) ricordavano la quota del pavimento nel mondo, ma il ponte del pullman oscilla: sparivano sotto il ponte o coprivano le scarpe. Ora la quota è ricordata rispetto all'oggetto. Misura: da −10,2..14,1 cm a 1,4-1,5 cm. Rosso `__CPM_NO_G3124`, guardiano `ombre-pullman-3124`.
- **3125 / PO-3352, scuola calcio.** La bambina col pugno in alto aveva le ginocchia piegate di 29 gradi e di profilo sembrava seduta: gambe e bacino ora vengono dalla clip in piedi, 14 gradi al massimo. Rosso `__CPM_NO_G3125`, guardiano `gambe-bimbi-3125`.
- **3126 / PO-3353, figlio dell'eroe e bambini in reparto.** I pantaloni lunghi erano calzoncini sopra una calzamaglia: gradino al ginocchio, due fessure con la pelle, denti di stoffa sulle scarpe. Ora la gamba prende la larghezza dei calzoncini sopra l'orlo, che le rientra sotto (orlo fuori dalla gamba: da 2,6 a 0,3 cm), con una stoffa e una luce sole. Rosso `__CPM_NO_G3126`, guardiano `calzoni-figlio-3126`. `dettagli-2053` e `revisione-1775` cercavano la gamba per nome del materiale: ora anche per etichetta `gamba3126`.
- Verdi: i tre guardiani nuovi, orme-2900, figlio-2575, dettagli-2053, bimbo-1108, bimbo-1109, bimbi-pelle-1880, scuola-1770, ospedale-1170, ospedale-1772, arrivo-2447, parata-bus-2625, mappa-unica, test:logic 81/0; revisione-1775 (verde 15/15, rosso 0/15).
- Rosso già sulla base: scuola-1172 (solo la voce dei fotogrammi: 25 contro 31,3 sulla versione di prima, 24,3 contro 28,7 qui).
- Non girati: gate completo, partita-vera.

## Giro 3127 · PO-3354 — la consegna della fascia e gli applausi (richiesta di Antonio 26/12 23:54 «cura le scene 3d»)
- Difetti (src/16): dopo lo stacco il vecchio capitano finiva dove passa la telecamera, che per circa due secondi mostrava l'interno della sua maglia; la «C» della fascia era capovolta; l'eroe in piedi teneva le mani davanti ai calzoncini; chi applaudiva non batteva mai le mani (clip `sit-clap`: un pugno in aria e l'altra mano sulla pancia, mani mai a meno di 29 cm; `rohr-standing-clapping`: mani ferme a 13-15 cm).
- Ora: capitano dal lato senza fascia; «C» dritta; braccia lungo i fianchi (`_lungo3127`); applauso guidato da `_applauso1712` (`BATTE3127`/`MANI3127`), anche nello spogliatoio prima della partita. Rosso `__CPM_NO_G3127`.
- Guardiano `fascia-vicino-3127` (verde e rosso): telecamera dal corpo piu' vicino 99 cm (8 col rosso), mani dell'eroe a 29 cm dal centro (9), battono le mani 6 persone capitano compreso (0).
- Verdi: fascia-434, spogliatoio-vicino-3108, seduti-2902, orme-2900, gesti-884, sguardo-891, cerchio-2350, mappa-unica, test:logic 81/0. Girati insieme ad altri, fascia-434, gesti-884, sguardo-891 e cerchio-2350 erano rossi: da soli sono verdi.
- Rossi anche senza questo giro: `spogliatoio-1026` (cade solo il braccio rosso: 6,3 cm sulla base, 7,6 qui, soglia 8; il verde passa a 0 cm) e `ritmo-2051` (pullman e autografi, durate). Non girati: gate completo, partita-vera.

## Giro 3150 · PO-3377 — chi applaude batte le mani, in tutte le scene (Antonio 26/12 23:54 «cura le scene 3d»)
- **Difetto.** Nelle scene estive i compagni e il preparatore «applaudivano» coi palmi aperti sulla pancia (altezza 0,21-0,25 della statura sopra il bacino, un contatto o due in 2 s). Stessa clip, stesso difetto in accademia (eroe e bambini), murale, campetto, contestazione, autografi, ritorno in campo.
- **Correzione.** Una sola, in `_spalle146` (src/12): chi ci passa `petto` e' chi applaude con quelle clip, e riceve il gesto vero `_applauso1712`, ognuno col suo tempo; entra ed esce in 0,35 s, quindi chi smette non scatta. I bambini lo prendono dal corpo nascosto che li guida, con le mani piu' larghe di 3,6 cm per lato (senza si attraversavano). Fuori: la serata di presentazione (`no3150`), che ha gia' il suo applauso. Rosso `__CPM_NO_G3150`.
- **Misura** (palmi, ultimi 2 s, in % della statura): da 8-32 a mani basse a 5-44 davanti al petto, 4-5 battute.
- Guardiano `applausi-3150` (spiaggia, preparazione, accademia, murale; verde e rosso), riga src/12.
- Riguardate a occhio: spiaggia, accademia, murale, campetto, contestazione, festa, autografi, presentazione.
- Verdi: applausi-3150, fascia-vicino-3127, murale-piedi-2874, gente-2580, campetto-2816, contesta-2808, estate-2950 (alla seconda: la prima e' caduta su «Salta» nella scena del padre, come una corsa sulla versione di prima), estate-2951, autografi-883 (3 corse su 5: una a banco carico senza corpi, una sulla mediana della pelle), polsi-festa-2980, spalle-146, mappa-unica, test:logic 81/0.
- Rossi: `applauso-1618` (stessi numeri 2,1/11,5 cm sulla versione di prima) e `autografi-1613` (mani sulla faccia, stesso esito sulla versione di prima). `festa-882`: solo la pozza d'acqua (0,25-0,42 contro 0,30), che dipende dai fotogrammi del banco; non rifatto sulla versione di prima.
- Non giudicato: ritiro-701 (oltre 9 minuti col banco carico). Non girati: gate completo, partita-vera.

## Giro 3151 · PO-3378 — la lite nello spogliatoio: via le mani giunte davanti ai calzoncini
- **Difetto.** I due che litigano petto a petto (e chi li separa) partivano dalla posa di `idle`, con le mani una sull'altra davanti ai calzoncini: 37-39 cm fra le nocche.
- **Correzione** (src/16, `AMB2576.lite`): la posa ferma di tutti e cinque passa da `_lungo3127` (braccia lungo i fianchi). Ora 62-88 cm. Rosso `__CPM_NO_G3151`, guardiano `lite-mani-3151` (verde e rosso), riga src/16.
- Riguardate da vicino e lasciate cosi': ritorno in campo, addio.
- Verdi: lite-mani-3151, lite-2809, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 3152 · PO-3379 — chi aspetta in piedi ha le braccia lungo i fianchi (contestazione, murale)
- **Come l'ho trovato.** Dopo la lite ho contato in 37 scene chi sta in piedi con le mani giunte in basso (nocche a meno di 42 cm, sotto la cintura, oltre il 25% del tempo): contestazione 7 su 7 (eroe compreso), murale 5 su 6. Nell'infermeria il medico ascolta con le mani davanti al camice: lasciato, e' un gesto naturale. La parata non e' stata misurata (tempo scaduto sul banco), sorteggio, aereo, gala' e riunione non hanno corpi interi in piedi leggibili dalla sonda.
- **Correzione** (src/16): `_giu3152` (= `_lungo3127`) sulla posa ferma. Ora 0 su 13. Rosso `__CPM_NO_G3152`, guardiano `mani-attesa-3152` (verde e rosso), riga src/16.
- Verdi: mani-attesa-3152, contesta-2808, murale-piedi-2874, applausi-3150, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 3153 · PO-3380 — nell'abbraccio dopo il gol chi abbraccia scansa le braccia del marcatore
- **Difetto** (rosso di `abbraccio-1279`, segnalato dal thread dei controlli: badge_tap 0,567 su Actions sulla 761). Sul banco, sulla 767: 23-28% dei fotogrammi a braccia alzate (due corse), 38% in una corsa di run_to_crowd.
- **Causa misurata.** Col marcatore a braccia al cielo chi arriva deve cingergli la vita, ma spesso e' oltre la portata del braccio (peso della portata 0-0,3, giro 3008): il braccio resta alla clip, all'altezza dell'omero di lui, e gli passa dentro. Lo stesso fa il braccio libero, che nessuno guida. Il numero balla perche' dipende da quali compagni arrivano e quanto sono alti.
- **Correzione** (src/12, `_scansa3153`): ultimo passo dopo tutte le pose, mano o meta' avambraccio a meno di 17 cm dalle ossa delle braccia del marcatore = il braccio intero gira dalla spalla di quanto manca, quindi senza scatti. Rosso `__CPM_NO_G3153` (aggiunto al braccio rosso di abbraccio-1279). Soglie del guardiano non toccate.
- **Misura**: badge_tap 0% in 4 corse su 4; run_to_crowd 0-8,6% (il resto sono gli ultimi 0,3 s, quando l'abbraccio si scioglie). Braccio rosso 0,77 e 0,78.
- Verdi: abbraccio-1279 e abbraccio-2112 (verde e rosso), coro-2679, braccia-tese-3008, pugni-2981, mappa-unica, test:logic 81/0.
- Rossi uguali sulla 767 senza questo giro: abbraccio-2676 (stesso numero, -0,072), abbraccio-2376 (non separa il rosso), tre-lati-2685 (braccio rosso), quarto-2878 (2 rossi su 3 sulla base, 3 su 3 qui), vita-2677 (2 su 3 sulla base, 2 su 3 qui). Non girati: gate completo, partita-vera.

## Giro 3154 · PO-3381 — il quarto compagno arriva all'abbraccio
- **Difetto** (rosso di `quarto-2878`, presente anche sulla 767: 2 corse su 3): col coro di quattro il quarto compagno entrava nel gruppo ma alla fine della scena stava a 4,2-4,5 u dall'eroe.
- **Causa misurata** (seme 402, tre corse uguali): entra nel gruppo a 4,3-4,6 u mentre corre di lato a 6-8 u/s. Il passo diretto del giro 2878 valeva solo sotto 4,8 u dal suo posto; oltre lo guidava il solo modello a inerzia, che lo portava fino a 5 u. La scena finisce 0,7 s dopo.
- **Correzione** (src/12, ciclo del gruppo 2676): la sua corsa parte dalla velocita' che ha, piega verso il posto e rallenta arrivando (3,1-7 u/s). Sotto 1,6 u resta il passo di prima. Rosso `__CPM_NO_G3154`.
- **Misura**: alla fine 1,15 · 1,33 · 1,26 u (tetto 1,5). Riguardato in foto: entra di corsa dal lato della camera, l'eroe resta visibile.
- Verdi: quarto-2878 (3 su 3 e braccio rosso), abbraccio-1279, abbraccio-2112, vita-2677, coro-2679, compagni-2373, festa-corsa-2749, test:logic. Rosso uguale alla base: abbraccio-2676 (-0,073). Non girati: gate completo, partita-vera.

## Giro 3195 · PO-3422 — `abbraccio-2676` misura l'abbraccio che si vede (solo controllo)
- Il rosso fisso (B, -0,07) non era un difetto del gioco: il braccio verde spegneva il giro 2677 e pretendeva la mano dietro il petto. Nel gioco vero la mano da' la pacca sulla spalla (guardato in foto, gi78 seme 51).
- Ora il verde gira col gioco com'e' e B chiede che la mano di ogni compagno stia sul corpo dell'eroe (mediana <= 0,33 u dall'asse del busto; misurato 0,13-0,29). Soglie di A e C non toccate. Il rosso resta su A e C: senza gruppo B non ha niente da misurare.
- Verde due volte su due e braccio rosso come atteso. Gioco non modificato.

## Giro 3196 · PO-3423 — riunione tecnica: «Correggi le braccia!» (Antonio, 27/12 09:51)
- **Difetto** (dalla sua foto, riprodotto da vicino nei quattro momenti): chi indica lo schermo ha il gomito che cede e la mano piegata all'indietro col palmo in su; chi ascolta tiene le mani chiuse davanti ai pantaloni. Misurato: gomito di chi indica 119 gradi, polso piegato 41, mani giunte in 28 pose su 36.
- **Causa.** Il polso di chi indica stava a un punto fisso di fianco alla spalla, piu' vicino della lunghezza del braccio; la posa ferma `idle` porta le mani davanti all'inguine.
- **Correzione** (src/16, `AMB2576.riunione`): `indica` gira un poco il busto e distende il braccio verso il punto dello schermo di cui si parla, polso dritto, indice teso (`_dita3196`); poi accompagna le parole con la mano aperta. `_riposo3196`: braccia di chi ascolta, e braccio libero di chi parla, lungo i fianchi. Il terzo, che ha il vice fra se' e lo schermo, accompagna senza indicare (mano a 87-93 mm dal vice). Rosso `__CPM_NO_G3196`.
- **Misura**: gomito 171 gradi, polso 0, mani giunte 0 su 72, sui due lati della sala.
- **Controllo**: `mani-attesa-3152` ora guarda anche la riunione (quattro momenti, tre istanti, due lati, verde e rosso; `CPM_SOLO=riunione`). Ha trovato lui l'ultima piega (gomito a 142: la lunghezza del braccio cambia alzandolo, per le scale diverse sui tre assi).
- `riunione-2789`: il braccio rosso KR spegne anche il 3196; il disegnatore parcheggiato dal giro 3033 non conta come rimasto acceso.
- Verdi: mani-attesa-3152, riunione-2789 (K rifatto dopo la correzione del controllo), sedie-2876, spalle-146, mappa-unica, test:logic 81/0. Rosso non di questo giro: `felpa-seduti-3130`, solo il braccio rosso (il difetto vecchio non si riproduce piu', uguale anche spegnendo il 3196). Non girati: gate completo, partita-vera.

## Giro 3197 · PO-3424 — «Proprio il numero 10 ha le braccia montate male» (Antonio, 27/12 21:45)
- **Difetto** (dalla sua immagine, riprodotto nella partita vera): chi esulta a braccia alzate ha i palmi in fuori, i pollici lontani dalla testa e la piega del gomito all'infuori.
- **Causa.** Le esultanze scritte a mano alzavano l'omero di lato fino a 158 gradi senza ruotarlo su se stesso: un braccio vero, alzandosi, gira nella spalla di circa 90 gradi. In altre pose il gomito piegava di lato di 53-71 gradi (stemma, protesta) o al contrario (mani in testa).
- **Metro** (`tests/visual/lib/braccio-vero.mjs`): ogni braccio misurato sulle ossa rispetto al corpo; limiti con la fonte nel file (CDC, Joint Range of Motion, uomini 20-44: https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index.html ; valori AAOS: https://www.physio-pedia.com/Range_of_Motion_Normative_Values).
- **Censimento prima di toccare** (`braccia-censimento-3197.mjs`, corpo isolato, 6 momenti per gesto): **94 gesti su 147 fuori limite** in almeno un momento; 80 per il gomito che piega di lato, 35 polso di lato, 13 omero, 3 torsione, 3 gomito al contrario, 3 piega in fuori. Sul corpo isolato non girano le correzioni che la partita applica gia' ai gesti (`_gomito1592`): il conto dice com'e' la clip.
- **Correzione** (src/12): `B3197`, pose scritte come le vede chi guarda (dove va il gomito, dove guarda la piega, quanto e' piegato, torsione, polso) per braccia al cielo, scivolata sulle ginocchia, stemma, mani in testa, protesta, mani alle orecchie; `_braccio3197` ne ricava le ossa e non puo' produrre un gomito al contrario. Rosso `__CPM_NO_G3197`.
- **Misura in partita** (`braccia-partita-3197.mjs`): scivolata, letture dell'eroe fuori limite da 26 su 58 a 0 su 58; braccia al cielo 0 su 54.
- **Trovato dal controllo vecchio**: `esultanze-577` e' uscito rosso sulla prima consegna (a2894b9f): la mano sullo stemma restava a una decina di centimetri dal petto. Cercata la posa col contatto misurato (polso, nocche e dita a circa 3 cm dal petto): ora verde.
- **Controllo**: `braccia-vere-3197` (cinque pose, dieci momenti, verde e rosso). Verdi anche esultanza-vicino-2982, pugni-2981, esultanze-577, braccia-festa-3268, cielo-1583, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera.

## Giro 3198 · PO-3425 — una regola sola per le braccia di tutti («Riesci a risolvere definitivamente la questione braccia??», Antonio 27/12 21:46)
- **Causa comune.** I movimenti registrati e le pose arrivano da corpi con proporzioni diverse: il gomito finiva a piegare di lato o la mano girava piu' di quanto un avambraccio possa. Finora si correggeva scena per scena.
- **Correzione** (src/12, `_regola3198`, agganciata all'aggiornamento dello scheletro): solo per il disegno, il gomito piega sempre nel verso della sua cerniera e la torsione dell'avambraccio si divide a meta' strada (`_mezzo3198`), poi le ossa tornano com'erano, quindi logica e palloni in mano non cambiano. Vale per i portieri specchiati. Polsi piegati di lato limitati al caricamento (`_lato3198`, src/11). Rosso `__CPM_NO_G3198`.
- **Costo**: 0,04 ms per fotogramma con 23 corpi (0,060 senza regola, 0,101 con).
- **Misura sui gesti**: da 94 a 28 fuori limite su 147. I 28 rimasti sono dichiarati uno per uno in `braccia-dichiarate-3199.json`; quasi tutti entro 5 gradi. I piu' grandi sono movimenti registrati di persone vere: contrasto `mx-soccer-tackle-3` +32 di torsione, selfie +25, rimessa laterale +17, occasione mancata +12.

## Giro 3199 · PO-3426 — pose corrette e un controllo unico
- **Pose** (src/16): mano bassa del fisioterapista, gomito destro del papa' col neonato, fila della presentazione (con la clip in pausa la mano girava di circa 10 gradi al secondo: `_base3199` riparte ogni fotogramma dalla base).
- **Controllo** `braccia-sempre-3199`: tutti i gesti, 56 scene fuori partita (258 persone) e la deriva nel tempo. Rosso se un braccio e' oltre 12 gradi per piu' del 4% del tempo, o se qualcosa non si riesce a misurare. Verde: 0 fuori. Braccio rosso: 69 gesti fuori, piu' fisioterapista, papa' e fila.
- **Giudizio alla cieca** su sette coppie di foto: nessun gomito al contrario nelle nuove; netta preferenza per il papa' nuovo; una coppia non giudicabile (camera), sull'applauso leggera preferenza per la versione VECCHIA (istanti diversi dell'applauso), le altre pari. Difetti che restano, di stoffa e pelle e non di ossa: scalino della manica sotto l'ascella con la giacca, bordo seghettato al polso, triangolo scuro al gomito nello spogliatoio.
- **Controlli vecchi**. Verdi: braccia-vere-3197, abbraccio-1279, esultanze-577, festa-ferma-3267, braccia-festa-3268, serata-261, polsi-festa-2980, mani-attesa-3152, fisio-mani-3146, braccia-vita-2570, pugni-2981, applausi-3150, save-compat, career-critical, mappa-unica, test:logic 81/0. `presentazione-225` a pezzi (intero supera 15 minuti sul banco): verdi i bracci verde e rosso256; ROSSO verde256, palmi a 0,074 contro 0,08 nella seconda serata, uguale spegnendo questi giri (0,075). Non girati i bracci rosso, rosso240, ripiego. Non girati: gate completo, partita-vera, spalle-146.
- **Dopo l'unione con la 780** il controllo unico e' uscito rosso (`tensione.lite`, polso di lato +13 gradi). Causa: la regola delle spalle sposta l'omero e lascia la mano girata com'era nel mondo, quindi il polso si storce di nuovo (21 gradi nella clip, 44 sul corpo). Correzione alla radice `_lato3199` (src/12), ultimo passo di `_spalle146c`: vale per tutti i gesti e tutte le scene, prese disegnate escluse. **Gesti dichiarati fuori limite da 28 a 11 su 147** (restano dieci movimenti registrati e lo sconforto, +2). Controllo unico di nuovo verde: 56 scene, 251 persone, 0 fuori.
- Rifatti dopo questa correzione, verdi: braccia-vere-3197, polsi-festa-2980, abbraccio-1279, mani-attesa-3152, pugni-2981, esultanze-577, applausi-3150, braccia-festa-3268, fisio-mani-3146, capitano-2979, festa-ferma-3267, alzata-trofeo, presa-2112, coppa-in-mano-1711, coppa-mani-191, polso-1878, presa-coppa-1714. `braccia-vita-2570`: due rossi diversi col banco carico, verde da solo.
- **Spalle.** `spalle-146` ha trovato due compagni della premiazione a spalle alte (-0,13 contro il tetto -0,43): veniva dalle esultanze del 3197, che a braccia al cielo alzavano la clavicola fino a 24 gradi. Ora la clavicola non sale piu' (B3197, `cl` -3). Da solo e' verde; con altri due browser aperti da' rilievi di un campione solo, diversi ogni volta, anche sulla 780. Rifatti dopo il ritocco e verdi: braccia-vere-3197, braccia-sempre-3199 (gesti), esultanze-577, esultanza-vicino-2982.

## Giro 3311 · PO-3538 — il triangolo scuro nella piega del gomito
Visto dal giudizio cieco sulle foto. Su ogni corpo a maniche corte, a gomito piegato, una macchia scura netta nella piega. Causa misurata: nel modello la metà bassa del braccio e la mano sono costruite a rovescio (908 triangoli su 1.080, normali e verso d'accordo ma verso dentro); il materiale a due facce le raddrizza guardando il triangolo, e i triangoli che si girano davvero nella piega prendevano la luce al contrario. Ora ogni vertice impara il suo verso una volta al caricamento (`_verso3311`, src/11) e la luce usa quello: geometria intatta. Guardiano `npm run gomito-luce-3311` (nello stesso istante disegna col verso nuovo e con quello di prima: 9 macchie tolte su 14 gomiti, luce/pelle 0,89-0,97; rosso `__CPM_NO_G3311`). Verdi anche mani-1876, mani-1747, guanti-1792, omero-2977, spogliatoio-vicino-3108, test:logic, mappa-unica. Non girati: gate completo, partita-vera.

## Giro 3312 · PO-3539 — la punta di pelle sul polsino
Mano appoggiata sul tavolo alla firma, tuta e giacca: la pelle del polso usciva dal polsino e finiva in una punta. Il bordo mani/manica era quello della trama del modello, a triangoli grossi. Ora la pelle prima del polso (1,05 della lunghezza, bordo sfumato di un pixel) prende il colore della manica: bordo tondo, seguendo il polso. Provato prima a non disegnarla: si aprivano fessure nere fra mano e polsino, scartato. Guardiano `npm run polsino-3312` (firma e beneficenza: tutte le braccia col taglio, 17.807 e 12.286 pixel di pelle coperti, zero buchi; col buco rimesso apposta diventa rosso; rosso `__CPM_NO_G3312`). Verdi: gomito-luce-3311, mani-1876, mani-1747, guanti-1792, maniche-1799, pieghe-maniche-2860, tuta-dritta-2938, test:logic, mappa-unica. maniche-2014: verde a posto, il suo braccio rosso non cade nello spogliatoio (0,57), identico senza questo giro. gomito-luce-3311: tolleranza dei punti piu' scuri portata da 60 a 150 pixel (sotto carico un gomito sano era a 81). Non girati: gate completo, partita-vera, tute in partita.

## Giro 3313 · PO-3540 — lo scalino della manica con tuta e giacca
A mezzo braccio, dal lato interno, la manica faceva uno scalino e nella tuta la riga bianca si spezzava. Causa misurata: la manica lunga era un secondo tubo infilato sopra la manica corta; a braccio mosso le due stoffe si staccavano da -9 a +10 mm. Provati e scartati: pesi presi dal triangolo sotto (restavano -7/+10 mm), bordi della riga ricalcolati a ogni quota. Ora la manica corta e' tagliata su un anello e il tubo parte dagli stessi punti, con gli stessi pesi e la stessa luce: una stoffa sola in ogni posa (`cuci` in `_maniche2014`, src/12). Un calcolo per forma del corpo, come prima. Se l'anello non si chiude resta il modo di prima; e' riuscito su tutti i 31 corpi contati in 11 scene. Guardiano `npm run manica-cucita-3313` (ufficio, spogliatoio, beneficenza: 46 punti per braccio, scarto 0, dal polso si arriva al collo; rosso `__CPM_NO_G3313`). Foto `manica-3313-prima-dopo.jpg`. Verdi: maniche-1799, pieghe-maniche-2860, polsino-3312, gomito-luce-3311, tuta-dritta-2938, tuta-tasche-2893, abiti-2975, omero-2977, mappa-unica. maniche-2014: verde a posto, il suo braccio rosso nello spogliatoio non cade (0,44), com'era prima del 3312. Non girati: gate completo, partita-vera.

## Giro 3314 · PO-3541 — Da seduti la mano appoggia sulla coscia
- Difetto: nello spogliatoio, al riposo del ritiro e in infermeria chi siede con le mani sulle cosce toccava coi soli polpastrelli. Misurato nello spogliatoio: base del palmo 28-33 mm sopra la coscia, nocche 43-50.
- Causa: `M1884.piega` 1,1 piegava le dita di circa 60 gradi in tutto; la ricerca della quota si fermava al primo contatto, cioe' alle punte.
- Correzione (src/16): dita quasi distese (0,15), il palmo scende, poi ogni dito gira alla nocca finche' il polpastrello tocca (`_polpastrelli3314`). Ora palmo 5-8 mm, nocche 20-26, polpastrelli da -3 a +3.
- La guardia di chi si alza (`_fuori3176`) rialzava le dita dell'eroe di 12 mm: da seduto la sua distanza ora e' quella dell'appoggio, e torna piena appena coscia o mano si muovono.
- Ritiro: `giu1884` da 35 a 4 mm; i 35 toglievano l'aria sotto le dita ad artiglio e col palmo disteso lo mandavano dentro la stoffa (l'ha trovato riposo-2287).
- Guardiano `npm run mano-coscia-3314` (verde + rosso `__CPM_NO_G3314`).
- Verdi: mani-cosce-1884, mani-cerchio-3177, mani-alzata-3176, spogliatoio-vicino-3108, panchina-2015, mani-staff-2873, seduti-2902, seduto-1710, mani-2354, riposo-2287, staff-2576, mani-attesa-3152, mani-firma-1882, presidente-2588 (gli ultimi, tranne riposo-2287, prima del solo ritocco al ritiro), mappa-unica, test:logic 81/0.
- Non girati: gate completo, partita-vera, spogliatoio-854.

## Giro 3315 · PO-3542 — La spalla del fisioterapista
- Difetto: seduto a massaggiare, la spalla sinistra della maglia usciva a spigolo e la manica le rientrava sotto.
- Causa: la direzione data al gomito (`polo`, giro 2836) lo spingeva oltre il mezzo del petto. Omero a 133-136 gradi dalla posa di costruzione.
- Correzione (src/16, `F2607`): gomito davanti al petto e verso il basso, mano alta un poco girata (`giu` -0,15). Omero 104-105, polso entro i limiti dei guardiani gia' esistenti (la prima stesura portava il polso a 70 gradi: bocciata da fisio-mani-2627 e fisio-schiena-2836).
- Guardiano `npm run spalla-fisio-3315` (verde + rosso `__CPM_NO_G3315`).
- Verdi: fisio-mani-2627, fisio-schiena-2836, infermeria-1753, mappa-unica, test:logic 81/0; fisio-mani-3146 verde prima dell'ultima taratura del gomito.
- Braccia rimisurate (braccia-scene-3199) in 56 scene fuori partita: una sola fuori dai limiti del controllo unico, un tifoso della parata (`tifoso2831/1`, gomito destro +27-30 gradi per l'8-17% del tempo, due corse su tre). Scena non toccata dai giri 3311-3315: da correggere a parte.
- Non girati: gate completo, partita-vera, infermeria-1018/1029/1183.

## Giro 3336 · PO-3563 — Il tifoso della parata che entra in quadro col braccio storto

**Causa.** I tifosi lontani sono fermi per risparmiare; quando uno entra in quadro il corpo si vedeva con la posa vecchia per un fotogramma e poi saltava (gomito da 31 a 90 gradi), e la correzione della cerniera, che ha una velocità limitata, restava indietro. In più il controllo faceva avanzare la regola con l'orologio della macchina invece che con quello della scena.
**Correzione.** In src/16 la posa e la regola delle spalle si aggiornano nello stesso fotogramma in cui il tifoso entra (rosso `__CPM_NO_G3336`); in `braccia-scene-3199` la regola segue l'orologio della scena.
**Misure.** 9 corse verdi: scarto massimo 4,5 gradi. Col rosso il difetto torna in 1 corsa su 3 (+22 gradi per l'8% del tempo): è intermittente, lo sorveglia `braccia-sempre-3199`, senza un guardiano suo.

## Giro 3337 · PO-3564 — «T pose e volano» (Antonio, 28/12), ritiro

**Causa.** Fra una pagina e l'altra del ritiro `suona` riavvia la clip con `reset()`, che non rimette il peso. Chi nella pagina prima aveva camminato o corso (`loco2343`) lasciava la clip da fermo a peso zero: il corpo restava nella posa di costruzione, braccia a T e gambe ferme, e se doveva spostarsi scivolava sul prato. A parte, la guardia del portiere e lo sguardo di lato del preparatore tenevano i piedi 12 e 6-7 cm sopra il prato.
**Correzione (src/16).** Peso rimesso a 1 a ogni avvio; per le due pose il bacino scende istante per istante di quanto serve (copia locale della clip). Rosso `__CPM_NO_G3337`.
**Misure.** Stagione 9: figure senza animazione 44 → 0, ferme a T oltre un secondo 32 → 0. Stagione 6: 11 → 0 e 7 → 0. Punta del piede di portiere e preparatore da 9-15 cm a 2,8-3,2 cm (come gli altri).
**Perché il controllo delle braccia non l'aveva visto.** Apre ogni scena da sola: il difetto nasce solo passando da una pagina con movimento alla successiva. E le braccia a T sono dentro i limiti di un braccio vero. Il guardiano nuovo `ritiro-pose-3337` percorre tutte le pagine dal percorso vero.
**Stessa causa altrove.** Somma dei pesi delle clip e distanza dalla posa di costruzione misurate su 60 scene fuori partita: nessun caso. Restano fuori da questa misura i passaggi fra pagine delle altre scene (letti solo nel codice: rimettono il peso).
**Controlli.** Verdi ritiro-pose-3337, riposo-2287, passo-ritiro-2343, passo-ritiro-2834, ritiro-971, ritiro-1514, ritiro-1905, ritiro-701, mappa-unica, test:logic 81/0. `ritiro-2417` rosso a tratti: confronta i triangoli di due aperture uguali e oscilla fra 245, 252 e 301 chiamate; sulla base 1b48afad oscilla allo stesso modo (245 contro 252). Non girati: gate completo, partita-vera.

## Giro 3338 · PO-3565 — Ritiro: foto di squadra, allungamento, pausa

Antonio 26/12 «cura le scene 3d». Percorse le 18 pagine del ritiro (stagioni 6 e 9) a misura di telefono.
- **Foto di squadra** (resta nel diario): dodici teste chine sul prato, sguardo 25-49 gradi in giù, gambe di chi sta in piedi aperte fino a 0,53 m. Ora sguardo verso l'obiettivo (−4…+2 gradi), seduti col busto dritto e le mani sulle cosce, chi sta in piedi coi piedi a 0,25 m e le braccia lungo i fianchi.
- **Pelle nella foto**: a testa alta i visi prendono più luce e uscivano troppo chiari (13,5 dal ritratto, soglia 12). Compensazione solo per questa scena e solo sulle teste cotte, tolta all'uscita: giorno al massimo 10,5, tramonto 10,7.
- **Allungamento**: braccio libero da 38-40 gradi, uguale per undici, a 18-26 diversi per ognuno.
- **Pausa**: i due che parlano erano uno dietro l'altro (0,90-0,95 spalle a schermo), ora 2,2.
- Guardiano `npm run ritiro-foto-3338` (verde e rosso, stagioni 6 e 9), rosso `__CPM_NO_G3338`.
- Rifatti e verdi: ritiro-pose-3337, 971, 489, 1514, 1905, viso-3073, riposo-2287, test:logic 81/0, mappa-unica. **ritiro-1774 rosso già sulla base 1b48afad** (colline −47,5 contro −10,9): non di questo giro. ritiro-489 al tramonto: i tifosi (22-26) erano rossi anche sulla base.
- Non girati: gate completo, partita-vera.

## Giro 3339 · PO-3566 — Chi corre guarda avanti (tapis roulant e scatti)

Censimento dello sguardo in 60 scene fuori partita (7 s di scena ciascuna): difetto vero solo dove l'eroe corre. La clip `running` tiene il viso 28-33 gradi verso i piedi. Le altre teste chine sono giuste: chi si allaccia le scarpe nello spogliatoio, chi firma, chi palleggia, il papà col neonato, il fisioterapista.
- src/16 `StaffStage2576`: durante la corsa il viso sta 7 gradi sotto l'orizzonte (`alzaTesta564`), prima di maschera e tubo. Rosso `__CPM_NO_G3339`.
- Guardiano `npm run corsa-sguardo-3339` (quattro scene, verde e rosso, 32 s).
- Rifatti e verdi: maschera-2773, staff-2576, prova-2579, croce-3333, mercato-2805, mappa-unica, test:logic 81/0. Non girati: gate, partita-vera.

## Giro 3340 · PO-3567 — Alberi sospesi dal preparatore, due controlli del ritiro
- Sintomo: `ritiro-1774` rosso anche sulla base (colline «rosso meno blu» −47,5 contro −10,9).
- Causa misurata sulla foto: l'inquadratura dell'arrivo è cambiata e il riquadro fisso (0,20-0,26 dell'altezza) leggeva il cielo. Le colline nel gioco sono verdi.
- Correzione: riquadro 0,29-0,33 × 0,66-0,74, stesse soglie. Verde +7,2, rosso −36,4: `ritiro-1774` VERDE per intero.
- Censimento dei piedi (60 scene, 12 s l'una; piede a terra oltre 0,25 m/s): nessuna correzione. La corsa di gruppo del ritiro è già misurata da `passo-ritiro-2834` (tetto 8 cm per appoggio); il tapis roulant ha il nastro che si muove. NON verificati da vicino: tifosi della parata (probabile effetto della strada che scorre), sprint dal preparatore, valori piccoli sotto il 12% dei fotogrammi in altre scene.
- DIFETTO DI GIOCO, scena del personal trainer (tutti i livelli): gli abeti oltre la rete erano la sola chioma (`_abete1759` comincia a 2,4 di quota sua), senza tronco, sospesi a 1-2,3 m da terra (19 su 20). Ora rami bassi a 0,7 m e tronco piantato nel prato, una chiamata di disegno in più. Rosso `__CPM_NO_G3340`.
- Guardiano nuovo `alberi-terra-3340` (verde 0 su 20, rosso 19 su 20; ritiro 0 su 100). Scuola calcio, autografi e parata non usano questi alberi.
- `ritiro-1182` rosso anche sulla base (160 chiamate contro 147): i due bracci leggevano istanti diversi della ripresa. Nello stesso istante 185 contro 180. Ora si confronta il picco della finestra: 186 contro 181, verde 3 volte su 3. Stessa correzione in `ritiro-1774` (186 contro 184). Soglie invariate.
- Lo sprint del preparatore riguardato in fotogrammi: piedi credibili, non toccato.
- Giocati: alberi-terra-3340, staff-2576, corsa-sguardo-3339, ritiro-1774, 1182, 518, 968, 1029, 1911, passo-ritiro-2834, mappa-unica, test:logic 81/0. NON giocati: gate completo, partita-vera, catena delle sentinelle.

## Giro 3355 · PO-3582 — Drone del preparatore con le eliche staccate; censimento degli oggetti sospesi
- Censimento: 60 scene, ogni pezzo di ogni oggetto fermo; sono «sospesi» i gruppi di pezzi che non toccano terra, un muro, un altro oggetto o un corpo (scatole con 3 cm di margine, quindi per difetto). I sospetti sono stati guardati: quadri, pannelli, lampade, uccelli, sciarpe alzate e paracadute sono giusti. Parata nera per 5 s nella sonda = schermata di attesa presente nella pagina: giusta.
- Difetto vero: drone del campo di livello 3 (`AMB2576.trainer`), segno sbagliato nella rotazione dei bracci: stavano di traverso e i quattro motori con le eliche volavano staccati. Rosso `__CPM_NO_G3355`.
- Guardiano: `alberi-terra-3340` giudica anche il drone (verde 4 motori su 4 attaccati, rosso 0 su 4).
- NON giocati: gate completo, partita-vera, sentinelle.

## Giro 3356 · PO-3583 — Tifosi della parata dentro il cordolo; censimento dei corpi dentro gli oggetti
- Censimento: 60 scene, 12 s l'una, ossa di mani, piedi, gambe, tronco e testa contro ogni pezzo chiuso e CONVESSO (oltre 1,5 cm; gli oggetti concavi non sono giudicati). Falsi: il guscio di luce dello spot, camici e strascico, tribuna lontana del ritiro. 
- Difetto vero: la seconda fila dei tifosi del marciapiede della parata stava a x −11,85, dentro il cordolo (−12,40 … −11,90, alto 0,42): piedi tagliati. Ora a −11,52, sull'asfalto fra cordolo e transenna. Rosso `__CPM_NO_G3356`.
- Guardiano nuovo `parata-cordolo-3356`: verde 0 su 25 visti, rosso 6 su 24 (fino a 23 cm).
- Vicini verdi: parata-gente-2534, tifosi-parata-2830, parata-bus-2625, parata-969, parata-pulita-2757. Rossi anche sulla base 1b48afad: parata-vicina-2712 (mano oltre soglia: gi41, gi80, gi57, gi60) e parata-1193 (fotogrammi al secondo). parata-1755 rosso sui fotogrammi con tre browser insieme, rifatto da solo: VERDE.
- Secondo difetto vero: nella corsa estiva in montagna (`estate.preparazione.1`) il compagno passava col piede dentro un sasso (corsie a z −1,85 e −2,47). I sassi delle corsie ora stanno più in là; stesso rosso, stesso guardiano.
- Stessa scena: il prato saliva fino a 21 cm oltre x ±3,2 e copriva il piano dell'ombra (quota 1 cm): ombra tagliata di netto e poi assente. Il sentiero ora resta in piano. Il palo del cartello, a 28 cm dal fianco di chi corre, è arretrato di 62 cm. Vale anche per la vacanza in montagna. Vicini verdi: estate-2950, estate-2951, corsa-sguardo-3339.
- NON giocati: gate completo, partita-vera, sentinelle.

## Giro 3357 · PO-3584 — cappuccio e colletto storti sulla schiena dei tifosi

- **Visto**: da dietro il cappuccio delle felpe era un trapezio storto senza cucitura, il colletto del maglione un labirinto invece che a coste.
- **Causa**: `_shirtGeoMap` (src/12) mescolava sui triangoli il valore assoluto della distanza dal centro; sui triangoli a cavallo della schiena in mezzo veniva circa 6 cm invece di zero. Ora si mescola la distanza col segno e il valore assoluto si prende dopo. Vale per felpa, giubbotto, maglione, giacca, camice, polo e tuta, davanti e dietro.
- **Rosso**: `__CPM_NO_G3357`. **Guardiano**: `npm run abiti-schiena-3357` (bordo del cappuccio a 0,70 del busto nelle tre colonne in mezzo: 2 felpe su 2 nel verde, 0 nel rosso).
- `parata-cordolo-3356` rifa' una volta la prova se sotto carico non ha visto nessun tifoso.
- **Vicini verdi**: schiena-tuta-2928, schiena-abiti-2926, giubbotto-felpa-2892, camice-polo-2891, giacca-risvolti-2890, cuciture-abiti-2856, abiti-2975, manica-cucita-3313, tifosi-parata-2830, parata-gente-2534, omero-2977, persone-1902 (in due corse), parata-cordolo-3356, mappa-unica, test:logic 81/0. **Rosso anche sulla base**: maniche-2014 (braccio rosso dello spogliatoio che non cade). **Non girati**: gate completo, partita-vera, sentinelle.
- **Resta**: la fascia sul petto fa un gradino di circa 1 cm su un lato della schiena.

## Giro 3358 · PO-3585 — la mano che abbraccia si posa sulla spalla

**Difetto.** Vista da vicino, la mano dell'eroe sulla spalla della compagna stava piatta e sospesa, con le dita piegate ad artiglio in aria. Sul figlio di 6 e 10 anni le dita erano rigide.
**Causa misurata.** Posizione della mano e piega delle dita erano numeri fissi, scelti a occhio: nessuno guardava la superficie. Polpastrelli a 4,7 cm o più dalla stoffa (il metro arriva a 5), nocche in media a 4,8 cm.
**Correzione** (src/16, `_posa3358`): una volta sola (meno di 0,1 s sul banco), dopo tre fotogrammi, si prende la superficie disegnata del corpo toccato, si cerca l'inclinazione del palmo che la segue meglio, si avvicina la mano e si piega ogni dito finché tocca; le quattro dita si muovono insieme. La ricerca scarta le prove che piegano il polso oltre 33 gradi o lo allontanano dalla spalla. Poi la mano ruota con la spalla di lei quando si gira. Il figlio sotto 1,02 m (mano sulla nuca) resta com'era.
**Prima stesura bocciata.** Più avvolgente, ma `braccia-vita-2570` l'ha segnata rossa: polso a 64-75 gradi (limite 50) e a 13-14 cm dalla spalla (limite 12). Soglie non toccate, posa rifatta.
**Dopo.** Tutti e quattro i polpastrelli a 1,2-1,7 cm (la misura parte dal centro del dito); polso sotto i 50 gradi in tutte le scene.
**Guardiano** `npm run abbraccio-mano-3358` (vita.pallone, estate.vacanza.0, vita.matrimonio; a mano anche beni.casamare), rosso `__CPM_NO_G3358`. Giudica i polpastrelli; la distanza delle nocche è solo stampata. La mano sul figlio è controllata solo in foto.
**Girati.** abbraccio-mano-3358, braccia-vita-2570, nozze-2922, figlio-2575, mani-attesa-3152, mappa-unica, test:logic 81/0; misura delle braccia su quattro scene senza letture fuori limite. Prima degli ultimi due ritocchi (rotazione con la spalla, limite del polso): estate-2950, estate-2951, omero-2977.
**Non girati.** Gate completo, partita-vera, sentinelle, braccia-sempre-3199 completo.

## Giro 3359 · PO-3586 — il viso dei bambini da vicino

**Sintomo.** Attorno agli occhi del figlio (6-10 anni) una riga scura sottile, staccata dal viso, visibile di profilo e di fronte. Guardando da vicino anche gli altri: i bambini di scuola e ospedale erano senza sopracciglia e con le labbra del colore della pelle; il figlio aveva le sopracciglia a sagoma di carta (cinque pezzi, bordi netti).

**Causa.** La trama delle ciglia e' nera e piena fuori dal ritaglio; il filtro della trama la prende lungo l'orlo (37,8% dei punti dell'orlo con nero pieno entro un punto). Sopracciglia e labbra: il modello le ha del colore della pelle e il rimedio del 2575 valeva solo per il figlio.

**Correzione** (`src/16`, `_ciglia3359`, `_sopracciglia3359`, `_viso2047`): una volta per modello l'opacita' delle ciglia resta solo dentro il ritaglio stretto di circa 4 punti; tutti i bambini pieni hanno una striscia curva coi peli disegnati, del colore dei capelli (un disegno in piu' per bambino, una trama 256x64 per modello); labbra tinte nella forma del viso. Il bimbo leggero visto da lontano non cambia. Rosso `__CPM_NO_G3359`.

**Guardiano** `npm run viso-bimbi-3359` (ospedale, scuola, primo pallone): orlo scuro 0% contro 37,8%, sopracciglia su tutti e otto i bambini, labbra 12-36% meno verdi della pelle.

**Controlli verdi:** figlio-2575, visi-2047, bimbo-1108, bimbo-1109, bimbi-pelle-1880, bimbi-pronti-3184, mappa-unica, test:logic 81/0. **Non girati:** gate completo, partita-vera, sentinelle.

## Giro 3385 · PO-3612 — Spacchi sottili lungo le maniche lunghe
- Difetto: file di puntini e una riga del colore sotto (rossa sulla giacca bianca) lungo la manica, da vicino (tifosi della parata).
- Causa misurata: la griglia della manica (`_maniche2014`, src/12) tiene doppie le colonne dove cambia il colore della riga; la media coi vicini del filo dell'orlo dava alle due copie raggi diversi (fino a 0,6 mm) e la stoffa restava aperta. 32 lembi aperti per maglia.
- Correzione: `pari` rimette le due copie sullo stesso punto. Rosso `__CPM_NO_G3385`. Vale per tutte le tute e giacche a manica lunga.
- Misura: spacchi 32 -> 0 per maglia; pixel che si vedono attraverso la manica 197 e 211 -> 5 e 10 (questi ultimi sul bordo della sciarpa).
- Guardiano `npm run maniche-chiuse-3385` (parata e spogliatoio), verde e rosso.
- Lasciato: il filo di luce sul contorno della manica e' la luce radente sulla stoffa, non un'apertura; si vede solo a un metro.
- Girati: manica-cucita-3313, manica-tuta-3307, maniche-fasce-3306, abiti-schiena-3357, manica-2978, mappa-unica, test:logic 81/0. Rosso gia' noto: maniche-2014. Non girati: gate completo, partita-vera, sentinelle.

## Giro 3386 · PO-3613 — La sposa tiene davvero il bouquet

- **Difetto:** al matrimonio le mani della sposa erano aperte dietro i fiori: nessuna delle otto dita toccava il manico (4-14 cm), il mazzo galleggiava, con foglie staccate; macchie marroni in vita (bottoni e fibbia dell'abito di base).
- **Correzione (src/16):** `stringe3386` chiude ogni mano sul manico, le mani stanno una sopra l'altra, il mazzo e' agganciato alla mano destra; manico piu' lungo, calice verde e foglie attaccate; `_stoffa2570` tratta da stoffa le piccole macchie circondate da stoffa. Rosso `__CPM_NO_G3386`.
- **Mano dello sposo sulla spalla (giro 3358):** circa 1 pagina su 9 restava aperta. Causa: la ricerca della posa partiva da un polso spostato di 5-10 mm dal respiro del corpo e la posa buona stava sul limite d'angolo. Ora il braccio si rimette sul punto esatto prima della ricerca, il limite e' 38 gradi con un costo oltre i 33, e le dita in su costano. Misura: 18 pagine su 18 con quattro polpastrelli appoggiati (1,0-3,1 cm). Effetto anche su vacanza, pallone e figlio, che usano la stessa ricerca.
- **Guardiano:** `npm run bouquet-3386` (verde 4+4 dita a 2, 5 e 8 s; rosso meno di 4 su 8). `abbraccio-mano-3358` aspetta che la mano sia posata prima di misurare.
- **Girati verdi:** bouquet-3386, abbraccio-mano-3358 (3 volte), braccia-vita-2570, vita-2570, figlio-2575, viso-bimbi-3359, nozze-finestra-2575 (prima dell'ultimo ritocco alla mano dello sposo), mappa-unica, test:logic 81/0.
- **Non girati:** gate completo, partita-vera, sentinelle. Nota: il braccio rosso di memoria-2570 e' cieco (non controllato sulla base).

## Giro 3387 · PO-3614 — Le mani del fisioterapista toccano la gamba

- **Censimento:** 60 scene, ogni mano con un oggetto vicino al palmo, distanza delle punte dall'oggetto. Prese a posto quasi ovunque; foto di squadra riguardata da vicino, a posto. Difetto vero solo in fisioterapia.
- **Difetto (misura):** punte a 4,1-6,9 cm dalla gamba, polsi a 2 cm uno dall'altro (una manica dentro l'altra), i due cavi dello stimolatore attraversavano la coscia del fisioterapista.
- **Correzione (src/16, `_g3387`, rosso `__CPM_NO_G3387`):** ogni mano cerca una volta la posa su fascia e calza vere (`_posa3358`, che ora sa lavorare anche con un corpo girato: `gira`), le mani stanno ai due capi della fascia, gli elettrodi sul lato interno, i cavi scendono dietro la gamba, passano a terra sotto il lettino e risalgono allo strumento.
- **Dopo:** in ogni mano almeno due punte entro 2 cm (di solito tre), polsi a 9,2-9,7 cm, nessun punto dei cavi nel corpo.
- **Guardiano:** `npm run fisio-tocca-3387` (verde e rosso, 45 s).
- **Girati verdi:** fisio-mani-2627, fisio-mani-3146, fisio-fianco-3362, fisio-schiena-2836, spalla-fisio-3315, fascia-2441, infermeria-1018, infermeria-pelle-2506, abbraccio-mano-3358, bouquet-3386, figlio-2575, braccia-sempre-3199 (parte scene), mappa-unica, test:logic 81/0.
- **Rosso al limite:** infermeria-1753, controllo «lastra» (soglia 1,3): qui 1,29 e poi 1,65 nella ripetizione; su una versione precedente 1,30. Balla sulla soglia, la lastra al muro non e' stata toccata.
- **Non girati:** gate completo, partita-vera, sentinelle.

## Giro 3388 · PO-3615 — La mano sul manico della valigia (ultimo giorno di mercato)
- Difetto: nell'atto «Parto» il manico passava attraverso le dita (dito piu' vicino a 3-7 mm dall'asse, raggio 13 mm), il pollice stava aperto a 72 mm; sotto la valigia nessuna ombra. La scena non era nel censimento delle 60 (si apre dalla notte del mercato).
- Correzione (src/16): `_manico3388` usa la presa vera (`_impugna1711` + `_pugno2048`), gira la mano attorno al manico per tenere il polso piu' dritto e posa il pollice senza farlo entrare; si calcola una volta alla posa. Il corpo della valigia e' 2,5 cm piu' basso sotto il manico per far posto alle dita. Ombra morbida a terra.
- Misure dopo: dita a 20-24 mm dall'asse, polso 49 gradi. Rosso `__CPM_NO_G3388`: cinque dita fuori misura, niente ombra.
- Verdi: valigia-presa-3388, mercato-2805, notte-2804, piedi-notte-2877, mappa-unica, test:logic 81/0. Non girati: gate, partita-vera, sentinelle.
- Guardati senza trovare difetti: felpe dei tifosi della parata (la fascia ondula di 1 cm nella posa), primi secondi della parata (il nero e' il velo di caricamento, nel gioco coperto dalla schermata d'attesa).

## Giro 3389 · PO-3616 — L'ultima in casa: padre e figlio si tengono davvero per mano

- **Difetto.** Nella scena dell'addio il polso del bambino passava dentro il palmo del padre, le dita grandi gli bucavano il braccio e da fermo il polso del padre si torceva. Misurato sulla pelle disegnata: 0,3-1,1 mm fra l'osso di una mano e la pelle dell'altra, cioe' una dentro l'altra, a tutte le eta' provate (vivaio, 2-9, 11 e 14 anni); polso del figlio fino a 87 gradi.
- **Causa.** `mani2813` chiudeva le dita dei due di angoli fissi e metteva la mano piccola sotto un punto del dito medio, senza deciderne il verso ne' guardare la pelle.
- **Correzione** (src/16, `tiene3389`, `_dito3389`, `_verso3389`). Mano del padre dritta sull'avambraccio col palmo indietro; mano del bambino palmo contro palmo, nel verso del suo avambraccio; ogni dito si piega finche' tocca; il pollice per ultimo. La ricerca si fa una volta (al piu' sei prove, circa 0,1-0,2 s sul banco nei primi fotogrammi), poi la presa e' rigida nella mano del padre. Il padre di un ragazzo alto piega un poco il gomito; il figlio piccolo cammina qualche centimetro piu' in fuori.
- **Controllo.** `npm run mano-figlio-3389` (verde e rosso `__CPM_NO_G3389` insieme): dentro, presa, polsi, stabilita' fra cammino e fermo. Verde per undici eta'. Verdi anche `ritorno-addio-2812` (casi addio e vivaio), mappa-unica, test:logic 81/0. Non girati: gate, partita-vera, sentinelle, braccia-sempre-3199; pelle-240 non finisce entro 290 s su questo banco.
- Foto: `giri/braccia-1610/addio-3389-prima-dopo.jpg`.

## Giro 3405 · PO-3632 — I bambini dell'ingresso in campo senza buchi nella maglia

- **Difetto.** Il bambino leggero (22 all'ingresso in campo, piu' i tifosi della parata) mostrava i pantaloncini attraverso la maglia sul fianco, il braccio attraverso la manica e chiazze di pelle fra i capelli sulla fronte.
- **Causa.** Sotto la maglia ci sono pochi triangoli lunghi fino a 12 cm, con pesi delle ossa diversi da quelli della stoffa: appena il corpo si muove la bucano. Sulla fronte la calotta dei capelli stava piu' bassa della pelle.
- **Correzione** (`_dentro3405` e `_prepara3405` in src/16, una volta sola per modello): cio' che sta sotto va 13 mm dentro la stoffa e ne prende i pesi; i lati lunghi che passano da scoperto a coperto si dividono; quel che resta tutto in fondo si toglie. In `_fronte2047` i capelli si alzano sulla fronte. Il modello intero, visto da vicino, non cambia.
- **Peso.** 4.887 triangoli per bambino in gioco, limite 5.000 (la prima stesura ne aveva 5.327 ed e' stata respinta da `bimbo-1109`: riscritto il taglio, soglia intatta).
- **Guardiano** `npm run bimbo-coperto-3405` (4 s), rosso `__CPM_NO_G3405`: pantaloncini 0,01% contro 2,80%, braccio 0,00% contro 0,25%, fronte 0,01% contro 22,40% della sagoma.
- **Girati verdi:** bimbo-1109 (tre bracci), bimbo-1108, ingresso-2149 (col banco carico il braccio rosso a volte non e' giudicato, da solo verde), viso-bimbi-3359, bimbi-pronti-3184, parata-cordolo-3356, mappa-unica, test:logic. **Non girati:** gate completo, partita-vera, sentinelle.

## Giri 3406 e 3407 · PO-3633 e PO-3634 — Controllo dell'ingresso affidabile, colletto dei bambini senza macchia

- **3406.** `ingresso-2149` col banco carico finiva l'ingresso prima delle letture e usciva «rosso non giudicato» (visto tre volte in parallelo, sempre verde da solo). Ora il braccio rimasto con meno di 10 coppie si rigioca una volta, da solo, e lo scrive. I limiti non cambiano; ripetizione provata forzandola.
- **3407, difetto.** Sotto il colletto dei bambini dell'ingresso e della parata c'era una macchia chiara, grigia sulle maglie nere.
- **Causa.** Le normali della maglia leggera erano ancora quelle del modello intero, con le pieghe del colletto: in quel punto guardavano all'indietro e prendevano la luce di dietro.
- **Correzione** (`_prepara3405`, src/16): normali ricalcolate sulla forma vera, una volta per modello, nessun triangolo in piu'. Rosso `__CPM_NO_G3407`.
- **Guardiano:** prova N di `bimbo-coperto-3405`: scarto di luce fra colletto e petto 1,17% contro 39,19%, limite 10%.
- **Misurato e lasciato:** il braccio libero del bambino in cammino resta sempre di lato (mano ad almeno 0,65 larghezze di spalla dal centro). La faccetta scura vicino al polso dei calciatori sta solo nel braccio usato da lontano (303 triangoli) e dalle telecamere del gioco non si distingue.
- **Girati verdi:** bimbo-coperto-3405, ingresso-2149, bimbo-1108, viso-bimbi-3359, bimbi-pronti-3184, parata-cordolo-3356. **Non girati:** gate completo, partita-vera, sentinelle.

## Giro 3408 · PO-3635 e giro 3409 · PO-3636 — i bambini battono le mani, e sorridono

**Difetto.** Alla scuola calcio, in ospedale e fra i tifosi della parata chi applaudiva non batteva. I bambini tenevano i polsi fermi a 6 cm, incrociati, con le dita che si infilavano fra loro.
**Causa misurata.** 1) Queste scene chiamavano la regola delle spalle senza dire che la clip era un applauso: il gesto vero del giro 3150 non entrava. 2) Il bambino copia le rotazioni del corpo pilota ma le sue mani hanno altri assi: i palmi guardavano in basso (33-48 gradi di scarto). 3) Al modello intero mancano sei triangolini di pelle per braccio fra pollice e nocche: a dita aperte si vedeva attraverso. 4) Applaudivano con gli angoli della bocca in giu'.
**Correzione.** `_batte3408`/`_clip3408` (la scena dichiara l'applauso), `_palmi3408` (palmi uno verso l'altro, dita distese, contatto, avambraccio che divide il giro del polso), `_fori3408` (chiude i buchi una volta per modello), viso sorridente del 2582 per i bambini di scuola e ospedale. Tutto in src/16, una costante in src/12.
**Misure (ultimi 2 s).** Battono 3 bambini su 4 a scuola (il quarto alza il pugno, e' la sua clip), 3 su 3 in ospedale, 2 alla parata; col rosso 0. Distanza fra le nocche da 3,5 a 21 cm (prima 1,5-10). Buchi 24 e 18 col rosso, 0 ora. Angoli della bocca piu' alti di 0,56-0,72 cm.
**Guardiano** `npm run applausi-bimbi-3408` (circa 50 s, verde e rosso). Rossi `__CPM_NO_G3408`, `__CPM_NO_G3409`. `mani-bimbi-1581`: al suo braccio rosso si aggiunge la bandiera 3408, perche' la correzione nuova copre anche quel difetto; il verde non cambia.
**Verdi** applausi-3150, bimbo-1108, bimbo-1109, viso-bimbi-3359, bimbo-coperto-3405, mani-bimbi-1581, mano-figlio-3389, viso-impegni-2663, bimbi-saltati-3057, gambe-bimbi-3125, bimbi-pelle-1880, ospedale-1772, scuola-1770, parata-cordolo-3356, tifosi-parata-2830, bimbi-1095, braccia-sempre-3199 (scene: 249 persone, 0 fuori), mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera, sentinelle.

## Giri 3425-3426 · PO-3652/PO-3653 — Le maglie dei bambini da vicino: manica corta vera e strisce nitide

**Sintomo.** Da vicino (ospedale, scuola calcio, campetto, addio) il gomito piegato dei bambini bucava la manica, l'orlo si riduceva a un filo staccato; le strisce della maglia sfumavano l'una nell'altra.
**Causa.** La manica del modello arriva sotto il gomito e segue in parte l'avambraccio. Nel modello l'osso «Upperarm» ha un riposo girato di 30 gradi rispetto a pelle e stoffa: vanno agganciate a «UpperarmTwist02». La trama della maglia era di 128 punti senza livelli ridotti.
**Correzione** (src/16, una volta per modello, solo il modello intero): `_manica3425` porta l'orlo a 0,82 della strada spalla-gomito, prolunga la pelle dentro la manica e da' all'orlo la faccia interna; `_nitida3426` disegna la trama a 512 punti con livelli ridotti (8 punti sulle tinte unite). Il modello leggero (ingresso, parata) non cambia.
**Misura.** Orlo da 1,9-2,2 a 0,82; pelle fuori dalla stoffa 0 punti su circa 100 per braccio, sei braccia piegate fra 107 e 125 gradi; trama da 128 a 512.
**Guardiano.** `manica-bimbi-3425` (verde e rosso insieme, 10 secondi circa). Rossi `__CPM_NO_G3425`, `__CPM_NO_G3426`.
**Riparato.** `applausi-3150`, scena gara: rosso 1 volta su 9 anche senza bambini, perche' con la scena partita in ritardo guardava l'applauso appena cominciato. Ora guarda 2,5 s piu' tardi: 19 su 19.
**Verdi.** applausi-bimbi-3408, bimbo-1108, bimbo-1109, bimbo-coperto-3405, viso-bimbi-3359, maniche-fasce-3306, fascia-bambini-3351, banda-maglie-3353, bimbi-pelle-1880, gambe-bimbi-3125, campetto-2816, mano-figlio-3389, scuola-1770, mani-bimbi-1581, ospedale-1772, mappa-unica, test:logic 81/0. **Non girati:** gate completo, partita-vera, sentinelle.

## Giro 3427 · PO-3654 — Il gomito degli adulti a braccio disteso: niente gradino, una pelle sola

**Sintomo.** Da vicino, sotto la manica corta, l'interno del gomito aveva un gradino e nella piega si vedevano schegge chiare e scure: il braccio sembrava vuoto.
**Causa.** 1) Il corpo e' scolpito a gomito piegato di 35 gradi: a braccio disteso la carne dell'omero sporge di circa 2,5 cm sull'avambraccio in poco piu' di 1 cm. 2) Nei corpi leggeri (lod1 e lod2) ogni braccio ha due pelli: quella vera, dalla manica alle dita, e una fodera di 82-177 triangoli piu' stretta di 2-14 mm, con pesi diversi, che a gomito mosso bucava la prima.
**Correzione** (src/11, una volta per modello al caricamento, nessun costo per fotogramma): `_gomito3427` assottiglia la carne dell'omero verso la piega, al massimo 2 cm, con le normali; `_fodera3427` toglie la fodera, quindi triangoli in meno. Rosso `__CPM_NO_G3427`.
**Misura.** Calo della sporgenza in 2,6 cm, otto braccia distese della presentazione: da 1,8-2,4 cm a 1,1-1,4. Pelli per braccio da 2 a 1.
**Guardiano.** `gomito-disteso-3427` (verde e rosso insieme, 10-15 secondi).
**Riparato.** `gomito-luce-3311` era rosso gia' sulla base (0 macchie da giudicare, con la posa nuova degli applausi): foto piu' vicina e quattro istanti invece di uno. Ora verde e rosso.
**Verdi.** omero-2977, polsino-3312, manica-cucita-3313, manica-2978, mani-1876, maniche-chiuse-3385, gomito-piega-3308, maniche-2014, mani-1747, guanti-1792, braccia-vere-3197, spogliatoio-vicino-3108 (rosso una volta col banco carico per pochi fotogrammi, poi verde 2 su 2), applausi-3150, lod-testa-1749, corpi-1525, braccia-vicino-2705, braccia-tese-3008, pelle-1740, fisio-tocca-3387, abbraccio-mano-3358, pelle-scura-433, braccia-vita-2570, mappa-unica, test:logic 81/0.
**Non giudicato.** corpi-073 (oltre 400 s, interrotto dal limite della sessione).
**Rosso gia' sulla base.** spalle-146: in un campione di una posa in panchina la spalla dell'eroe e' avanti di 0,0381 contro 0,035; stesso numero identico senza questa modifica. E' il pezzo successivo.

## Giro 3428 · PO-3655 — spalle-146 torna verde (solo controllo)

**Rosso sulla base:** un campione della scena «panchina» con la spalla avanti di 0,0381 contro 0,035. **Misurato:** in quella scena, che nel gioco non si vede piu' dal giro 1564, l'eroe nel primo secondo si sposta di 20 unita' e le spalle vanno da 0,020 a 0,039 con la spinta; da fermo 0,022-0,026, in foto spalle e collo sono a posto. **Riparazione:** li' si giudica la mediana del corpo (0,033), soglia invariata, tutte le altre scene campione per campione; le foto non fermano piu' la misura a meta'. Verde, e i rossi `__CPM_NO_G146` e `__CPM_NO_G146B` cadono. Nessuna modifica al gioco.

## Giro 3429 · PO-3656 — Abbraccio del compagno dopo il gol: due braccia vere

- Difetto misurato in partita (esultanza a braccia al cielo): il compagno abbracciava con i gomiti tesi (7-15 gradi) e l'omero destro girato di 150-161 gradi (un braccio vero arriva a 80). Sei misure su dodici fuori dai limiti.
- Causa: `_abbraccio1025` (src/12) nel ramo del gruppo mandava le mani dietro la schiena del marcatore, oltre la lunghezza del braccio, e teneva il gomito destro in alto anche con la mano abbassata alla vita.
- Correzione: mani sui fianchi, gomito che scende con la mano, braccio mai oltre il 90% della sua lunghezza; posa di partenza `abbraccio577` rifatta in `B3197`; nel braccio sulla spalla vicina (`spallaC`) il gomito sta alla quota della spalla. Dopo: 0 misure fuori su 14, gomiti a 51-53 gradi, omero a 47-52.
- Rosso `__CPM_NO_G3429`, guardiano `npm run abbraccio-gol-3429` (partita vera, verde e rosso insieme, 42 s), riga src/12 della mappa.
- Verdi: abbraccio-1279, 2112, 3323, fianco-2377, raccordo-2688, vita-2677, vita-2384, coro-2679, esultanze-577 e 637, braccia-vere-3197, braccia-tese-3008, braccia-sempre-3199 parte A (147 gesti), scambio-1025, maglia-868, spalle-146, mappa-unica, test:logic.
- Rossi già sulla base, non di questo giro: abbraccio-2676 (seme 52: il secondo compagno ha la mano a 0,44 u dal marcatore, la base dà 0,48 o verde a seconda della corsa); quarto-2878 e abbraccio-2376 cadono solo nel braccio rosso (cieco; quarto riprovato sulla base: 1,68 u).
- Non finita: braccia-sempre-3199 parte B (scene fuori partita, oltre 8 minuti): quelle scene non usano le funzioni toccate. Non girati: gate completo, partita-vera, sentinelle.

## Giro 3468 · PO-3695 — In partita i giocatori si vedono sempre

- **Difetto** (dalla 7.999.791, giro 3397): un corpo restava spento finché il suo volto non era pronto. In partita non c'è il velo di caricamento e negli highlight la preparazione dei volti si ferma apposta (giro 2170): col primo highlight subito, o con la rete dei volti assente, sul prato restavano le sole ombre.
- **Misura** (partita del provino, file dei volti negati, 6 secondi): prima eroe disegnato 0 volte su 65 e altri corpi 0 su 130; dopo 64 su 64 e 130 su 130.
- **Correzione**: `_viso3397` (src/16) non si applica alla scena della partita (`scene.userData.partita3468`, src/12). Fuori partita la regola resta com'era.
- **Limite dichiarato**: finché il volto non è arrivato, in partita si può vedere per un po' quello del pacchetto. È la scelta fra quel viso e un giocatore invisibile.
- **Guardiano** `corpi-partita-3468` (rosso `__CPM_NO_G3468`): conta i disegni veri dei corpi, verde e rosso insieme.
- **Controllo riparato**: `abbraccio-gol-3429` guarda 40 secondi invece di 20; coi corpi sempre disegnati il banco è più lento e il compagno non faceva in tempo ad arrivare.
- **Girati**: corpi-partita-3468, abbraccio-gol-3429, volti-pronti-3396, viso-pacchetto-3397 sulle scene autografi, natale, presentazione (non l'elenco intero), mappa-unica, test:logic 81/0. **Non girati**: gate completo, partita-vera, sentinelle. Non provato sul telefono.

## Giro 3469 · PO-3696 — La mano del compagno arriva sulla spalla del marcatore

- **Difetto**: nel gruppo dopo il gol il compagno di lato, se un po' lontano, lasciava il braccio alla clip (giro 3008, oltre il 105% del braccio) e la mano restava a 30-40 cm dal marcatore. Dipende da dove sta il compagno: visto in parte delle partite di prova (gi64 seme 52, mano a 0,31 e 0,39 u), peso della presa 0,40-0,72.
- **Correzione** (src/12, `_cingi2676`): chi non arriva fra le scapole appoggia la mano sulla spalla vicina (`_porta3469`), e il polso si ferma fino a 10 cm prima, perché a toccarla è la mano (`_vicino3469`). Passaggio graduale con la distanza.
- **Misura** (gi0 seme 55, gi78 seme 51): peso della presa da 0,67 a 1; mano-spalla da 0,16-0,19 a 0,07 u. Su gi64 seme 52: da 0,31-0,39 a 0,06-0,09 u.
- **Guardiano** `abbraccio-portata-3469` (rosso `__CPM_NO_G3469`), 46 secondi.
- **Controllo riparato**: `abbraccio-gol-3429` ora gira a passo fisso (film-1700, ~25 s); a orologio, col banco carico, usciva «non giudicato». Se in una scena nessuno abbraccia passa al seme dopo (al massimo quattro). Il rosso cade se cade una delle due prove del verde.
- **Girati**: abbraccio-portata-3469, abbraccio-gol-3429, abbraccio-2676, abbraccio-1279, abbraccio-2112, vita-2677, pugni-2981, coro-2679, braccia-tese-3008, corpi-partita-3468, mappa-unica, test:logic 81/0. **Non girati**: gate completo, partita-vera, sentinelle. Non provato sul telefono.

## Giro 3470 · PO-3697 — in partita nessuno porta il viso del pacchetto
**Richiesta** (Antonio, 28/12): «Il viso del pacchetto deve comparire solo quando c'è la folla, può essere utilizzato per personaggi secondari in scene secondarie, altrimenti non deve mai comparire».
**Misura.** Rete normale: 23 volti pronti 0,4 s dopo i corpi. Rete lenta (3 s a file): circa 5 s, tutti mentre si vede il campo 2D. Senza i file dei volti: alla prima azione 10 su 23, tutti dopo circa 60 s.
**Correzione.** Chi aspetta il suo volto ne prende in prestito uno già pronto di un compagno di partita (mai quello dell'eroe), con la carnagione più vicina e il meno usato; quando arriva il suo, il prestito si toglie (`_presta3470`, `_rende3470`, src/16; chiamata dal ciclo della partita, src/12). Nessuna cottura in più: 40 ms in tutto sul banco per 19 corpi con le loro tre forme.
**Due difetti trovati prima della consegna.** 1) Il prestito girava dentro il disegno, quando i corpi piccoli hanno per un istante la forma leggera (giro 2232): il ritratto finiva sulla testa del pacchetto, viso mezzo scuro. Ora gira prima. 2) Le altre forme dello stesso corpo (lod) restavano con la testa del pacchetto: da lontano lo stesso mosaico. Lo ha trovato leggeri-2232, rosso 3 volte su 4 col ramo e verde 2 su 2 con la 793. Ora si vestono tutte insieme con lo stesso volto: verde 3 su 3.
**Guardiano** `viso-partita-3470` (verde e rosso insieme, guarda tutte le forme del corpo). Rosso `__CPM_NO_G3470`.
**Limiti.** Finché nessun volto è pronto non c'è niente da prestare. Senza rete due giocatori possono avere per un po' lo stesso viso. Da vicino ho guardato cinque visi per partita, gli altri li copre il conteggio. Non girati: gate completo, partita-vera, telefono.

## Giro 3471 · PO-3698 — dopo il gol nessuno resta in guardia e nessuno si pianta a gambe larghe
**Da dove viene.** Difetto visto nei film dell'abbraccio (giro 3469). **Misura** (film a passo fisso, gi64, seme 52): chi si sposta piano di lato suona il passo laterale intero con la cadenza già al minimo, piedi fino a 1,11 u l'uno dall'altro; il 30-43 % dei fotogrammi degli avversari dopo il gol è in posa di guardia, uno a 2,7 u da chi festeggia per tutta l'esultanza.
**Correzione** (src/12). Sotto il minimo di cadenza il passo laterale si accorcia (il resto del peso va alla posa ferma): piedi al massimo a 0,74 u e solo mentre si muove. Dal gol alla fine della scena la posa di guardia si spegne per i giocatori di movimento, i portieri restano com'erano.
**Guardiano** `gambe-festa-3471` (film vero, due bracci sulla stessa scena, fino a cinque semi per il rosso del passo). Rosso `__CPM_NO_G3471`.
**Limiti.** Una scena misurata (gi64) su cinque semi; non girati gate completo, partita-vera, telefono.

**Nota memoria (giri 3470-3471).** memoria-938 è rosso sul ramo (430 MB alla terza partita, limite 400) e uguale sulla 7.999.793 senza queste modifiche (432 MB): resta viva una scena per ogni partita giocata. Non dipende da questi giri.

## Giro 3472 · PO-3699 — dopo il gol nessuno passa davanti alla camera
**Difetto.** Subito dopo il gol un avversario attraversava l'inquadratura a tutto schermo e copriva chi esulta.
**Misura** (film a passo fisso, sette scene di gol per quattro semi, 28 in tutto): in gi64 seme 52 un avversario a 9 u/s passa a 2,2-2,4 u dall'obiettivo. **Causa.** La spinta del giro 1414 tiene gli avversari a 3,4 u dall'eroe, ma la camera della festa gli gira attorno anche più vicino.
**Correzione** (src/12, accanto al 1414). Chi si trova nel corridoio fra la camera (dov'è e dove sarà fra un terzo di secondo) e l'eroe si ferma sul bordo, dalla parte in cui sta. I compagni che corrono ad abbracciare girano al largo solo dall'obiettivo.
**Risultato.** Camera libera in tutte e 28 le scene (prima 14 corpi-fotogrammi addosso all'obiettivo).
**Guardiano** `festa-libera-3472`, rosso `__CPM_NO_G3472`. In `esultanza-avversari-1414` il braccio rosso spegne anche questa regola, che da sola copriva il suo difetto; soglie invariate.
**Limiti.** Il difetto grosso esce solo nel seme 52. Sullo stesso ramo memoria-938: 246 MB alla terza partita (793: 432), ma ancora rosso per il conteggio delle scene vive (3): lo cura il giro 3476. Non girati: gate completo, partita-vera, telefono.

## Giro 3529 · PO-3756 — nel colpo di testa il marcatore non copre l'eroe
**Censimento** (26 scene di gol, film a passo fisso): nel tiro l'eroe resta scoperto; nel colpo di testa no. In gi6 l'avversario sta sulla linea camera-eroe nel 52-79 % dei fotogrammi fra la salita e l'esultanza (semi 52 e 5).
**Causa.** Chi contrasta resta fermo 1,6 u dietro l'eroe e 0,57 u di lato; la camera girando se lo ritrova davanti quando il pallone è partito.
**Correzione** (src/12). Dal gesto all'esultanza l'avversario vicino all'eroe e sulla linea della camera si scosta fino a 1,1 u di lato, a non più di 1,8 u/s: è lo spostamento di chi salta.
**Risultato.** 0 % su entrambi i semi. **Guardiano** `testa-scoperta-3529`, rosso `__CPM_NO_G3529`.
**Rossi già sulla base.** testa-libera-2866: braccio verde a posto, braccio rosso cieco (testa64 a 0,65-0,71 u contro 0,5), uguale sul commit c48befa46.
**Limiti.** Solo esiti di gol; non girati gate completo, partita-vera, telefono.

## Giro 3530 · PO-3757 — anche dopo l'occasione sprecata nessuno resta in guardia
**Misura** (film a passo fisso, seme 52, 7 azioni fallite). In gi80 e gi6 (testa) 7-10 avversari su 10 restano accovacciati in guardia con il pallone fuori e l'eroe già disperato, fino a fine scena; nelle altre 1-5.
**Causa.** Il 3471 scioglieva la guardia solo dopo il gol.
**Correzione** (src/12, `_attesa32`): dal disappunto dell'eroe (`_mis2121`, legato alla scena) la guardia si scioglie nella posa ferma. Portieri invariati.
**Risultato.** Quota in guardia da 0,67 a 0. **Guardiano** `guardia-finita-3530`, rosso `__CPM_NO_G3530`.
**Lasciato com'è.** Nel duello di testa l'avversario salta quando il pallone è partito: lo prescrive la regola del giro 343 (l'intervento parte al contatto).
**Limiti.** Non girati gate completo, partita-vera, telefono.
**Ripristino del 3471.** Nell'unione della 7.999.795 le due chiamate di `_attesa32` hanno perso l'argomento dell'esultanza: gambe-festa-3471 era rosso su main (guardia dopo il gol 0,32-0,40). Ora la funzione legge `S._esu3530`, scritto accanto al blocco 3472: niente argomenti da perdere. Dopo: 0.

## Giro 3531 · PO-3758 — saltato l'uomo la camera resta dietro l'eroe
**Richiesta** (Antonio, 27/12): «non far vedere spesso il viso dell'eroe, cura le scene 3d».
**Misura** (film a passo fisso, seme 52, highlight normale). gi30: dopo il dribbling riuscito la camera supera l'eroe di 5-6 u e lo guarda in viso nel 56 % dei fotogrammi, porta fuori quadro. A fine corsa l'eroe supera il punto d'arrivo e torna indietro di 0,61-0,85 u, anche dopo un pallone recuperato (gi31, gi32).
**Correzione** (src/12). Il finale «uomo saltato» usa la vista da dietro verso la porta, come gli altri finali normali (nei momenti decisivi resta com'era; la punizione conquistata pure). `_supera3531`: se il punto d'arrivo è già alle spalle e vicino, l'eroe si ferma dov'è.
**Risultato.** Viso 0,56 → 0; passo indietro 0,85 → 0. **Guardiano** `dribbling-spalle-3531`, rosso `__CPM_NO_G3531`. `recupero-dietro-3158`: il braccio rosso spegne anche la regola nuova, soglie invariate.
**Rossi già su main 795.** contrasto-1978 (gi155 coperto 0,3) e recupero-viso-2783 (braccio rosso cieco), stessi numeri.
dribbling-226: gi18 riuscito (dribbling + assist) ha uno scatto di camera fuori dallo stacco, 5 prove su 7 qui e 6 su 7 su main: non viene da questo giro, si guarda nel 3532.
**Limiti.** dribbling-226 non finito in 580 s (25 esecuzioni verdi, una rossa: gi18; braccio rosso non girato). Non girati gate completo, partita-vera, telefono.

## Giro 3532 · PO-3759 — sul gol del compagno la camera non scatta
**Da dove.** dribbling-226, gi18 riuscito (dribbling + assist): «1 salto di camera fuori dagli stacchi», 6 prove su 7 anche su main 795.
**Causa misurata** (sentinella sulla posizione della camera). Nel blocco del giro 1807 (camera dietro il compagno), quando il tiro entra il soggetto diventa il pallone; la regola 2779 lo rende subito al compagno, ma solo oltre x 47,6, e il pallone tocca la linea a x 47,6 esatto. Per un fotogramma la camera parte verso un punto a 20 u, poi torna: 4,1-4,8 u di scatto. Dipende dal passo: a 50 ms per fotogramma (telefono lento) si vede, a 33 ms in questa scena non capita, a 17 ms vale 0,18 u.
**Correzione** (src/12): la regola 2779 vale da x 47.
**Risultato** (film a passo fisso, 50 ms): scatto 4,76 → 0,19 u. dribbling-226 su gi18: 2 su 2 verdi, zero salti.
**Guardiano** `gol-compagno-fermo-3532`, rosso `__CPM_NO_G3532`. Vicini verdi: gol-compagno-2779, compagno-1807, pallone-vista-2084, palo-compagno-2273, assist-fuori-2179, marcatore-rete-3155, dribbling-spalle-3531, mappa-unica, test:logic 81/0. Non girati: gate completo, partita-vera, telefono; dribbling-226 solo su gi18.

## Giro 3554 · PO-3781 — Gol subito dopo un intervento a vuoto: l'eroe resta di spalle, chi segna non sta addosso alla camera

- **Difetto** (film-1700, seme 61, highlight normali gi33, 44, 132, 134 con esito «goal_against»): dall'ingresso in rete il viso dell'eroe era verso la camera nel 91% dei fotogrammi in gi33 e nel 72% in gi132 (91% nel giro del guardiano). In gi33 il marcatore esultava a 1,4 u dall'obiettivo e copriva un quarto dell'immagine.
- **Causa**: dopo l'intervento l'eroe tornava al suo punto logico, verso il campo, e la corsa lo girava; la camera (giro 1708) era alle sue spalle rispetto alla porta, quindi lo prendeva in viso.
- **Correzione** (src/12, `_subito3554`, rosso `__CPM_NO_G3554`): se il punto logico e' verso il campo l'eroe non ci torna; si gira verso il pallone in rete; la camera sceglie il lato libero restando entro 0,3 rad (oltre 0,45 eroe, pallone e pali non stanno insieme su un telefono); il marcatore si sposta di lato fuori dal cono dell'obiettivo prima di esultare.
- **Dopo**: viso gi33 0%, gi132 9-10%, gi44 11%, gi134 22% (prima 10% e 21%: invariati); pallone e pali nel quadro in 16 scene su 16.
- **Guardiano** `gol-subito-spalle-3554` (~20 s), verde e rosso.
- **Vicini verdi**: gol-subito-1708, gol-subito-2121, perso-subito-3422, difesa-persa-1975, portiere-nostro-2036, anticipo-tuffo-2785, dribbling-spalle-3531, guardia-finita-3530, mappa-unica, test:logic 81/0.
- **Rosso gia' su main 795**: saltato-subito-2722 («verde null, rosso null»: non giudica nessuno dei due bracci).
- **Non girati**: gate completo, partita-vera, telefono.
- Prima e dopo: `/mnt/project-files/giri/braccia-1610/gol-subito-spalle-3554-prima-dopo.jpg`.

## Giro 3555 · PO-3782 — L'avversario ti salta: la camera passa subito alle spalle dell'eroe

- **Difetto** (film-1700, highlight normali, azione difensiva fallita): il finale partiva col riquadro dell'esito, 1,4 s dopo il sorpasso, e la camera girava di 120-170 gradi attorno all'eroe per prenderlo di fianco o in viso; dietro la tribuna, e in gi155 l'eroe finiva sul bordo da solo.
- **Correzione** (src/12, finale 1800, `_s55`, rosso `__CPM_NO_G3555`): appena il pallone supera l'eroe di 1,2 u la camera gira dietro di lui (fino a 3,6 rad/s), a 10,5 u, sguardo a meta' fra lui e chi scappa, con la nostra porta davanti. Esclusi i falli e i momenti che contano (li' resta il finale di prima).
- **Dopo**: attesa 0,13 s (prima 1,39); nell'ultima parte camera dietro l'eroe 100% dei fotogrammi in gi138 e gi155 (prima 34% e 0%).
- **Guardiano nuovo** `saltato-spalle-3555`, verde e rosso.
- **Guardiani riparati**, rossi gia' sulla 795: `saltato-subito-2722` (null in tutti e due i bracci: la partita vera non dava piu' quel contrasto) ora misura l'attesa fra sorpasso e finale su scene forzate; `saltato-fuga-2640` (rosso 0,38 contro 0,3) stessa misura e stesse soglie su scene forzate, rosso 0.
- **Vicini verdi**: difesa-persa-1975, saltato-prato-2491, coperto-2743, duello-davanti-2495, contrasto-perso-2761, recupero-dietro-3158, finale-gira-2972, duello-quadro-3119, gol-subito-1708, dribbling-spalle-3531, gol-subito-spalle-3554, mappa-unica, test:logic 81/0.
- **Non girati**: gate completo, partita-vera, telefono.
- **Visto e non toccato**: gi140 «Porta palla nell'angolo» fallita, il pallone e' fuori quadro per quattro quinti della scena.
- Prima e dopo: `/mnt/project-files/giri/braccia-1610/saltato-spalle-3555-prima-dopo.jpg`.

## Giro 3556 · PO-3783 — Chi porta palla non la passa
- Difetto (film gi140 «Porta palla nell'angolo», semi 7 e 61): pallone sullo schermo in un fotogramma su quattro, fino a 23 u dall'eroe.
- Causa: le azioni di sola conduzione (tipo `build`, premio recovery) cadevano nel ramo generico di `buildHLTimeline`: scarico 7 u indietro, terzo uomo, ritorno. L'eroe correva avanti senza pallone. Sei azioni: gi29/2, 60/2, 118/2, 123/0, 124/1, 140/0.
- Correzione: `_solo3556` (src/11) riconosce queste azioni; due tratti di corsa col pallone ai piedi (verso la bandierina se l'azione lo dice). Persa: contrasto già collaudato delle conduzioni (7.235, 3251). Riuscita: nessun arco (finiva sui piedi del difensore), porta avanti la guida 7.999.93, e la scritta arriva appena il pallone è suo.
- Scritte (src/05, src/15): «Letta alla perfezione / Intercetto netto» su un pallone tenuto, «Passaggio intercettato» su una conduzione persa: ora testi propri. «Riconquista e conserva» tiene quelli del recupero.
- Misure: distanza eroe-pallone in corsa da 19-22 u a 1-1,7 u; pallone sullo schermo, riuscita da 63-84% a 100%, fallita da 19-25% a 72-74% (poi se lo porta via l'avversario). Esiti e probabilità non cambiano.
- Guardiano `porta-palla-3556`, rosso `__CPM_NO_G3556`. Riparato `conduzione-70`: leggeva la pagina prima che l'esito comparisse, rosso anche sulla 795.
- Rosso già sulla 795: `conduzione` (1 scena su 5 con conduzione). Non giudicati (oltre 9 minuti sul banco): `finale-persa-1563`, `riserva-103`, `esiti-218`, `buildup-sync`. Non girati: gate completo, partita-vera, telefono.

## Giro 3557 · PO-3784 — Vicino alla nostra porta la camera non guarda più dall'alto
- Difetto (film gi33, 44, 134, 138, seme 7): alla scelta e per circa un secondo dopo si vedeva quasi solo prato; il gesto difensivo era ripreso da 10-11 u d'altezza, eroe alto 0,10 dello schermo.
- Causa: la curva ferma la camera a x -49; restano 12 u di distanza dall'eroe ma l'altezza è quella pensata per 20. Inclinazione 41-42 gradi, contro i 26-29 delle scene d'attacco.
- Correzione (src/12, prima dello spostamento della camera, rosso `__CPM_NO_G3557`): entro 17 u l'altezza segue la distanza. Sul banco delle situazioni (`?cpmtest=1` senza presentazione) non agisce.
- Dopo: 28-29 gradi, eroe 0,14 dello schermo (+35% in gi33 e gi44, +10% in gi134 e gi138), stadio visibile da subito; eroe sempre nel quadro. Scene d'attacco gi1, 14, 20, 30, 140, 161 invariate.
- Guardiano `camera-difesa-3557` (~15 s), verde e rosso. `duello-quadro-3119`: il suo braccio rosso ora spegne anche il 3557, che da solo teneva bassa la camera; soglie invariate.
- Vicini verdi: vinto-quadro-3421, giro-eroe-3401, duello-quadro-3119, coperto-2743, saltato-spalle-3555, contrasto-perso-2761, porta-palla-3556, contrasto-camera-1280, fuori-quadro-3256, contrasto-terra-3202, difesa-persa-1975, gol-subito-spalle-3554, saltato-subito-2722, dribbling-spalle-3531, mappa-unica, test:logic 81/0.
- Non girati: gate completo, partita-vera, telefono.
- Prima (sopra) e dopo (sotto): `/mnt/project-files/giri/braccia-1610/camera-difesa-3557-prima-dopo.jpg`.

## Giro 3558 · PO-3785 — Nessuno fa un giro su se stesso per voltarsi di poco
- Partenza: «falli, camera sul viso». Rivisti gi31, 137, 168: viso piccolo e di profilo, arbitro e avversario nel quadro; chi attraversa resta 0,3-0,7 s e non copre il duello. Nessuna modifica.
- Difetto (film gi138 fallita seme 61, gi30 riuscita seme 7): tre giocatori facevano 309-370 gradi quasi fermi sul posto per voltarsi di 10-35 gradi.
- Causa: l'angolo del corpo si somma a ogni voltata e non torna mai dentro un giro (letti fino a 24 radianti). La formula del verso più breve `((t-y+3π)%2π)-π`, usata in 46 punti, con y oltre circa due giri dà il verso lungo.
- Correzione (src/12, rosso `__CPM_NO_G3558`): l'angolo del corpo disegnato e quello del corpo guidato tornano dentro un giro. Il disegno è identico, cambia solo il numero. A gesto in corso solo oltre 6 rad.
- Dopo, stesse 12 scene: tre giravolte su tre sparite, angolo massimo 4,7 (prima 24,4). Restano voltate vere fino a 241 gradi (l'eroe che segue il pallone).
- Testimone: `__CPM_G96().corpi` porta anche il verso del corpo. Banco: `__CPM_OST3558` somma due giri a inizio esito.
- Guardiano `giravolta-3558` (~35 s), verde 0 e rosso 11-14 giravolte.
- Vicini verdi: camera-difesa-3557, dribbling-spalle-3531, fermi-guardano-2366, fiato-2121, finta-pallone-3486, gol-subito-spalle-3554, guardia-1683, spalle-2615, spazzato-riparte-3400, portiere-fluido-2268, braccia-portiere-2323, porta-palla-3556, saltato-spalle-3555, finisher-facing, scivolata-1996, aim-latch, squad-react, loco-directional, laterale-2613, mappa-unica, test:logic 81/0.
- Rosso non di questo giro: `inchiodati-2616`, seme 61, un compagno passa da 9,3 a 0 u/s in un fotogramma. Verde sulla 795; resta rosso spegnendo una a una 3529, 3530, 3531, 3532, 3554, 3556, 3557, 3558: arrivato con la 796. Si cura nel giro 3533.
- Non giudicato: `portiere-265` (tempo scaduto sul banco a metà del braccio rosso; il verde era a posto). Non girati: gate completo, partita-vera, telefono.

## Giro 3533 · PO-3760 — dopo il gol nessuno viene spostato di colpo
- **Difetto:** partita vera, seme 61, primo gol: un compagno fermo passava da 0 a 9,3 u/s e di nuovo a 0 in un fotogramma (31 cm). Non era una frenata, come sembrava dal controllo.
- **Causa:** il corridoio libero davanti alla camera della festa (giro 3472) spostava chi lo occupava fino a 14 u/s senza partenza né frenata.
- **Correzione** (`src/12`): velocità per corpo, sale di 140 u/s al secondo, cala di 90, e segue chi sta entrando nel corridoio da solo. Rosso `__CPM_NO_G3533`.
- **Misura:** inchiodati-2616 verde 0, rosso 3. Festa: camera libera su 994 fotogrammi, eroe coperto 16 su 1.686 (27 con la prima stesura senza il secondo termine, 14 con la spinta secca di prima).
- **Controllo:** inchiodati-2616, il braccio rosso spegne anche il 3533 e deve trovarne almeno 2.
- **Controlli riallineati alla 797:** giravolta-3558 (escluso l'eroe, che si gira davvero verso il pallone), saltato-spalle-3555 (braccio rosso giudicato su gi155).
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3569 · PO-3796 — dopo il gol subito nessuno resta in guardia
- **Difetto:** gi33 e gi44, seme 1: col pallone in rete i compagni restano accovacciati con le braccia avanti fino a fine scena.
- **Causa:** la fine dell'azione era riconosciuta dopo il gol (3471) e dopo l'occasione sprecata (3530), non dopo il gol subito.
- **Correzione** (`src/12`, `_attesa32`): da quando il pallone entra nella nostra porta (`_og3569`) si rialzano. Rosso `__CPM_NO_G3569`.
- **Misura** (guardiano `subito-guardia-3569`, 1.089 letture): in guardia 66 % prima, 0 % dopo.

## Giro 3570 · PO-3797 — gol subito: porta ed eroe al centro del quadro
- **Difetto:** gi44: traversa a 0,67 di quadro (visibile fino a 0,61, sotto il tabellino) e piedi dell'eroe a -0,12: sotto, solo prato.
- **Causa:** il limite sugli spalti del giro 1703, nato per i rigori, inclinava la camera in giu'.
- **Correzione** (`src/12`, blocco 1703): per il solo gol subito il riquadro {eroe, pallone, porta} si centra nella parte che resta visibile. Rosso `__CPM_NO_G3570`, guardiano `subito-quadro-3570`.
- **Misura:** gi44 traversa 0,67 → 0,26, piedi -0,12 → -0,51; gi33 traversa 0,42 → 0,19, piedi -0,25 → -0,49.
- **Controlli vicini verdi:** gol-subito-1708, gol-subito-spalle-3554, guardia-finita-3530, volo-1703, saltato-subito-2722, gambe-festa-3471, camera-difesa-3557, testa-prato-2493, squad-react, guardia-1683, mappa-unica, test:logic 81/0.
- **Non girati:** gate completo, partita-vera, telefono.
- **Segnalato:** quadro-tiro-1804 verde sul gioco, ma il suo braccio rosso (gi77 palo) da 8 fotogrammi contro 10 anche sulla 797 pulita: da ritarare a parte.

## Giro 3571 · PO-3798 — assist parato: vista la parata si torna su chi ha tirato
- **Difetto:** partita vera, seme 704, primo saliente (uno-due con HOWARD, parato): il tiratore esce dal quadro e la scena finisce su un altro compagno fermo, piccolo, col pallone sul bordo.
- **Causa:** dopo la parata lo sguardo sta a metà fra portiere e pallone fino a fine scena; il pallone lo porta via un difensore e la camera gli va dietro. (Prima ipotesi, soggetto cambiato, provata e scartata: il soggetto non cambiava.)
- **Correzione** (`src/12`, blocco 1807): 1,1 s dopo la respinta l'ottica si riapre su tiratore e porta. Solo negli highlight normali; nei momenti che contano resta la regola 3159. Rosso `__CPM_NO_G3571`.
- **Misura** (guardiano `parata-tiratore-3571`, ultimi 30 fotogrammi): tiratore nel quadro 0 % prima, 100 % dopo; parata visibile al 100 % in tutti e due.
- **Vicini verdi:** parato-porta-3159, compagno-1807, palo-compagno-2273, pallone-vista-2084, tiro-compagno-2721, cross-area-1281, gol-compagno-2779, gol-compagno-fermo-3532, assist-fuori-2179 (gli ultimi tre sulla stesura prima dell'ultimo ritocco, che restringe la regola), mappa-unica, test:logic 81/0.
- **Provato e ritirato:** centrare il quadro anche nel secondo dopo il tiro fallito: l'eroe scendeva e risaliva di 0,2 di quadro in mezzo secondo.
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3572 · PO-3799 — in trasferta il riquadro dopo l'azione rovesciava il risultato

- **Sintomo.** Finita l'azione, mentre la partita riprende, compare un riquadro coi dati della gara. Fuori casa, dopo un gol nostro, diceva «FC Tyneside 1 - 0 FC Merseyside» col tabellone a 0-1.
- **Causa.** `score.home` e `possession` sono della squadra del protagonista, non di chi gioca in casa; `schedeAttesa241` li abbinava ai nomi casa/ospiti. Inoltre il possesso era quello interno che guida il ritmo (80%), non quello delle statistiche (54%).
- **Correzione** (`src/15`): in trasferta i numeri si scambiano; il possesso si legge dal tabellino del motore. Rosso `__CPM_NO_G3572`.
- **Guardiano** `risultato-attesa-3572` (40 s): verde 0-1 e 54% come sullo schermo, rosso 1-0 e 80%.
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3573 · PO-3800 — «Si riparte dal centro» copriva Statistiche e Pagelle

- **Sintomo.** Dopo un gol, alla ripresa, la scritta partiva sopra le due linguette (rettangolo 140-173 contro 143-189 a 412x915) e saliva di 60 px sui numeri della partita.
- **Correzione** (`src/15`, `sotto3573`): in gioco fluido la scritta parte 68 px sotto le linguette, misurate sul posto (aperte sono piu' alte). Negli highlight non cambia nulla. Rosso `__CPM_NO_G3573`.
- **Guardiano** `pillola-linguette-3573`: verde 68 px sotto, rosso 49 px sopra il bordo. Foto `riparte-3573-prima-dopo.jpg`.
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3599 · PO-3826 — davanti all'eroe sta il difensore che la scritta nomina

- **Sintomo** (partita intera, seme 731, 52'): la scritta dice «Duello sulla fascia con PEARCE!», davanti all'eroe c'e' ROSS e Pearce sta a 12 m.
- **Causa misurata**: `_sw219` (due avversari che si scambiano il posto) dice «il corpo i usa il bersaglio di j»; la marcatura (`marca143`) si applicava al bersaglio e finiva quindi sull'altro corpo della coppia.
- **Correzione** (`src/12`, `_i143`): la marcatura si applica al corpo del difensore nominato. Rosso `__CPM_NO_G3599`.
- **Misura** (6 partite, 31 scene col difensore nominato): scene in cui un altro avversario e' piu' vicino del nominato 8 → 6; i casi netti nati dallo scambio (es. 11,1 m contro 1,2 m) sono spariti.
- **Resta**: 736 al 61' (nominato a 6,5 m, un altro a 2,6) e altri scarti di 0,1-3 m, quasi tutti senza scambio; non indagati.
- **Controllo**: `marcatore-nominato-3599` (verde 5 scene con lo scambio, nessuna lontana; rosso 2 su 4). Vicini verdi: marcatore-2747, duello-quadro-3119, saltato-spalle-3555, dribbling-spalle-3531, giravolta-3558, portatore-286 (solo braccio verde, 9 casi), mappa-unica, test:logic 81/0. `pressing-143`: un rosso alla prima corsa (5,08 m), poi verde 6 volte su 6 con gli stessi numeri della 797.
- Non girati: gate completo, partita-vera, telefono.

## Giro 3601 · PO-3828 — Nello spogliatoio i compagni sono svegli, non afflitti

Antonio 29/12: «I giocatori nello spogliatoio sembrano afflitti che pregano».

- **Causa.** Tutti i seduti avevano la stessa clip: busto uguale (8-9 gradi) e sguardo a terra di 32-34 gradi, anche durante l'applauso, con le mani giunte davanti al petto.
- **Correzione** (`Spogliatoio854`, src/16, rosso `__CPM_NO_G3601`): busti diversi fra loro (1,6-24 gradi), testa verso il vicino, poi verso chi parla, poi verso l'eroe che si alza; uno solo chino a sistemarsi il calzettone; durante l'applauso uno ascolta e gli altri battono; il mister guarda la squadra. Nella sconfitta le teste restano basse.
- **Colore dei visi.** A testa alta la luce schiariva i visi (`SU3601`): distanza dal ritratto mediana da 10,1 a 6, massima da 11,6 a 9,6. Il testimone dei visi inquadrava mento e gola a testa alzata: ora usa la direzione vera del viso.
- **Guardiano** `spogliatoio-svegli-3601` (club, capitano, cerchio, Nazionale, fascia, sconfitta; verde e rosso).
- **Rossi già presenti prima:** visi-spogliatoio-2939 (compagni non inquadrati), braccia-vita-2570 (gomito di lei a 4,7 s, scena che cambia a ogni prova).
- **Non girati:** gate completo, partita-vera, prova sul telefono.

## Giro 3600 · PO-3827 — Dopo un'azione sbagliata l'eroe non finisce di viso

Antonio 26/12: «non far vedere spesso il viso dell'eroe».

- **Misura.** 191 scene forzate, esito sbagliato, highlight normale: viso verso la camera per oltre il 30% degli ultimi 2,5 s in 53 scene; dopo la correzione in 6 (dribbling persi con rincorsa e due contrasti, dove il movimento è quello del gioco).
- **Cause.** Finita la giocata l'eroe tornava al suo punto e si girava; nel fallo la camera gli girava davanti.
- **Correzione** (src/12, rosso `__CPM_NO_G3600`): `_errore3600` e `_supera3531` lo fermano dov'è arrivato; da fermo si volta verso la porta mancata; `O9.f60` tiene la camera alle spalle nel fallo. Nei momenti che contano resta com'era.
- **Guardiano** `errore-spalle-3600` (cinque scene, uguale in quattro prove). **Riparato** `finta-persa-2720`: non trovava più la sua scena già prima, ora la scena è forzata.
- **Rossi:** eroe-gambe-1029 già prima (1,1 s sulla base, 1,8 s qui: oscilla con le scene estratte). giravolta-3558 rosso 2 volte su circa 20, solo col banco carico (gi33, avversario 21, 311 gradi); in 36 altre letture della stessa scena non si è ripetuto, quindi la causa non è trovata. Ora il controllo stampa la traccia dell'angolo quando succede.
- **Non girati:** gate completo, partita-vera, prova sul telefono.

## Giro 3602 · PO-3829 — eroe-gambe-1029 contava il calcio appena finito come «gambe che si muovono da fermo»
Solo controllo. Ora si giudicano soltanto i fotogrammi in cui il gesto (dribbling o disappunto) pesa oltre 0,8 per almeno 0,6 s. Verde 0,0 s, rosso 7,0 s. Il gioco non cambia.

## Giro 3603 · PO-3830 — Dribbling perso: l'eroe si vede da dietro anche quando gli portano via il pallone
Visto in partita vera (seme 902, primo saliente, «Finta e cambio di passo»): eroe e avversario correvano verso l'obiettivo e per gli ultimi 3 secondi si vedeva l'eroe di viso. Era rimasto fuori dal giro 3555, che valeva solo per le scene difensive.
Ora (`_d03` in src/12, rosso `__CPM_NO_G3603`) negli highlight normali la camera passa alle sue spalle, verso la nostra porta, col pallone e chi l'ha preso nel quadro. I momenti che contano restano com'erano.
Quota di fotogrammi col viso verso la camera negli ultimi 2,5 s (gi30 e gi150, semi 7, 23, 61): prima da 0,39 a 0,82, dopo da 0,00 a 0,37. Quello che resta è l'eroe che si gira a rincorrere il pallone. Le altre sei scene di dribbling erano già a posto e non cambiano.
Guardiano `dribbling-perso-3603` verde e rosso.
Controlli vecchi riparati, tutti con il rosso tornato a separare; i tre difetti dei controlli non dipendono da questo giro (la regola nuova agisce solo sul dribbling perso): `finale-gira-2972` (la porta conta se si vede almeno un palo; era rosso già prima di questo giro, e il rosso era in parte vero: vedi sotto), `recupero-dietro-3158` (scena forzata gi168 al posto della partita col seme 414), `saltato-fuga-2640` (gi130, semi 61 e 7, secondo peggiore degli ultimi quattro).
`duello-davanti-2495` è stato rosso una volta su quattro sul ramo e verde nell'unica prova sul codice precedente: lavora sui momenti che contano, che questo giro non tocca. Causa della prova rossa non trovata.
Non girati: gate completo, partita-vera, telefono.

Anche, dopo un pallone rubato (gi168, momento che conta): la camera dietro l'eroe a volte restava di sbieco a 0,4 rad e la porta usciva dal quadro. Ora, quando il posto dietro di lui si libera, ci si rimette come già fa il finale del giro 3555. Questa parte è controllata da `finale-gira-2972` (3 prove su 3 verdi, prima 0 su 4 sulla 803 unita).
Unione con la 803: rifatti tutti i controlli dei miei giri recenti, verdi; `dribbling-perso-3603` una volta «non giudicato» per memoria finita sul banco, poi verde 4 su 4.

## Giro 3640 · PO-3867 — Pallone vinto e dato a un compagno: nel finale si vedono insieme eroe e pallone
- **Difetto misurato** (partita vera seme 903, primo highlight, «Intercetto netto: palla nostra»): il pallone andava al compagno 14 u di lato e per tutto l'esito si vedeva solo l'eroe che corre senza pallone. Banco, seme 7, sei azioni difensive riuscite: pallone nel quadro nel 42-62% degli ultimi 60 fotogrammi (gi189 mai).
- **Causa**: nel finale «dietro l'eroe» (`_g06`, src/12) la camera guardava verso la porta avversaria e teneva conto del pallone solo se era alle spalle dell'eroe, mai di lato.
- **Correzione**: la camera gira del minimo che tiene il pallone vicino all'eroe nel quadro (ricerca su 49 posizioni, con un costo per chi cambia lato e per chi finisce davanti al viso), arretra quando il compagno sta dalla sua parte e lo sguardo si divide fra i due senza portare l'eroe oltre il 55% del semiquadro.
- **Dopo**: su 24 scene (sei azioni, semi 7, 11, 23, 61) pallone nel quadro fra il 95 e il 100% in 23, 69% in una (gi189 seme 61, prima 0%); eroe sempre dentro; viso dell'eroe al massimo il 21% del tempo (prima fino al 41%).
- **Guardiano**: `npm run recupero-pallone-3640` (rosso `__CPM_NO_G3640`). Nei bracci rossi di anticipo-riparte-3293 e vinto-quadro-3421 si spegne anche il 3640, che da solo copre quei difetti; soglie non toccate.
- **Non girati**: gate completo, partita-vera, telefono. vinto-quadro-3421 a banco carico puo' uscire «non giudicato» (scena con due versioni secondo il carico, gia' scritto nel guardiano): da solo e' verde 3 su 3.

## Giro 3641 · PO-3868 — Il gol su rigore o su punizione diretta non ha un assist
- **Difetto misurato** (banco gi5, rigore segnato): il cartello del gol scriveva «Assist Hughes». Lo stesso su gi13 e gi161 (punizioni dirette).
- **Causa** (src/15, `handleAction`): su ogni gol dell'eroe un compagno usciva a sorte come autore dell'assist nel 66% dei casi, senza guardare da che azione nasce il gol. Il nome finiva anche in cronaca, nei momenti chiave e nello storico della partita.
- **Correzione**: se l'eroe calcia da fermo (rigore, punizione, pallone fermo) nessun assist. Sui gol su azione resta tutto com'era. I salvataggi vecchi non si toccano.
- **Guardiano**: `npm run rigore-senza-assist-3641` (30 s; rosso `__CPM_NO_G3641`: assist su tre scene da fermo su tre).
- **Non girati**: gate completo, partita-vera; assist-nome-98 non finito entro 9 minuti (nessun rosso fino a li').

## Giro 3642 · PO-3869 — Un nero solo nel cross col dribbling
- Difetto (partita vera seme 904 hl 1, «Cross a rientrare»): schermo nero sull'esito e un altro 1,2 s dopo, a metà del dribbling. Su 167 azioni riuscite (seme 7) succede in 8.
- Causa: il dribbling lì è il secondo tratto del copione; l'uomo del duello si sceglieva solo in quel momento, a 8-17 u, e il giro 1491 chiedeva uno stacco per spostarlo.
- Correzione (src/12, prima della scelta del duello 226): se il nero dell'esito è ancora vivo, l'uomo si sceglie subito e si mette dove l'eroe porterà palla. Senza un nero vivo tutto resta com'era. Rosso `__CPM_NO_G3642`.
- Guardiano `un-nero-3642`: verde 0 neri in più, uomo a 3,1-4,6 u all'inizio e poi sotto 1 u; rosso 6 neri. ~35 s.
- Verdi: finta-resta-3298, saltato-1288, dribbling-spalle-3531, cross-camera-1261, cross-lungo-3028, cross-incontro-3581, velo-nero-2372, cross-vuoto-2782, partenze-2209, scatti-2212, cross-finale-1802, mappa-unica, test:logic 81/0. dribbling-suo-3294 verde da solo tre volte, braccio rosso cieco con quattro browser insieme.
- Rosso anche senza la modifica: cross-corsa-3203 (gi165, seconda azione).
- Resta voluto lo stacco quando il cross arriva al compagno che conclude. Non girati: gate completo, partita-vera, dribbling-226, telefono.

## Giro 3643 · PO-3870 — Nello scambio col compagno il pallone resta sullo schermo
- **Difetto:** nelle azioni riuscite con lo scambio (appoggio e ritorno) il pallone usciva dallo schermo anche per più di un secondo. Censimento: 167 azioni riuscite, circa dieci colpite.
- **Causa misurata:** il compagno che deve toccare il pallone era 20-30 u dietro il punto previsto dal copione (gi37: copione x 36, corpo x 9,5), quindi il pallone andava dietro la camera.
- **Correzione (src/12):** mentre lo stacco è tutto nero (`_nero43`) i compagni che toccano il pallone, se lontani più di 4 u, vanno al loro punto di partenza, senza entrare in altri corpi. Anche lo spostamento dell'avversario del 3642 ora avviene solo a nero pieno. Esclusi: azioni fallite, difensive, cross da fascia (364).
- **Misura (12 scene):** pallone fuori dallo schermo 0,85 → 0,14 negli scambi col tiro, 0,27 → 0,18 nei filtranti; il resto cade quasi tutto dentro lo stacco nero.
- **Guardiano:** `npm run scambio-quadro-3643`, verde 0,01 · rosso (`__CPM_NO_G3643`) 0,30-0,33 su cinque scene. La soglia del rosso è stata fissata a 0,20 dopo la misura (la prima ipotesi, 0,45, veniva da un altro ordine delle scene).
- **Riparato:** scambio-indietro-2742 (giudica la camera col pallone lontano: ora spegne il 3643 nei due bracci).
- **Rossi già prima di questo giro (rifatti sulla base bd8542f44):** ricevente-2532 e frenata-2210 (braccio rosso cieco), passaggio-1893 (gi120, gi22 senza gesto), area-1894 (gi29). compagno-cede-3402: rosso una volta, verde rifatto.
- **Giri recenti:** 23 controlli verdi. finta-resta-3298 e partenze-2209 rossi due volte su due qui e rossi anche sulla base (finta-resta-3298 era verde al giro 3642: instabile). cross-corsa-3203 (gi165) ancora rosso: il braccio rosso non separa, come prima.
- **Non girati:** gate completo, partita-vera, prova sul telefono.
- **Foto:** `scambio-3643-prima-dopo.jpg`.

## Giro 3644 · PO-3871 — Chi viene scostato muove le gambe; controllo delle finte stabile
- **Partenze, difetto vero:** negli highlight le regole che tolgono un corpo dalla linea del tiro, dalla camera o dall'eroe spostano il corpo disegnato, ma la velocità delle gambe leggeva solo il punto logico, fermo. Misurato (seme 1, primo highlight, un marcatore): 1 u di lato in 0,2 s, fino a 9 u/s, con le gambe a 0,8 u/s.
- **Correzione (src/12):** la stima della velocità delle gambe somma il passo di quello scarto (`_s3644`) e sale più in fretta. La direzione del corpo resta quella di prima: sommarla anche lì faceva girare un giocatore di 280 gradi (giravolta-3558).
- **Misura (partenze-2209, velocità delle gambe / velocità vera):** prima 0,63-0,73, ora 0,78 col primo passo e 0,83 nella versione finale (soglia 0,78). Con `__CPM_NO_G3644` torna 0,71 e il controllo è rosso (`CPM_ROSSO3644=1`). Ora gira due film alla volta: quattro finivano la memoria.
- **Finte, difetto del controllo:** finta-resta-3298 a orologio trovava lo scambio da saltare una volta sì e una no. Ora la prova è a passo fisso: verde 31 fotogrammi di finta, rosso 0, tre volte su tre.
- **Verdi:** scatti-2212, gambe-2208, gambe-scatto-2687, gambe-1821, gambe-festa-3471, passi-1718, piedi-a-terra-1716, giravolta-3558, un-nero-3642, scambio-quadro-3643, marcatore-nominato-3599. Partite vere semi 1 e 1015 guardate.
- **Rossi già prima:** frenata-2210 (il braccio rosso trova 2 arresti, verde 0). passi-rasoterra-1568 «non giudicato» (meno di cinque passaggi corti), uguale sulla base.
- **Non girati:** gate completo, partita-vera, prova sul telefono.

## Giro 3680 · PO-3907 — I controlli che non vedevano più il loro difetto

Solo prove automatiche: nessun file del gioco è cambiato. Otto controlli erano rossi, o verdi senza provare niente, perché le scene su cui guardavano erano cambiate.

| Controllo | Cosa non andava | Adesso |
|---|---|---|
| frenata-2210 | il rosso non produceva più frenate secche | scene nuove; verde 0, rosso 4 frenate in 3 scene (tre volte su tre) |
| passaggio-1893 | guardava passaggi falliti, dove nessun compagno passa più (0 su 96 azioni) | azioni riuscite 25, 94, 165: verde 3 su 3 col piede a 0,14 u al massimo, rosso 0 su 3 |
| passi-rasoterra-1568 | «non giudicato», meno di 5 passaggi corti | 8 passaggi; girato a passo fisso (a orologio, col computer carico, ne vedeva 3 su 8); verde massimo 0,30 u, rosso 8 su 8 a 1,22 u |
| area-1894 | spegneva il 3169 e trovava un tiro da 37 u che in partita non esiste | gioco com'è; verde 8,6 u in 3 scene, rosso 2 scene oltre 25 u |
| ricevente-2532 | il solo 2532 spento non cambia più il ricevente (18 partite vere, nessuno diverso) | il rosso spegne anche la scelta del motore: il passaggio va a un altro |
| cross-corsa-3203 | gi165 non separava | gi148 azione 0: 26,1 contro 14,4 u/s |
| risultato-attesa-3572 | la striscia nuova scrive il possesso «54% – 46%», cercava «54% · 46%» | legge tutte e due le forme; verde e rosso giusti |
| finta-resta-3298 | già riscritto col giro 3644 | verde tre volte su tre |

Censimenti fatti per arrivarci: 119 assist riusciti sul banco; 12 partite vere intere con politica «assist» (24 gol: 23 partono da meno di 18 u, uno da 26,6 u).
Falso allarme, da non inseguire di nuovo: sul banco con l'esito forzato su «riuscito» un assist che il motore ha deciso non riuscito diventa «occasione» (testo «mischia» o «il compagno non conclude», eroe fuori quadro nel «dai e vai»). In partita quell'esito non esiste: o è gol, o è «assist servito, parato».
Limite: area-1894 dipende dalle scene giocate prima (14 e 15 aprono la lista); a scena fredda si conclude da 21-26 u.
Aperto (giro 3681): festa-libera-3472 rosso circa una volta su quattro. È un difetto vero e raro: un compagno passa a 1,8 u dalla camera per 7 fotogrammi durante l'esultanza.

## Giro 3681 · PO-3908 — Dopo il gol nessuno passa davanti alla camera fino alla fine della scena

Trovato ripetendo festa-libera-3472, rosso circa una volta su tre: un compagno in corsa a 10 u/s tagliava l'immagine a 1,7-2,9 u dall'obiettivo (gi64, seme 52).

Cause misurate: 1) la regola che tiene libera la camera (3472) si spegneva col salto dell'eroe (8,7 s), ma l'esito dura fino a 12 s; 2) per i compagni valeva solo fino a 3 u dall'eroe, cioè nell'ultimo metro quando la camera è vicina; 3) finita l'esultanza ripartiva il largo-eroe (3255, ramo 3648 dei colpi di testa), che spingeva via a 6 u/s i compagni appena abbracciati.

Correzione (src/12, rosso `__CPM_NO_G3681`): la regola vale fino alla fine dell'esito e fino a 0,3 u dall'eroe quando il salto è finito; chi corre verso il quadro si scosta prima di entrarci (0,14 s di anticipo); finita l'esultanza (`_coda3681`) i compagni tornano al loro posto a 3,2 u/s e il largo-eroe non riparte.

Misura: con la forma finale 25 passate su 26 a zero, una con un solo fotogramma; prima fino a 8 fotogrammi. Il controllo ora non conta chi sta sotto il quadro (camera a 4,6 u d'altezza) e stampa chi passa. Prima e dopo: festa-3681-prima-dopo.jpg.
Riparato anche largo-eroe-3255 (il rosso spegne 3647 e 3402, che da soli tenevano i compagni a 0,88 u).
Aperti: abbraccio-raccordo-2688 ha il braccio rosso cieco anche col 3681 spento (il verde è a zero); festa-882 supera 280 s e non è giudicata.

## Giro 3682 · PO-3909 — Il controllo sull'abbraccio torna a vedere il difetto (solo prove)

abbraccio-raccordo-2688 aveva il braccio rosso cieco: la rincorsa della punizione (3211) spostava i tempi della festa e nascondeva lo scatto. Il braccio rosso ora spegne anche `__CPM_NO_G3211`; soglie uguali, due film alla volta invece di tre (memoria). Verde 0/0, rosso 1 e 3.
Riparato anche frenata-2210, instabile (rosso cieco una volta su tre): censite 76 scene, cambiate quattro, soglie uguali, verde quattro volte su quattro (rosso 5-6 arresti in 5 scene).

## Giro 3683 · PO-3910 — Nel dribbling e sul tiro nessun difensore scatta da un punto all'altro

Misura (36 scene forzate, seme 52): 7 salti di 0,6-1,4 u in un fotogramma. Due cause: 1) la guida del difensore nel duello correva a 13 u/s fissi e si fermava di colpo sul punto; 2) il limite finale scambiava per uno stacco di scena un corpo rimasto indietro e lo portava subito a destinazione.
Correzione (src/12, rosso `__CPM_NO_G3683`): la guida frena con la distanza, segue la velocità del punto e cambia velocità al massimo di 120 u/s²; il corpo in ritardo rincorre frenando (massimo 14 u/s) e si salta solo se è saltato anche il punto logico.
Misura dopo: 0 salti su 36 scene. Guardiano duello-frenata-3683 (verde 0, rosso 3).

## Giro 3684 · PO-3911 — Chi corre ad abbracciare l'eroe si gira in modo graduale

Misura (14 gol, semi 52 e 7): 5 scatti da 73 a 140 gradi in un fotogramma, perché tre regole scrivevano a turno il verso del corpo. Ora una sola (`_gira3684`, src/12, rosso `__CPM_NO_G3684`), a velocità limitata; chi abbraccia non è più girato verso la direzione di corsa.
Misura dopo: 0 scatti. Guardiano abbraccio-giro-3684 (verde 0, rosso 3-5).
Rigiocate anche 18 partite intere: nessuna camera che salta, nessuno che si gira di colpo. Il pallone che sparisce dietro la porta sul tiro alto è voluto (lo prende il pubblico, giro 1624).
Non girati: gate completo, partita-vera, telefono.

## Giro 3731 · PO-3958 — Dopo un tiro parato porta, portiere, eroe e pallone restano nello stesso quadro

Visto in partite vere (semi 401 e 403) e misurato su 16 tiri parati al banco: l'eroe stava al centro esatto, la porta era tagliata in 9 casi e il pallone fuori dallo schermo in 11, fino a fine scena.
Correzione (src/12, blocco del finale 1800, rosso `__CPM_NO_G3731`): la camera resta dietro l'eroe ma gira (al massimo 0,6 rad) e arretra (fino a 4 u) del minimo che fa stare insieme eroe, pali e pallone; lo sguardo sta in mezzo a loro, prima i pali e poi il pallone, con l'eroe mai oltre 0,6 del semiquadro. Se il pallone è troppo lontano restano eroe e porta. Vale per tiro, testa, punizione e rigore falliti.
Misura dopo: porta intera in tutte le scene di tiro del guardiano, pallone dentro in 5 su 6. Guardiano parata-quadro-3731.

## Giro 3732 · PO-3959 — dopo il gol la camera si avvicina all'eroe senza scatto
- **Visto** in partita vera (seme 423, highlight 6, gol di testa): la camera era a 33 u dall'eroe, il conto della distanza cominciava da 16 (tetto fisso) e i 17 u mancanti li faceva in tre decimi, con punte di 116 u al secondo.
- **Corretto** in `src/12` (camera dell'esultanza da solo, giri 1413/1700): il conto parte dalla distanza vera, si avvicina al piu' a 36 u/s e da lontano gira piu' piano. Stessa partita: punta 68 u/s. Rosso `__CPM_NO_G3732`.
- **Guardiano** `avvicino-3732` (sei gol, camera messa a 33 u nei due bracci): verde 37-46 u/s, rosso 74-87.
- **Riparato** `sopra-i-corpi-2204`, gia' rosso sulla base: in una scena un avversario che cammina passava davanti per un fotogramma a camera arrivata. Cambiata la scena, soglie uguali.
- **Guardato e lasciato**: il pallone che cambia posto all'inizio dell'azione (167 highlight): succede sotto lo stacco nero o col campo 2D ancora sullo schermo, non si vede.

## Giro 3733 · PO-3960 — duello perso: la camera passa dietro l'eroe senza frustata
- **Misurato** (partite vere semi 421-424): mezzo giro in 0,6 s, lo sguardo a 232-283 gradi al secondo.
- **Corretto** in `src/12` (finale 1800, ramo `_g55`): parte un decimo prima, appena il pallone e' dell'altro, e gira al piu' a 2,7 rad/s invece di 3,6. Stesse partite: 167-207 gradi/s, pallone fuori quadro da 13 a 7 fotogrammi. Rosso `__CPM_NO_G3733`.
- **Guardiano** `duello-giro-3733` (cinque scene): verde 156-209 gradi/s, rosso 216-276; pallone fuori 11 fotogrammi contro 32.
- **Limite**: in gi155 il pallone resta fuori 0,3 s contro 0,1 di prima. Sul gol subito la camera gira ancora in fretta: e' voluto (giro 1708), deve arrivare prima del pallone.

## Giro 3734 · PO-3961 — passaggio intercettato, si vede chi porta via il pallone
- VISTO in partita vera (seme 428 hl 2, filtrante): l'avversario usciva a sinistra col pallone, la camera girava a destra e per circa 2 s restava l'eroe nel prato vuoto. Banco (gi60, 26, 57, 24): pallone fuori dal quadro in tutto l'ultimo secondo.
- FATTO (src/12, `_i34`, rosso `__CPM_NO_G3734`): su passaggio e cross intercettati la camera cerca la rotazione piu' piccola che tiene eroe e pallone insieme (ricerca del giro 3640), guardando dove sara' il pallone fra 0,6 s; arretra fino a 5 u se i due si allargano e non mette il pallone proprio dietro l'eroe.
- Conseguenza: in queste scene la porta puo' uscire dal quadro. intercetto-porta-2970 e finale-gira-2972 misurano la loro regola con la 3734 spenta in tutti e due i bracci; il quadro nuovo lo giudica intercetto-quadro-3734.
- Guardiano intercetto-quadro-3734: verde 0,96-1,00, rosso 0,08-0,40.
- Ritocco al 3733 (duello perso, stesso interruttore): lo sguardo segue prima e di piu' il pallone durante il giro; duello-giro-3733 usciva rosso a tratti (38-40 fotogrammi col pallone fuori), ora 3 su 3 verde (26-32). Resta circa un terzo di secondo col pallone oltre il bordo in due scene.
- NON GIRATI: gate completo, partita-vera, telefono; cross-area-1281 oltre il tempo (290 s).
- Dopo l'unione con main: festa-libera-3472 (1-4 fotogrammi) e recupero-pallone-3640 (una scena a 0,63-0,68) escono rossi a tratti; rifatti sulla versione prima del 3734 fanno lo stesso (2 rossi su 3 ciascuno). Si riparano col 3735.

## Giro 3735 · PO-3962 — due controlli rossi a tratti: un difetto vero e la causa comune
- CAUSA COMUNE (banco): film-1700 guidava l'orologio partendo dall'ora vera del caricamento, quindi la stessa scena forzata cambiava da un giro all'altro. Ora `CPM_CASO=1,2,3…` fa partire l'orologio sempre dalla stessa ora (ogni numero una partenza diversa): otto prove su otto identiche. E' a richiesta, chi non lo usa resta com'era. Lo usano recupero-pallone-3640, intercetto-quadro-3734, duello-giro-3733, festa-libera-3472, dribbling-perso-3603.
- DIFETTO VERO (src/12, rosso `__CPM_NO_G3735`): pallone vinto e dato a un compagno che cambia lato, la camera lo inseguiva in ritardo. Ora guarda anche dove sara' fra mezzo secondo e arretra mentre cambia lato. Otto partenze per sei scene, fotogrammi col pallone fuori nell'ultimo secondo e mezzo-due: 61 contro 117, caso peggiore 15 contro 22. Terzo braccio in recupero-pallone-3640 (gi35: 0,98 contro 0,68).
- Duello perso (3733, stesso interruttore): lo sguardo parte prima della camera; verde con tre partenze diverse, resta fino a 0,2 s col pallone oltre il bordo in due scene.
- festa-libera-3472: i 1-4 fotogrammi rossi erano la camera in arrivo a 40 u/s che incrocia un avversario fermo per 0,03-0,07 s. Il criterio e' CAMBIATO: ora servono tre fotogrammi di fila per «coperto» e due per «addosso»; il rosso resta a 7-37 e 3-12.
- Provata e scartata: scostare prima gli avversari durante l'arrivo della camera (non migliorava).
- NON GIRATI: gate completo, partita-vera, telefono.

## Giro 3746 · PO-3973 — Prima della scelta l'eroe non è più minuscolo quando il pallone è largo

- **Difetto.** In partita vera, su «Il cross di … arriva alto in area!», per 3-4 secondi prima della scelta si vedeva un prato quasi vuoto con l'eroe alto il 3,5% dello schermo (semi 421, 423, 433; altre 5 scene su 51 nelle partite già registrate).
- **Causa misurata.** Il pallone sta 10-11 u di lato. La rete che tiene il pallone nel quadro sa solo arretrare lungo l'asse della camera, e la portava a 48-62 u dall'eroe.
- **Correzione** (src/12, prima di quella rete; rosso `__CPM_NO_G3746`). Solo prima della scelta, e solo quando la rete arretrerebbe di oltre 6 u: lo sguardo va a metà fra eroe e pallone e la camera gira al massimo di 35 gradi attorno all'eroe, scegliendo la posizione che arretra meno e che, se si può, tiene anche la porta. La scelta si fa una volta e si rifà solo se eroe o pallone si spostano di oltre 1,5 u.
- **Misure.** Partite vere: 0,033 → 0,056 (seme 423) e 0,041 → 0,056 (seme 433), pallone sempre dentro. Le 191 scene forzate (127 giudicabili nei due bracci): nessuna perde il pallone o l'eroe; due sono più piccole di 0,004-0,006 (gi39, gi42), una ventina più grandi.
- **Guardiano** `npm run lettura-vicina-3746` (due partite vere, verde e rosso, ~1 min), riga di src/12.
- **Non finiti in 280 s:** ricevente-424, inquadra-273, linee-61, fasce-364 (braccio verde a posto, rosso interrotto). **Rosso a tratti già prima:** testa-insegue-3631 (media 2,8-3,1 u contro 2,4), uguale con la correzione spenta e sulla base senza il giro.
- **Non girati:** gate completo, partita-vera, telefono.
- **Dopo l'unione con la 811** `avvicino-3732` segnava uno scatto a 190 u/s (gi55): dal giro 3698 lo stacco nero della festa cade dentro la finestra misurata. Lo scatto è sotto il nero (stesso fotogramma, `__CPM_CUTLIVE` acceso): il testimone ora porta lo stacco e il controllo non conta quei fotogrammi (verde 38-46 u/s, rosso 74-87; soglie invariate).

## Giro 3747 · PO-3974 — Cross alto calciato al volo: la camera non scatta più

- **Difetto.** Su «Il cross di … arriva alto in area!» la camera parte da 25-30 u e, quando l'azione comincia senza stacco nero, arrivava dietro l'eroe in 0,35 s: fino a 100 u al secondo, a occhio uno scatto. In 55 registrazioni di partite vere i cinque movimenti più veloci erano tutti su questa scena.
- **Correzione** (src/12, blocco del giro 1805; rosso `__CPM_NO_G3747`). Il tempo del passaggio cresce con la strada da fare, da 0,35 a 0,8 s. Da vicino e con lo stacco nero non cambia niente.
- **Misure** (passo massimo fra due fotogrammi, in u ogni 1/30 di s): seme 444 da 3,1 a 1,8; seme 433 da 2,4 a 1,6. Eroe sempre nel quadro; la camera è al suo posto al momento del calcio. **Resta:** seme 433 hl 6 a 2,1, movimento di un'altra regola (dopo il gol).
- **Guardiano** `npm run tiro-largo-svelto-3747` (due partite vere, verde e rosso, circa 1 min e mezzo).
- **Controlli vecchi riparati** (il braccio rosso non trovava più il caso; il verde era a posto): `tiro-largo-1805` (gi5 sostituita da gi64, rosso già sulla base), `arrivo-tiro-1809` (aggiunta gi16, rosso uguale con la correzione spenta), `tiro-perso-3122` (il criterio del rosso è CAMBIATO: due scene su tre sotto 0,3 e nessuna sopra 0,7, perché il lato del giro cambia con l'ora di partenza; il criterio del verde è lo stesso).
- **Non girati:** gate completo, partita-vera, telefono. Rosso già noto: quadro-tiro-1804.

## Giro 3748 · PO-3975 — Ad azione finita i difensori si rialzano

- **Difetto.** Partite vere, semi 441 e 448: dopo «assist parato», col pallone già di un avversario, 5-7 difensori restavano accovacciati in guardia fino alla fine della scena; sul tiro alto si rialzavano solo quando l'eroe si disperava.
- **Correzione** (src/12, `_m3748` letto da `_attesa32`; rosso `__CPM_NO_G3748`). A esito mostrato si rialzano quando il pallone è uscito, è degli avversari o, su un tiro dell'eroe, si è fermato. Non vale nelle azioni in cui difende l'eroe.
- **Misure** (avversari in guardia, media): 448 hl 2 da 6,2 a 0; 448 hl 4 da 3,5 a 0; 441 hl 3 da 7,0 a 0 (ultimi 12 fotogrammi, 60 per il tiro alto). **Resta:** in 448 hl 2 si rialzano solo nell'ultimo mezzo secondo circa, perché il difensore arriva tardi sul pallone.
- **Guardiano** `npm run guardia-morta-3748` (due partite vere, verde e rosso, circa 1 min).
- **Ritocco al 3747.** Con un'altra ora di partenza la camera del seme 444 arrivava a 2,15 (limite 2,1): il passaggio ora dura fino a 0,9 s (1,96 e 1,69). Il controllo giudica due partenze.
- **Controllo vecchio:** in `guardia-finita-3530` il braccio rosso spegne anche il 3748, che rialza gli stessi avversari per un'altra via; soglie invariate.
- **Rosso già prima:** `volano-366`, braccio rosso cieco (0,129 u; sulla base senza il giro 0,115; attesi 0,15); il verde è a posto.
- **Non girati:** gate completo, partita-vera, telefono.
- **Dopo l'unione con la 812:** circa 50 controlli rigirati, verdi. `finta-persa-2720` non giudicava più (col seme 61 l'eroe ora resta di fianco a chi scappa): spostato sul seme 63 con partenza fissa, soglie invariate. `gambe-festa-3471`, `sopra-i-corpi-2204` e `dribbling-suo-3294` rossi una volta a banco carico (memoria finita nel primo), verdi da soli.

## Giro 3749 · PO-3976 — Cross respinto, il pallone resta sullo schermo

- **Difetto.** Quando un avversario ferma il cross accanto all'eroe, la camera restava ferma e il pallone ai piedi dell'avversario usciva dal quadro fino a fine scena (gi96, semi 7, 52, 61: insieme nel quadro nello 0% degli ultimi fotogrammi).
- **Correzione** (src/12, `O9.b49`; rosso `__CPM_NO_G3749`). Vale la ricerca d'inquadratura del 3734 anche per il pallone fermato entro 14 u dall'eroe. La ricerca conosce i limiti veri del campo: la prima stesura dava il 100% ma metteva la camera dietro i cartelloni (visto in foto).
- **Misure:** eroe e pallone insieme nel quadro 100%, 83% e 100% (semi 52, 61, 7), contro 0%.
- **Guardiano** `npm run cross-respinto-3749` (tre semi, verde e rosso, 83 s).
- **Vicini verdi:** intercetto-quadro-3734, recupero-pallone-3640, intercetto-porta-2970, passaggio-lungo-3168, recupero-dietro-3158, finale-gira-2972, vinto-quadro-3421.
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3750 · PO-3977 — I difensori in guardia non affondano più nel prato

- **Difetto.** Trovato riparando `volano-366`: quando un difensore passa dalla corsa alla guardia, le gambe si piegano in circa mezzo secondo (regola del 2316) ma il bacino scendeva tutto nel primo fotogramma. Piedi fino a 0,28 u sotto l'erba, 42% delle letture oltre 0,08.
- **Correzione** (src/12, `_bacino3750` in coda a `_liscio2316`; rosso `__CPM_NO_G3750`). Il bacino si sposta di quanto le gambe ammorbidite portano il piede più basso lontano dalla quota della posa, in giù e in su.
- **Misure** (seme 61, cinque scene, posa piena): suola da −0,279…0,018 a −0,065…0,082 u. **Resta:** durante il passaggio fra le due pose qualche lettura arriva ancora a −0,14 per pochi fotogrammi.
- **Guardiano** `npm run volano-366` riscritto a passo fisso: 42 s invece di circa 235; verde, rosso 366 (0,188) e rosso 3750 tutti riconosciuti. La tolleranza passa da 0,06 (sei letture a orologio per scena) a 0,10 u, ma ora vale a ogni fotogramma e anche verso il basso.
- **Vicini verdi:** 20 su gambe, piedi e difensori (`guardia-1683` dura 192 s).
- **Non girati:** gate completo, partita-vera, telefono.

## Giro 3783 · PO-4010 — festa sul pullman: niente braccio solo teso, teste dritte
- **Difetto:** sul pullman scoperto un compagno di spalle teneva un braccio solo dritto in alto, fermo (si può fraintendere), un altro aveva la testa rovesciata all'indietro. Venivano da due clip del pacchetto rohr.
- **Misura:** `rohr-pointing-up-cheering` braccio solo teso nel 35% dei passi; `rohr-hands-up-looking-up` testa a 108 gradi (le altre feste 32-43). Censite 25 esultanze a mano e le clip di tutti i pacchetti: nessun altro caso di festa. Resta il pugno chiuso che pompa (`rohr-fist-up-cheering`), voluto; i cartellini dell'arbitro non sono feste.
- **Correzione:** `_festa3783` (src/11) al caricamento: la prima clip diventa due pugni al cielo alternati, la seconda raddrizza collo e testa di 64 gradi (ora 44). Vale in ogni scena. Rosso `__CPM_NO_G3783`.
- **Guardiano:** `festa-pose-3783` (verde e rosso, 18 s).
- **Controlli toccati:** `indice-2151` e `polsi-festa-2980` misurano la clip di prima, quindi girano con la 3783 spenta. `pugno-2021` era cieco dalla 812 (la scena si apre a pugno già alzato, lui scartava i primi 60 disegni): ora guarda da subito, soglie uguali.
- **Verdi:** clip-180, gavettone-887, tifosi-parata-2830, parata-705/838/1029/1755, parata-gente-2534, braccia-festa-3268, festa-ferma-3267, festa-composta, festa-braccia-3114, autografi-883/1877/tutti-3222, volti-parata-2716; mappa-unica, test:logic 81/0.
- **Non giudicato:** mani-parata-1680 supera 280 s. Non girati: gate completo, partita-vera, telefono.

## Giro 3784 · PO-4011 — scuola calcio: nessun bambino si copre il viso col braccio
- **Segnalazione:** l'avambraccio del bambino a destra sembra entrare nella testa (video 05-01).
- **Misura:** non ci entra (almeno 5 cm fra l'asse del braccio e la testa; guardato di fronte, dall'alto, da dietro). Alzava il pugno col braccio dal lato della camera, che gli passava davanti al viso nel 66% dei campioni e, della stessa pelle, sembrava attraversarlo.
- **Provato e scartato:** pugno al bambino di sinistra, col braccio lontano: in basso sembrava un saluto militare.
- **Correzione:** i quattro bambini applaudono tutti, ognuno col suo ritmo (`clipB`, src/16). Rosso `__CPM_NO_G3784`. L'ospedale non cambia.
- **Guardiano:** `viso-bimbi-3784` (10 s): viso coperto 0 0 0 0, rosso 0 0 66 0. `gambe-bimbi-3125`: il suo braccio rosso ora spegne anche la 3784.
- **Verdi:** gambe-bimbi-3125, posa-bimbi-3461, striscione-scuola-3381, scuola-1172, scuola-1770, viso-impegni-2663, applausi-bimbi-3408 su scuola e ospedale; mappa-unica, test:logic 81/0.
- **Rosso già sulla base:** applausi-bimbi-3408 sulla parata (batte un bambino su due). Non girati: gate completo, partita-vera, telefono.

## Giro 3785 · PO-4012 — solo controllo: gli applausi dei bambini alla parata
- **Rosso già sulla base:** `applausi-bimbi-3408` chiedeva due bambini che applaudono negli ultimi 2 secondi; ne passa uno solo. Il gioco non ha difetti: su otto bambini tre hanno una mossa d'applauso, gli altri ne hanno una diversa.
- **Correzione (solo la prova):** 14 secondi di scena; ogni bambino con una mossa d'applauso che resta in vista almeno 1 secondo deve battere almeno due volte coi palmi di fronte, e almeno uno ci deve essere. Il minimo scende da due a uno, in cambio nessuno di loro può non battere.
- **Prova:** parata verde e rosso giusti 3 volte su 3; scuola e ospedale invariati e verdi.

## Giro 3786 · PO-4013 — dopo una parata la porta non esce più di lato
- **Trovato** in partite vere (seme 451, highlight 5 e 7): nel finale la camera girava verso l'eroe, la porta usciva per metà dallo schermo, poi tornava indietro.
- **Causa:** la regola 3731 (eroe e porta insieme) partiva solo 0,5 s dopo l'inizio del finale e con calma; prima lo sguardo stava tutto sull'eroe.
- **Correzione (src/12, `_s86`, rosso `__CPM_NO_G3786`):** lo sguardo parte già fra eroe e porta. Il palo più lontano passa da 1,15-1,18 volte il bordo a 0,88-0,98.
- **Guardiano:** `parata-dritta-3786` (30 s), verde e rosso giusti su tre partenze. 16 controlli vicini verdi, mappa-unica, test:logic 81/0.
- **Limite:** se il pallone rotola via di lato la camera non lo segue: restano eroe e porta (scelta del 3731).
- Foto: `parata-dritta-3786-prima-dopo.jpg` (sopra prima, sotto dopo). Non girati: gate completo, partita-vera, telefono.

### Aggiunta ai giri 3785 e 3786, dopo l'unione con la 814
- `applausi-bimbi-3408` era ancora instabile: abbinava il bambino alla mossa del tifoso più vicino e a volte ne prendeva un altro. Ora segue il legame vero (`userData.rig1108.kid`). Un bambino visto meno di 2 secondi deve battere almeno una volta, sopra i 2 secondi due. 12 prove su 12 verdi, anche a coppie.
- Rifatti 32 controlli dei giri recenti: 30 verdi al primo colpo; `intercetto-quadro-3734` rosso una volta a computer carico (gi57 0,68 contro 0,70), poi verde due volte su due.

## Giro 3787 · PO-4014 — tre controlli automatici tornati a vedere (solo prove, gioco invariato)

Il braccio verde (il gioco) era a posto in tutti e tre; era il braccio rosso, quello che simula il difetto, a non separare piu'.

- `contrasto-1978`: dal giro 3557 la camera si abbassa per conto suo vicino alla nostra porta. Nel rosso si spegne anche il 3557 (camera a 6,1 u contro 1,6). Partenza fissa `CPM_CASO`. Scarto di taglia del solo rosso 0,03 invece di 0,05 (gi133: 0,042-0,048 su cinque partenze). Limiti del verde invariati.
- `recupero-viso-2783`: si giudica il giro della camera attorno all'eroe, che e' cio' che la regola toglie (0,46 contro 2,51 rad, uguale su tre partenze). Limite nuovo 1,2 anche per il verde; resta quello dei 6 fotogrammi di schiena.
- `visi-spogliatoio-2939`: la ripresa coi compagni arriva ai passi 20-50 (si guardava da 80). Compagni 0,96 contro 1,13. Limite dell'eroe piu' severo, da 1,24 a 1,16 (1,11 contro 1,21).

Rimisurati e verdi: testa-insegue-3631, duello-davanti-2495, quadro-tiro-1804 (una volta ciascuno).
Aperto: spalle-146, alzata della coppa, quota del collo -0,0468 contro il limite -0,045 (circa 3 mm) e un campione dell'eroe a 2,256 contro 2,30. Limiti non toccati.
Guardate anche otto partite intere (semi 457-464): nessun difetto nuovo da correggere.
Non girati: gate completo, partita-vera.

## Giro 3845 · PO-4072 — dopo una modifica al gioco traduce una prova sola

Difetto degli strumenti, gioco invariato. Dopo l'unione con la 816 due guardiani hanno aperto sei film insieme e ciascuno ha ritradotto la stessa pagina: circa 3 GB per processo durante la traduzione, tenuti fino a fine prova. Memoria finita (13 GB su 15), una ventina di prove scadute senza giudizio.

- `lib/precompila-237.mjs`: il primo che arriva prende una serratura e traduce in un processo a parte, che uscendo libera la memoria; gli altri aspettano e leggono il risultato. Serratura di un processo morto o piu' vecchia di 4 minuti: si toglie. Se il figlio fallisce si torna alla strada di prima.
- Guardiano `una-traduzione` (~35 s): verde 1 traduzione per tre processi, 58-75 MB l'uno; rosso (`CPM_NO_UNA_TRADUZIONE=1`) due traduzioni, 2984 e 2987 MB.
- Stessa partenza a freddo di prima (contrasto-1978 e recupero-viso-2783 insieme): da scaduta dopo 456 s a verde in 107 s.
- Provati anche parata-dritta-3786, avvio-1070, trenino-317, mappa-unica, test:logic 81/0. Sulla 816 riprovati 48 guardiani dei giri recenti: tutti verdi.
- Guardate altre otto partite intere (semi 465-472): nessun difetto nuovo.

## Giro 3846 · PO-4073 — chi mura il tiro gira attorno all'eroe

Difetto trovato filmando otto partite sulla 817 (seme 479, «Murato dalla difesa») e rifatto al banco (gi0): se il difensore del muro parte da dietro, la scivolata passava dentro l'eroe (0,28 u fra i centri) e la separazione dei corpi lo spingeva dall'altra parte in un fotogramma (1,3 u, 25-43 u/s). Sembrava comparire dal nulla davanti al tiratore.

- src/12, accanto alla separazione del giro 657: chi mura sceglie il lato dove sta gia' e affianca l'eroe a 0,65 u; il passo intero non supera 13 u/s e si spegne in due decimi quando il muro e' fatto.
- Finche' e' disteso le altre guide non lo trascinano piu' (al banco scorreva 2 u a terra a 9 u/s) e si rialza ripartendo piano. Per questo torna verde `muro-1596`, rosso gia' prima (coda 2,25 contro 1,5; ora 0,73).
- Rosso `__CPM_NO_G3846`; guardiano `muro-aggira-3846` (~35 s): verde 14 u/s e 0,67-0,70 u, rosso 25 u/s e 0,28-0,44 u.
- Verdi sulla 818: muro-1596 (4 partenze), muro-tocca-1863, muro-capriola-2429, duello-frenata-3683, guardia-morta-3748 e 26 guardiani dei giri recenti; prima dell'unione anche cross-tocca-2128. Due partite intere: nessuno scatto.
- Non giudicati per tempo (oltre 270 s): difesa-343, corpi-657, tiro-vero-2129, murato-corpo-1855 (bracci verdi letti buoni nei primi tre), muro-735.
- Rossi da riparare, non del gioco: muro-70 (la scena cambia da una corsa all'altra, anche sulla base), muro-compagno-2143 (non giudicato anche sulla base), dribbling-suo-3294 (verde buono, braccio rosso cieco: col motore nuovo la scena del seme 452 e' un'altra).
- Non girati: gate completo, partita-vera, telefono.

## Giro 3847 · PO-4074 — tre controlli del pallone murato e del dribbling riparati

Solo prove, gioco invariato.

- `muro-70`: andava a orologio e non imponeva l'esito (un braccio giocava un intercetto a x 17, l'altro un pallone a x 49: verde e rosso a caso, anche sulla base). Riscritto a passo fisso su gi49 e gi110, due partenze, esito «murato», momento del muro = tocco sul corpo. Verde 0-0,4 u, rosso 3,4-6,6 u; da 220 a 41 s.
- `muro-compagno-2143`: gi22 oggi non finisce piu' col tiro del compagno (non giudicato, anche sulla base). Ora gi180 e gi41 (due partenze): verde 0,4-1,3 u, rosso 4,3-5,9 u. Limiti invariati.
- `dribbling-suo-3294`: nella partita del seme 452 non c'e' piu' un compagno vicino, il rosso non mostrava il difetto. Ora si provoca al banco (gi120, compagno a 0,3 u dal pallone): verde pallone 1,0 u e strada 11,8 u, rosso 3,4 e 3,8. Limiti invariati; da 80 a 19 s.

## Giro 3848 · PO-4075 — punizione in area persa: si vede chi porta via il pallone

- Sintomo (partita vera seme 486 hl 8, «Ti portano via il pallone»): la camera stringeva sull'eroe con le mani in testa, pallone e avversario fuori dallo schermo per 2,6 s.
- Causa: la regola del giro 3734 (eroe e pallone insieme nel quadro) escludeva le punizioni.
- Correzione (src/12, `O9.i34`/`O9.k48`, rosso `__CPM_NO_G3848`): vale anche per la punizione messa in area e presa da loro; la camera parte subito dal lato del pallone.
- Misura (gi13, gi51, due partenze, ultimi 2 s): pallone nel quadro da 0,02-0,05 a 0,82-0,88, eroe sempre dentro; giro massimo della camera non peggiore (gi51 108 -> 93 gradi al secondo rispetto alla prima stesura).
- Guardiano `punizione-persa-3848` (68 s). Verdi anche punizione-larga-2494, intercetto-quadro-3734, cross-respinto-3749, parata-quadro-3731, parata-dritta-3786, murata-2118, punizione-ferma-3211. Non girati: gate completo, partita-vera, telefono.

## Giro 3849 · PO-4076 — tiro del compagno murato: il pallone resta nel quadro

- Sintomo (partita vera seme 482 hl 2, assist, anche 476 hl 6 e 478 hl 7): dopo il muro il pallone rotolava 11 u verso la camera ferma e usciva dal bordo basso; per 1,6 s restava il prato.
- Correzione (src/12, blocco 1807, `_m49`, rosso `__CPM_NO_G3849`), solo col tiro del compagno murato: la camera arretra col pallone (al piu' 18 u), gira fino a 0,35 rad dalla sua parte se la respinta e' lunga e guarda a meta' fra chi ha tirato e il pallone. Difensore, muro ed esito invariati (giro 3832).
- Misura (ultimi 2,5 s, pallone nello schermo, sette prove): verde 1,00 ovunque; rosso 0,00 in tre, 0,45-0,65 in tre, 1,00 in una.
- Guardiano `murato-pallone-3849` (gi41, gi25, gi26; 94 s in coppia).
- Verdi: muro-compagno-2143, compagno-1807, gol-compagno-2779, assist-fuori-2179, pallone-vista-2084, gol-compagno-fermo-3532, testa-fuori-2274, parata-tiratore-3571.
- Rossi anche senza questa modifica (provati su 5decbf4dd): palo-compagno-2273 e muro-compagno-3832, in tutti e due e' il braccio rosso che non mostra piu' il difetto, il verde e' buono.
- Non girati: gate completo, partita-vera, telefono.

## Giro 3879 · PO-4106 — due guardiani della camera riparati (solo prove, il gioco non cambia)

- **gol-subito-spalle-3554** era rosso (gi132: viso alla camera 0,25 contro 0,2), con lo stesso valore anche prima dell'unione con la 820. Due cause nella prova: il primo fotogramma di gi132 portava ancora il «pallone in rete» della scena prima, quindi si contava anche l'attesa; e il pallone entra mentre l'eroe e' nell'affondo a vuoto, poi gli servono altri 0,4 s per girarsi. Ora l'ingresso e' il passaggio da fuori a dentro e il viso si conta da 1 s dopo. Soglie invariate. Misurato: verde 0 e 0, rosso 1 e 1.
- **palo-compagno-2273** aveva il braccio rosso cieco (14 su 14): il difetto c'e' ancora, ma compare 0,8-1,4 s dopo il legno, oltre la finestra giudicata. Ora si giudicano 80 fotogrammi invece di 14, con partenza fissa. Misurato: verde 80/80 in tre scene; rosso 42, 25 e 80 (in gi108 il pallone resta vicino alla porta). Buono anche con la partenza 2.
- Non girati: gate completo, partita-vera.

## Giro 3880 · PO-4107 — cambio di gioco: dopo il gol la camera resta su chi ha segnato, ed e' lui che esulta

- **Difetto** (partita vera, seme 490, momento 2, «Lancio diagonale a cambiare fronte»): l'eroe lancia Russell, Russell crossa, Spencer segna. Finito il volo la camera lasciava Spencer, attraversava circa 40 metri di prato vuoto e si fermava su Russell a braccia alzate a meta' campo; Spencer restava fermo a braccia basse.
- **Causa**: a volo finito chi attacca il cross non e' piu' indicato (`crossRcvMesh` nullo) e sia la camera (blocco 1807) sia l'esultanza (`_scorer373`) ripiegavano sul primo ricevente (`passTargetMesh`).
- **Correzione** (src/12, rosso `__CPM_NO_G3880`): a tiro concluso la camera non cambia piu' uomo; per l'esultanza vince chi ha segnato (`_mar3423`, giro 3423) quando i compagni sono due.
- **Guardiano** `chi-segna-3880` (gi181, tre partenze): verde salto 0,5 u e braccia su 1,0; rosso 10,7-13 u e 0.
- Prima e dopo: `chi-segna-3880-prima.jpg`, `chi-segna-3880-dopo.jpg`.
- Non girati: gate completo, partita-vera.

## Giro 3881 · PO-4108 — l'assist porta il nome di chi ha battuto
- Difetto (partita vera, seme 493 momento 6): angolo di Russell, gol dell'eroe, cartello «Assist Hughes». Causa: sul gol dell'eroe il nome usciva a sorte da tutta la rosa.
- Correzione (`_r81` in src/15, rosso `__CPM_NO_G3881`): su cross e angolo il nome e' quello del crossatore della scena; negli altri casi resta a sorte, ma fra i compagni in campo.
- Guardiano `assist-vero-3881` (nome letto dallo schermo): seme 493 angolo e seme 603 cross. Verde Russell e Spencer, rosso Hughes e nessuno. Due giri su due.
- Verdi vicini: rigore-senza-assist-3641, marcatore-esulta-3423, chi-segna-3880, save-compat, una-traduzione, mappa-unica, test:logic 81/0. Foto assist-vero-3881-prima/dopo.jpg.

## Giro 3882 · PO-4109 — largo-eroe-3255 riparato (solo prove)
- Il braccio rosso non provava piu' il difetto sulle due scene vecchie (0,91 e 1,0 u contro 0,8). Quale regola nuova lo copra non e' stato trovato (dodici provate, nessuna). Aggiunta una terza scena, seme 436 momento 4: verde 1,11, rosso 0,62, uguale tre volte su tre. Soglie invariate.
- Non girati: gate completo, partita-vera, telefono.

## Giro 3883 · PO-4110 — cross sul secondo palo, tiro e parata con la porta davanti
- Difetto (partita vera, seme 495 momento 4, «Cross servito · parato»): camera quasi sulla linea di fondo, porta fuori dallo schermo per l'83% del tempo dopo il tiro.
- Causa: la camera del cross (1281/2780) si orientava sul bersaglio dell'arco, che sul cross riuscito e' piu' lontano del punto di caduta vero (1/0,85, giro 364).
- Correzione (src/12, `_g364.arr`, `A.r83`, rosso `__CPM_NO_G3883`): punto di caduta vero; la camera parte dall'angolo piu' vicino alla porta che tiene pallone e ricevente nel quadro e gira mentre il cross vola; lo sguardo resta fra i due fino al colpo.
- Misure: porta nel quadro 100% (rosso 17%), pallone e ricevente in volo 100%, passo della camera al massimo 0,42 u a fotogramma.
- Guardiano `cross-porta-3883` (una sola scena: in otto partite cercate non ne sono uscite altre). Bracci rossi di marcatore-rete-3155 e secondo-palo-2780: spengono anche il 3883. Verdi 13 controlli sui cross e sul tiro del compagno.
- Rosso gia' prima di questo giro: respinta-lunga-2275 (braccio di confronto, 0,85 contro 0,5). Non girati: gate completo, partita-vera, telefono, cross-area-1281 e fasce-364 (lenti, al treno).

## Giro 3897 · PO-4124 — Gol del compagno sul cross: la camera resta su chi ha segnato

- **Difetto** (partite intere, semi 497 e 500): dopo il gol su cross dell'eroe, circa 1 s dopo la rete la camera saltava sull'eroe da solo, di viso sul prato, e chi aveva segnato finiva tagliato dal bordo.
- **Correzione** (`src/12`, regola 3166): l'attesa sul marcatore vale anche per la camera del cross (blocco 1281), se chi ha segnato resta nel quadro. Se esce dal quadro vale il ripiego del 2203. Rosso `__CPM_NO_G3897`.
- **Misura** (guardiano `festa-cross-3897`, 2 scene): fotogrammi dopo la rete con porta e marcatore 124-125, eroe nel quadro a fine scena 100%; rosso 52 e 0%.
- Foto: `festa-cross-3897-prima.jpg` / `-dopo.jpg` (cartella del progetto).

## Giro 3898 · PO-4125 — Tre controlli riparati (solo prove)

- `respinta-lunga-2275` e `assist-marcatore-3166`: partenza dell'orologio fissa (`CPM_CASO 1`), il braccio rosso cambiava da un giro all'altro. `assist-marcatore-3166` misura anche quanto lo sguardo si allontana da quello del gol (verde 0,02 rad, limite 0,15; rosso 0,53-0,83, limite 0,3).
- `assist-subito-2203`: spenti nei due bracci anche 3883 e 3897, che tengono il marcatore nel quadro: il controllo giudica solo il ripiego. Senza spegnerli il caso non si presenta in quella scena.
- Non girati: gate completo, partita-vera, telefono.

## Giro 3899 · PO-4126 — Passaggio intercettato: la camera va subito da chi ha preso il pallone

- **Difetto** (partita vera, seme 503 hl 2, uno-due): per oltre un secondo la camera inseguiva il pallone da un lato, poi il finale la portava dall'altro girando dietro l'eroe: 41-43 fotogrammi di fila (1,4 s) senza pallone sullo schermo.
- **Correzione** (`src/12`, finale 1800): col passaggio intercettato (`_i99`) il finale parte appena l'avversario ha il pallone, senza aspettare il riquadro, e gira subito dal lato giusto (`k48`); vicino alla linea laterale, dove la camera non puo' arretrare, si mira un po' piu' in basso. Rosso `__CPM_NO_G3899`.
- **Misura** (guardiano `intercetto-svelto-3899`): pallone fuori al massimo 17 fotogrammi di fila (0,6 s), dentro negli ultimi 45; rosso 41. `intercetto-quadro-3734`: gi57 0,80, media 0,96.
- **Gia' rosso prima di questo giro**: `intercetto-prato-2637` (11 fotogrammi contro 10, uguale sulla base 088e7788c). Non corretto qui.
- Foto: `intercetto-svelto-3899-prima.jpg` / `-dopo.jpg`. Non girati: gate completo, partita-vera, telefono.

## Giro 3900 · PO-4127 — Il pallone non riempie più lo schermo passando addosso alla camera
Partita vera seme 508 hl 5 (cross alto, «Colpo di testa potente»): il cross arrivava da dietro la camera e le passava a 0,81 u; pallone largo il 70% dello schermo e poi la scia come un cono chiaro su mezzo quadro. Ora sotto 3,2 u dall'obiettivo (otto fotogrammi) pallone e alone non si disegnano e la scia svanisce fra 9 e 3,5 u: scia più vistosa da 0,108 a 0,013. Rosso `__CPM_NO_G3900`, guardiano `pallone-obiettivo-3900`.

## Giro 3901 · PO-4128 — Passaggio di testa intercettato a centrocampo: si vede chi ha il pallone
Banco gi108 k0 («Colpo di testa», «Passaggio intercettato», esito che il gioco dà da solo): la testa era esclusa dalle regole 3734 e 3899 (nate per i passaggi) e il pallone usciva di lato fino alla fine. Ora, con l'eroe a metà campo o più indietro (x <= 8), vale come gli altri passaggi: pallone nel quadro negli ultimi 30 fotogrammi da 0 a 0,87. Rosso `__CPM_NO_G3901`, guardiano `intercetto-testa-3901`; riparato `intercetto-prato-2637` (11 fotogrammi contro 10, ora 0).

## Giro 3941 · PO-4168 — Dopo il gol gli avversari non entrano nell'abbraccio
- Difetto (partite vere, semi 492 e 509, e un caso fra i semi 456-508): sul finale della festa l'avversario che torna al suo posto di difesa attraversa il gruppo e finisce fra i compagni, fino a 0,15-0,24 u da uno di loro.
- Causa: il suo posto di difesa cade dentro il gruppo; nessuna regola teneva libera la festa (il corridoio 3472/3681 protegge solo la linea camera-eroe).
- Correzione (`_f41`, src/12, in testa ad `animOne`): finche' dura la festa il punto d'arrivo dentro 5,5 u dal gruppo si sposta sul bordo, di fianco e mai fra camera e festa; la strada gira attorno. Rosso `__CPM_NO_G3941`.
- Guardiano `festa-soli-3941`: negli ultimi 30 fotogrammi mai sotto 1,7 u (verde 0, rosso 17-18), nessuno scatto (0,19 u al massimo per fotogramma).
- Vicini verdi: festa-cross-3897, abbraccio-giro-3684, avvicino-3732, gol-compagno-fermo-3532, festa-libera-3472, inchiodati-2616, chi-segna-3880, gambe-festa-3471, finale-gira-2972, partenze-2209, save-compat. Non girati: gate completo, partita-vera, telefono.
- Foto: giri/braccia-1610/festa-soli-3941-prima-dopo.jpg

## Giro 3942 · PO-4169 — I controlli rossi della notte sulla partita (stabilizzazione)

Treno grande 52662671289 (commit 5295c43). Rifatti sul banco 58 controlli della partita usciti rossi.

- **Un difetto vero, corretto**: vinto il contrasto, il rinvio dell'eroe si montava due volte (il gesto cambiava chiave quando finiva l'azione «contrasto»). Ora un calcio solo. src/12, rosso `__CPM_NO_G3942`, terzo braccio in `spazza-subito-3543`.
- **Controlli riparati (il gioco era giusto)**: gol-diversi-1977, festa-libera-1806, festa-avversario-3167, fallita-1803, rincorsa-testa-2863, intervento-1800, vista-compagno-2083, fiato-2121, molla-testa-3346, murata-raccolta-3671, orlo-1793. I limiti del verde non sono stati allargati; dove e' cambiato il criterio del braccio rosso e' scritto nel file.
  Cambi di criterio del rosso: conduzione-1498 e murata-raccolta-3671 (confronto col verde invece di un valore fisso), festa-avversario-3167 e fallita-1803. intervento-1800 ora gira una scena per pagina: in fila sulla stessa pagina la camera di gi155 fa ancora un passo di 2,3 u in un fotogramma (limite 2).
- **Rosso vero, piccolo, aperto**: conduzione-1498. Il braccio rosso ora separa, ma nel verde l'eroe che ha rubato palla in area si ferma a 1,9-3,9 u dal difensore battuto secondo la partenza; il limite e' 3 (gi130 2,86 con la partenza fissa). Non corretto adesso: chiede una modifica alla strada dell'eroe.
- **Verdi senza toccarli**: una trentina (carico del computer o partenza dell'orologio).
- **Ancora rosso**: padrone-visibile-3487. Il verde e' giusto (compagno col pallone sempre disegnato), ma il braccio rosso mostra il difetto solo in una partenza su quattro: da mettere fra i dichiarati finche' non si trova un'altra scena.
- **Non della partita, passati ad altri**: corpi-apertura-3553 (serata di presentazione e Primavera: al primo disegno nessuna persona), sparito-1938 (rosso cieco), corpo-eroe-1823 (calzettoni dell'eroe nello spogliatoio, 60 contro un limite di 22).
- **Non finiti nel tempo dato, da rifare con piu' tempo**: deviazione-628/757/796, parata-710, campo2d-2198, salti-691, aereo-252, fallo-652, presa-tenuta-1681, testa-419, testa-380, scivolate-381, piede-598, rialzo-1698, recupero-1494 e altri lunghi.
- Non girati: gate completo, partita-vera, telefono.

## Giro 3943 · PO-4170 — due difetti piccoli del pallone e sette controlli riparati

Richiesta: Antonio 30/12 «chiudi il prima possibile tutti i lavori, c'è bisogno di stabilizzazione». Solo controlli rossi della partita.

Gioco (src/12, rosso `__CPM_NO_G3943`):
- **Fine del cross** (aereo-252): se il pallone arrivava 0,51-0,62 u oltre il contatto usciva dalla tolleranza di 0,5 u e veniva riscritto 3 u indietro in un fotogramma (salto 3,6 u, misurato sulla gi6 anche senza interruttori). Tolleranza 2 u.
- **Deviazione del difensore** (deviazione-757): misurato, in 0,26 s il piede fa 2,7-3,1 u, non le 3,5 della vecchia portata; con piede a 4,29-4,64 u il pallone cambiava strada a 1,27-1,58 u da lui (2 volte su 26 deviazioni). Portata nuova 0,9 + 15 × (tempo − 0,08): nessun difensore in più, solo meno. Caso provocato sul banco, non misurato in partite vere.

Controlli riparati, il gioco era giusto:
- recupero-1494 e fallo-631 riscritti a passo fisso; esultanza-avversari-1414 spegne nel rosso anche le regole 3941 e 3167.
- fallo-652: la sonda portava l'orologio al 92' e aspettava 0,3 s: il fischio finale arrivava PRIMA della scena forzata e la partita sembrava non finire mai. Minuto e scena ora nello stesso istante. Tre passate verdi su tre.
- campo2d-2198: un foglio con due risposte copriva la Home e «Gioca» non riceveva il tocco; il segno della partita è la tela del campo, non la parola «possesso».
- testa-380: conosce la clip con la frustata (`testa3296`, giro 3296) e le braccia al cielo subito dopo il colpo (giro 3423).

- aereo-252: nel verde conta anche la riscrittura del pallone dichiarata dal testimone (più severo), così il rosso non dipende dalla partenza. deviazione-757 usa la portata nuova.

Restano aperti: conduzione-1498 (piccolo), padrone-visibile-3487 (braccio rosso cieco), che aspettano il treno grande. laterale-1450 è rosso e non è della partita: le due strisce ora stanno sopra le voci del menu e la prova le vuole sotto.
Non girati: gate completo, partita-vera, telefono.

**Aggiunta, deviazione-628.** A passo fisso di 1/60 il controllo ha mostrato un caso vero: 0,26 s di volo, difensore a 4,3 u, al tocco piede a 0,73 u dal punto e pallone a 0,61 u (limite 0,60). Il piede ammesso scende da 1,2 a 0,9 u più la corsa: 7 tocchi su 7 fra 0,05 e 0,23 u. I bracci verde e rosso girano ora a passo fisso su tre scene; il rosso spegne anche i giri 2313 e 2318 (dal 2318 chi non devia allunga la gamba in piedi) e misura 1,88-7,96 u. Prima della correzione, a passo variabile, il rosso del banco era 0,83 u.

## Giro 3944 (PO-4171): gli ultimi tre controlli rossi della partita

- **spalle-146, alzata della coppa** (gioco, src/12 `_tiene1711`, rosso `__CPM_NO_G3944`). Misurato: in circa metà delle partenze il trapezio stava 0,046-0,047 della statura sopra il mento (tetto 0,045). La clavicola di chi regge la coppa in alto sale meno (0,38 → 0,12), le mani restano sui manici. Dopo: 0,040 e 0,043 nelle due posizioni in cui l'alzata si ferma, spalle/anche 2,41-2,42. Quattro prove verdi su quattro, poi il guardiano intero coi rossi. Nessuna soglia toccata.
- **conduzione-1498** (solo controllo). A passo fisso su gi130: l'eroe si ferma a 4,9 u dal battuto, poi il battuto si rialza e torna a pressarlo fino a 2,8 u. La distanza si leggeva solo alla fine. Ora: massima dopo l'arresto ≥ 3 u (limite di prima) e alla fine ≥ 2,5 u. Verde con tre partenze.
- **padrone-visibile-3487** (solo controllo). Verde sempre al 100%. Il rosso era coperto dalla regola 3735 (camera più larga sul pallone vinto): spenta solo nel rosso, e il rosso si ripete fino a 5 volte perché il difetto dipende da quanto la camera passa vicino (0% o 100%). Con 3765 e 3735 spenti ma 3487 acceso resta al 100%, quindi conta lei.
- Resta: in spalle-146 un campione del gesto negli highlight a 2,256 e uno a 2,296 (minimo 2,30), visti in alcune corse e non nelle ultime cinque; non corretto.
- Non girati: gate completo, partita-vera, telefono.
- **premiazione-132** (solo controllo). Rosso a tratti a computer carico, coi due corpi: il tempo della cerimonia si scriveva una volta e poi correva, e le mani si leggevano mentre la clip saliva ancora (seguito: -0,08, 0,22, 0,37 u sopra la testa mentre la clip va da 0,08 a 0,45). Ora il tempo si tiene fermo e si legge a clip arrivata. Soglie invariate, stampata la fase della clip.

## Giro 3945 · PO-4172 (31/12): braccia-1580 e braccia-sempre-3199 rossi sulla 829
Tutti e due avevano ragione: sbagliava il gioco. Soglie non toccate, muscoli del giro 3960 non toccati. Rosso `__CPM_NO_G3945`.
- **Investimento riuscito** (src/16, `K3927.pugno`; xinv1-3): i pugni erano dritti in alto mentre l'avambraccio andava in avanti. Polso di lato 53 gradi a sinistra e 48 a destra (limite 32). Ora la mano segue l'avambraccio in alto e in basso, e il pugno e' quello chiuso dell'esultanza (2021/2981): quello della clip lasciava fuori pollice e indice. Nessuna causa oltre soglia nelle due varianti del guadagno e nelle due della perdita (resta +1 grado a mani giunte, gia' prima).
- **Scambio di maglia, primo fotogramma** (src/12, `_braccio3940`): la chiamata a `_ik1025` che prepara i vettori muoveva anche il braccio, e il gomito destro dell'eroe piegava di lato di 61 gradi. Succedeva una volta sola, nel primo fotogramma della scena. Ora il braccio torna dov'era.
- Verdi coi rossi: braccia-1580, braccia-sempre-3199, scambio-3940, scambio-1025, abbraccio-3323. Verdi save-compat, tema-unico, mappa-unica, una-traduzione, test:logic 81/0.
- Non girati: gate completo, partita-vera, telefono.
- **Unito alla 830**: braccia-sempre-3199 ha segnalato anche «festa: l'eroe si avvita di 49 gradi», una volta su cinque. Falso: l'eroe passa da una posa all'altra (torsione da -36 a +13, tutta naturale) e il controllo confrontava inizio e fine anche a braccio in movimento. Ora la deriva conta solo se la torsione cambia a braccio fermo, come dice la sua regola; limite di 25 gradi invariato, il rosso cade ancora (fino a 108 gradi). Parte delle scene verde due volte di fila; braccia-1580, scambio-3940, abbraccio-3323, dettagli-3927 e save-compat rifatti verdi sulla 830.

## Giro 4003 · PO-4230 — l'autista della parata alto come gli altri

- Difetto (gigante-212, parte cerimonie-tel, rosso sulla 831): l'autista del pullman della parata era alto 2,42 m, i compagni 1,68-1,81. Era montato a scala 1,35.
- Correzione (src/16, solo la riga che lo monta): scala 1. Corpo, sedile e volante sono un gruppo solo, quindi la presa non cambia. Il gruppo sale di 0,29 e avanza di 0,17: il volante resta dove stava. Cabina, cruscotto e pullman dell'arrivo non toccati.
- Misure: gigante-212 cerimonie-tel verde, parata 1,68-1,88 m; mani a 0,8 e 0,5 cm dal centro del volante (max 3), polsi 26,6 e 25,2 gradi (max 35).
- Guardiano: autista-2450, voce G (scala fra 0,95 e 1,05). Rosso `__CPM_NO_G4003` (1,35).
- Non girati: gate completo, partita-vera, telefono.

## Giro 4005 · PO-4232 · braccio sinistro al contrario nella serata di presentazione (31/12)

Antonio 31/12 15:29 UTC: «tutti i giocatori hanno un braccio all'incontrario, il braccio sinistro».

- **Quando succede**: la serata alterna due saluti, uno per stagione. Dopo il secondo (applauso e braccia in alto) l'avambraccio sinistro di tutta la fila restava girato di circa 30 gradi e la mano di 50-65, fino alla fine della serata. Prima dell'applauso le braccia sono giuste, come nelle due foto di Antonio.
- **Causa**: in testa al fotogramma la regola della cerniera (giro 256) disfaceva la sua correzione, poi `_base3199` (giro 3199) trovava le ossa cambiate, le credeva riscritte dalla clip e prendeva la posa del saluto come posa di riposo.
- **Correzione** (src/16): la posa di riposo torna prima che la cerniera si disfi; dentro la posa di riposo ci sono anche le ossa di torsione. Rosso `__CPM_NO_G4005`.
- **Misura**: osso più lontano dal riposo dopo l'applauso 49-65 gradi prima, 2-7 dopo.
- **Perché i controlli non l'hanno visto**: provavano solo il primo saluto. Nuovo guardiano `braccio-serata-4005` (tutt'e due i saluti, verde + rosso).
- **Controlli**: braccio-serata-4005 verde e rosso; serata-261 verde nelle tre misure (A, B e C, rossi girati in due corse); presentazione-225 bracci verde e verde256, resta solo il rosso noto delle mani che si toccano (7,5 cm contro 8).
- **Altre scene**: il secondo saluto con quella cerniera è usato solo dalla serata e dall'arrivo nel club nuovo, che è la stessa scena. La partita usa la cerniera con un'altra strada (la clip riscrive le ossa a ogni fotogramma).

## Giro 4004 · PO-4231 · le braccia dell'eroe non entrano nel corpo di chi abbraccia
Antonio 31/12: «occhio alle braccia dell'eroe che attraversano il corpo della moglie».
- Misura: profondita' di omero, avambraccio e mano dentro il corpo dell'altro sulla pelle disegnata, in piu' momenti e con piu' eroi.
- Divano della convocazione (moglie, mamma e papa', figlio): le braccia di lui passano sopra le spalle, quelle di lei attorno alla vita. Lei resta nel quadro anche col figlio.
- Matrimonio, casa al mare, malga, lungomare, acquisti (`abbraccia2570`): lei 12 cm piu' avanti e un po' meno girata, gomito di lui dietro. Busto: da 6,7-8,5 a 2,8-5,2 cm (contatto della maglia).
- Guardati e non toccati: nascita (pulita), non convocato (mano di lei sul braccio, 4-5 cm), addio (solo la mano del bambino), ritorno in campo (nessun abbraccio).
- Resta: con l'eroe piu' basso (avatar 0) sul divano il braccio di lei sfiora quello di lui, fino a 6 cm fra omeri in due momenti.
- Guardiano nuovo `braccia-moglie-4004` (verde 11 prove, rosso 5/5). Interruttore `__CPM_NO_G4004`.
- Rosso gia' presente prima di questo giro: `braccia-vita-2570`, gomito del figlio nelle scene col pallone, un filo oltre il limite (-10 cm).
