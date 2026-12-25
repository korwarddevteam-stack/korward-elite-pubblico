# Giri 1905-1906 (PO-2132, PO-2133) — scene del ritiro pre-stagione

Richiesta di Antonio, 24/12 10:19: «migliora anche le scene del ritiro pre stagione».

## Come ho guardato
Sonda `tests/visual/giro-1905-giro.mjs`: ritiro aperto dal percorso vero (wizard → «Parti per il ritiro»), telefono 384×758, corpi accesi,
tutte le pagine una per una, di giorno e al tramonto. Nove scene viste: arrivo, mister, tifosi, tiri, partitella, scatti, stretching, foto, riposo.
La sonda segnala ogni corpo alto più del 22% del quadro che esce dal bordo per più del 12% della sagoma.

## Difetti trovati
1. Foto di squadra: la prima fila sedeva su un blocco marrone pieno (sembrava terra); davanti cinque palloni sparsi, la cassa blu delle borracce
   e la sacca a rete mezza fuori dal bordo.
2. Corpi tagliati dal bordo in primo piano: mister (il preparatore a sinistra), test atletici (il preparatore a 4 m dalla camera, poi chi torna
   al passo sulla corsia di destra), riposo (i due che arrivano e la coppia che parla).
3. Mister: il gruppo in due archi perfetti, «soldatini».
4. Arrivo: la pagina dice «Il pullman della squadra arriva…» e in campo non c'era un pullman.
5. Non corretti (restano): partitella con tutti nella stessa maglia (una pettorina richiede di sapere la mappa della maglia, che contiene anche le
   braccia: rischio di colorare la pelle); test atletici poco leggibili come «corsie»; camera del mister sempre alle spalle del mister (provata
   una vista di tre quarti: il mister si perdeva nel gruppo, tolta).

## Correzioni
- 1905: `_panca1905` (panca a doghe con gambe e traversi di metallo); nella foto spariscono palloni sparsi, cassa e sacca (`sparsa1905`);
  preparatore e camere spostati (mister, scatti, riposo); arco del gruppo con piccole differenze di raggio, angolo e sguardo.
- 1906: `_bus1906`, granturismo del club (12,4 m, profilo estruso, parabrezza inclinato, livrea col nome, vetrata scura, porta, ruote, fari,
  ombra) parcheggiato oltre l'angolo del campo, solo nella scena «arrivo». Testimone `__CPM_R518.bus1906`.

## Guardiano
`npm run ritiro-1905`: (A) nessun corpo tagliato in 8 scene × 3 momenti, (B) panca vera e 0 oggetti sparsi nella foto, (C) pullman visibile e
nel quadro dell'arrivo. Rosso `__CPM_NO_G1905` + `__CPM_NO_G1906`: corpi tagliati (arrivo, scatti), panca a blocco, 14 oggetti sparsi, niente pullman.

## Altri controlli
Verdi: ritiro-518, ritiro-489, ritiro-1774, ritiro-1029, ritiro-1182 (rifatto da solo: in coppia era rosso per i fotogrammi), ritiro-968,
ritiro-971, ritiro-1514, test:logic. **ritiro-701 rosso**: il braccio rosso non trova più i «passi sul posto» (P); è rosso uguale anche con le
mie modifiche spente (`__CPM_NO_G1905`), quindi c'era già (probabilmente dal giro 1029, che ha fermato le gambe della clip idle).
Non girati: gate completo e partita-vera (nessun file di partita toccato).

Foto: `giri/ritiro-1905/ritiro-prima-dopo-384.jpg`, `giri/ritiro-1905/pullman-da-vicino.jpg` (cartella del progetto).

## Secondo giro (1907-1909)
Prima: unione del giro 1875 (braccia fuori partita, c8c1571f), così le foto sono fatte coi gesti nuovi.
- 1907 / PO-2134: test atletici leggibili (`_test1907`, src/16). Corsie dipinte da x -6 a 6, linea di partenza, fotocellule a 0 e 20 m
  (palo, piede, scatola, luci), tabellone «SPRINT 18 M» col tempo della batteria, quattro per batteria che partono insieme, preparatore
  col cronometro accanto al traguardo, camera di fianco più vicina. Rosso `__CPM_NO_G1907`.
- 1908 / PO-2135: pettorine nella partitella (`_pettMat1908`/`_pettorina1908`). Copia del materiale della maglia con un pezzo di shader
  (stesso schema di `_stemma1838`): colora solo il busto nelle coordinate di riposo (|x| < 0,19, y 0,97-1,43, scollo), braccia e maniche
  restano della maglia. Metà della squadra, solo in questa scena; alla fine della scena materiali rimessi e copie liberate. Staff e mete
  dei giocatori spostati dal lato della camera (il mister passava a 3 m dall'obiettivo). Rosso `__CPM_NO_G1908`.
- 1909 / PO-2136: ritiro-701 chiuso. Il braccio rosso non riproduceva più i passi sul posto perché dal giro 1029 (`_idleCalmo1029`) e dal
  giro 1821 (gambe composte da fermi) il gioco li toglie anche col vecchio interruttore spento: era il controllo, non il gioco. Ora il braccio
  rosso spegne anche `__CPM_NO_G1029P` e `__CPM_NO_G1821`; verde 0 difetti, rosso cade su P, W, S, T. ritiro-1905: A su 5 momenti per scena.

Guardiano `npm run ritiro-1905` con (D) test atletici: tabellone e almeno 25 pezzi (verde 34, rosso 17) ed (E) pettorine: 4 corpi, lime nel
primo piano 5,2% (rosso 0,6%, il prato). Verdi: ritiro-1905, ritiro-701, ritiro-518, ritiro-489, ritiro-1774, corsa-ritiro-1824, test:logic.
braccia-1875: verde ok, rosso NON confermato su questo ramo (flessione 76 contro >90); sulla punta del suo ramo passa. Segnalato.
Non girati: gate completo, partita-vera (nessun file di partita toccato), ritiro-1182/1029/968/971/1514 in questo giro.
Foto: `giri/ritiro-1905/test-atletici-pettorine-prima-dopo-384.jpg`, `giri/ritiro-1905/pettorine-da-vicino.jpg`.

## Terzo giro (1910-1911): costo e varietà
- Misura (sonda `costo-ritiro-1910.mjs`, stessa macchina, prima = rossi 1905-1908 accesi): i giri 1905-1908 costavano fino a +22% di chiamate
  di disegno (scatti 277 → 338) e +15-24% di geometrie vive; triangoli +0-2%. I fotogrammi del banco software oscillano troppo per giudicare.
- 1910 / PO-2137: `_cuci1910` (src/16) cuce gli oggetti fermi (panca, pullman, fotocellule, corsie, tabellone) in una mesh per materiale.
  Stesso aspetto. Ora: chiamate +1-7% sulle scene (scatti 296), la foto −7% (272 contro 294), geometrie +8-14%. Rosso `__CPM_NO_G1910`.
- 1911 / PO-2138: varietà fra le stagioni. Causa misurata: `hashStr` di due stagioni vicine differisce di pochi bit, quindi il seme del
  ritiro era quasi uguale ogni anno: ora sempre «sera» (R(9001) = 0,79 dalla stagione 1 alla 9) e scene nello stesso ordine 7 stagioni su
  10. Ora il seme passa da `_mix32` (`_semeRitiro1911`, anche in src/18 per l'ordine delle scene) e il paesaggio segue il clima della
  località del piano (`_paes1911`): monti, acqua (lago o mare, colline basse, cielo terso), pini (quasi solo abeti), caldo (erba e
  colline bruciate, chiome olivastre, cielo velato), valle (cielo coperto, foschia vicina), collina. Rosso `__CPM_NO_G1911`.
  ⚠️ L'acqua sta oltre gli alberi e dalle camere attuali quasi non si vede: il luogo si riconosce soprattutto da cielo e alberi.
Guardiano `npm run ritiro-1911`: (C) mesh negli oggetti di scena scatti 22 / arrivo 11 (rosso 77 / 26); (V) per tre club e dieci stagioni
8-10 ordini diversi, giorno e sera, 5-6 paesaggi (rosso 3-4 ordini, quasi sempre sera, 2 paesaggi). ritiro-1774 ora gira col paesaggio
fisso (`__CPM_NO_G1911`): la stagione del suo salvataggio è una pineta e (A) conta le chiome delle latifoglie.
Verdi: ritiro-1911, ritiro-1905, ritiro-518, ritiro-701, ritiro-489, ritiro-1774, ritiro-1182, corsa-ritiro-1824, test:logic.
Non girati: gate, partita-vera, career-critical (in src/18 cambia solo il seme dell'ordine delle scene del ritiro).
Foto: `giri/ritiro-1905/stagioni-prima-dopo-384.jpg` (stagioni 3, 4, 5: prima e dopo, prima pagina e foto di squadra).

## Giro 1912 / PO-2139: lo stesso difetto del seme nel resto del gioco
Causa comune: `hashStr` (djb2 con xor) di due stringhe che differiscono solo nell'ultima cifra (stagione, settimana) cambia solo i bit bassi.
Il difetto si vede quando quel numero si legge coi bit ALTI: generatore `R=n=>LCG(seme+n*K)/2^32`, `seed%10000/10000`, `k>>3`, soglie tipo
`%100<34`. Letto con `%L` su un elenco corto (frasi, nomi) va bene. Censimento con la sonda/guardiano `semi-1912.mjs` (10 stagioni, funzioni vere):
- **corretti (solo aspetto):** presentazione (ampiezza 0,51 → 0,85), impegni spot/ospedale/scuola (0,39-0,50 → 0,82), galà 3D (seme fisso 7 →
  0,82). `_semeVario1912` / `_semeGala1912` in src/16, presentazione in src/18. Rosso `__CPM_NO_G1912`.
- **già vari:** folla e coreografia (10/10), cartelloni pubblicitari (0,82), autografi (0,83), ora della partita (2-3 su 3 possibili),
  frasi a fine stagione e firma (`%L`: tutte le scelte possibili escono).
- **NON toccati, toccano la partita o la carriera (al coordinatore):** meteo della settimana `meteoSede775` (src/08: `seed%10000`; per la
  stessa settimana stesso tempo 8-10 stagioni su 10; il meteo entra in `decideExecution` e nella scelta delle situazioni `is_wet`);
  stile del «mister di prima» `misterPrima912` (src/08: `k>>3`, 3 stili su 10 stagioni). Da guardare con la stessa lente: generatori
  `seededRng` (xorshift, il primo numero da semi vicini è quasi uguale) seminati con stagione/settimana/minuto.
Verdi: semi-1912 (verde e rosso), gala-1029, gala-1757, impegni-863, presentazione-1758, test:logic. Non girati: gate, partita-vera.
Nessuna foto nuova: cambia solo quale variante esce in ciascuna stagione, le scene sono quelle di prima.

## Giro 1913 (PO-2140) — meteo, mister di prima, generatori seededRng (solo misura, gioco non toccato)

- **Meteo** (`meteoSede775`, src/08; sonda `tests/visual/meteo-1913.mjs`, 3 club × stagioni 2-11 × 38 settimane = 1140 gare):
  oggi stesso tempo della stessa settimana dell'anno prima **83,3%**, pioggia 12,2%, nebbia 5,1%; col seme mescolato
  (`_mix32`) **12,7%**, pioggia 9,6%, nebbia 5,7%. Il tempo entra nella partita (`decideExecution`, campo bagnato):
  scelta di Antonio sulla scheda del thread, non toccato.
- **Mister di prima** (`misterPrima912`): lo stile esce da `(k>>3)` (bit alti di un hash che cambia solo in fondo) e
  va in `TATTICHE_MOTORE.persona` della partita (src/15) → tocca la partita, nella stessa scheda.
- **seededRng** (sonda /tmp, 10 stagioni, primo e terzo numero estratto): tutti i chiamanti seminati con stagione o
  settimana sono risultati, infortuni, convocazioni, mercato. Nessuno di aspetto o frasi → niente da correggere qui.
  Si ripetono in modo normale (5-8 decimi diversi su 10, il caso atteso e' ~6,5) tranne uno:
  **controfferta di ingaggio** (src/18 «counter», `<0,62`): stesso sì/no ogni stagione per club
  (milan n×9, realmadrid S×10, juventus S×10, psg n×10). Mercato: passato al coordinatore, non toccato.

### Giro 1913, seconda parte — le tre correzioni accese (scelte di Antonio 24/12 12:38)

Schede del thread: «Sì, per tutti dalle prossime partite» (meteo + stile del mister di prima) e «Sì, per tutti dalle
prossime trattative» (controfferta). `VARIO1913` in src/08 (`_g1913`, `_seme1913`; prova `window.__CPM_G1913="nessuno"`
= gioco di prima). Misurato col guardiano `npm run meteo-1913` (verde + rosso visto):
- meteo: stesso tempo dell'anno prima 83,3% → 12,7%, pioggia 12,2% → 9,6%;
- mister di prima: 2 → 5 stili su 10 stagioni;
- controfferta: club che cambiano risposta 5/10 → 10/10, quota del sì 43% → 47% (la soglia 0,62 è invariata: il 43%
  di oggi viene dal primo numero di xorshift su questi semi).
Nulla si salva: le partite già giocate restano com'erano. impulsi-775 T0 confronta ora col seme mescolato.
Verdi: meteo-1913, impulsi-775, esordio-912, semi-1912, test:logic (81), save-compat (15).
Non girati: gate, partita-vera, career-critical.

## Giro 1914 (PO-2141): scene 3D fuori partita su altri schermi

Mandato: fotografare le scene 3D fuori dalla partita a 360×640, 412×915, tablet (820×1180 / 1180×820) e in orizzontale (915×412);
cercare persone tagliate, testi sopra i visi, tasti sopra la scena, scene lontane o con bordi vuoti; correggere senza toccare 384×758.

**Misura** (sonda `tests/visual/inquadra-1914.mjs`: corpi accesi, tempo virtuale fermo, stessa scena a tutte le misure; `CPM_INV=1`
monta anche titolo, frase e «Salta» veri):
- In verticale e su tablet nessuna scena taglia più persone che a 384. Unica eccezione: la firma a 412×915 perde una testa (scena del
  cantiere «Arricchire gli ambienti 3D fuori dal campo», lasciata a loro).
- Nessun viso coperto da titolo, frase o «Salta» (controllo con `elementFromPoint`: non vede gli strati senza puntatore, da rifare coi
  rettangoli dei testi).
- **In orizzontale** le scene tenevano il campo verticale pensato per il telefono in piedi: campo orizzontale 78-89°, persone in una
  striscia larga 11-36% dello schermo con i lati vuoti.

**Correzione** (`_oriz1914`, src/16, dentro l'involucro `_velo1029` del disegno): solo se lo schermo è più largo che alto e la scena lo
chiede (`scene.userData.oriz1914`), il campo orizzontale si limita al tetto della scena per quel solo disegno, poi torna com'era.
Tetti: galà 75 · spot/ospedale/scuola 72 · autografi 60 · infermeria 58. Esclusi: presentazione (la fila parte dal 4% del bordo),
parata e spogliatoio (si taglierebbero persone); firma, sala stampa e ufficio sono dell'altro cantiere.

| 915×412 | altezza persona prima → dopo | larghezza gruppo prima → dopo | tagliate (anche 10 s dopo) |
|---|---|---|---|
| galà | 0,467 → 0,574 | 0,47 → 0,58 | 0 |
| galà vincitore | 0,206 → 0,254 | 0,22 → 0,26 | 0 |
| spot | 0,433 → 0,487 | 0,16 → 0,18 | 0 |
| ospedale | 0,330 → 0,367 | 0,14 → 0,16 | 0 (col tetto 66 il bimbo seduto usciva in basso: 72) |
| scuola | 0,278 → 0,307 | 0,18 → 0,20 | 0 |
| infermeria | 0,368 → 0,663 | 0,17 → 0,31 | 0 |
| fisioterapia | 0,340 → 0,612 | 0,19 → 0,33 | 0 |
| autografi | 0,397 → 0,569 | 0,36 → 0,50 | 0 |

384×758, 360×640 e 820×1180: nessun cambiamento (il tetto non si applica). 1180×820: solo infermeria/fisio, 0,415 → 0,434, 0 tagliate.
Foto prima/dopo: `giri/ritiro-1905/orizzontale-prima-dopo.jpg`.

**Guardiano** `npm run orizzontale-1914` (A verticale invariato, B tetto applicato, C campo rimesso dopo un disegno vero, D tetti nel
sorgente), rosso `__CPM_NO_G1914`. Verdi: orizzontale-1914 (verde + rosso visto), test:logic 81, impegni-863, infermeria-1029,
autografi-883, gala-1029, check-src. `lampeggi-1241` rosso sul pullman (14 coppie) **anche col rimedio spento**: non dipende da questo
giro. Non girati: gate, partita-vera (partita non toccata: l'involucro restituisce subito il disegno se la scena non ha la bandiera).

Restano: firma a 412×915 (altro cantiere); controllo «testi sopra i visi» coi rettangoli dei testi; spogliatoio e parata in orizzontale;
gruppo dell'ospedale spostato di lato in orizzontale; lati neri del galà vincitore in orizzontale.

## Giro 2037 (PO-2264): primo piano della firma senza viso tagliato

Base: unione in locale di o36jtm (fd983302, mani/penna/dita/foto della firma) e tb6wqd (d2b4b924, ambienti: ombre, stemma, viaggi).
Misura a quattro momenti (1,2 · 3,8 · 5,6 · 9,5 s, tempo virtuale fermo): **384×758 e 412×915 danno lo stesso quadro**, perché la tela della
scena ha sempre la stessa forma (aspetto 0,833). La «testa fuori a 412» del giro 1914 era un confronto fra due momenti diversi.
Il difetto vero, uguale su tutti i telefoni: nel **primo piano** (1,9-5,05 s) il bordo alto passava sul naso dell'eroe, con bocca e baffi
dentro e occhi fuori.

Correzione (`PRIMO2037`, src/16): la camera resta dov'era, lo sguardo scende da 0,80 a 0,71 m e va verso il foglio (z 0,27 → 0,20).
Il bordo passa sotto il mento; si vedono spalla, braccio, mano, penna e foglio intero. Provini di sei inquadrature, scelta su foto a 2,6, 3,8
e 4,6 s. Foto: `giri/ritiro-1905/firma-primo-piano-prima-dopo.jpg`.

Guardiano `npm run firma-2037` (384 e 412, ogni fotogramma del primo piano: collo e cima della testa entrambi dentro o entrambi fuori):
verde 0 su 59 e 0 su 54; rosso `__CPM_NO_G2037` 49 su 49 e 46 su 46. Verdi: penna-firma-1819, mani-firma-1882, dita-firma-1883,
foto-firma-1820, firma-1754, firma-1617, firma-1019, firma-1029 (camera a 0,87 m dalla mano), piano-1899, revisione-1775, firma-1178,
test:logic 81, orizzontale-1914.

**Sala stampa, ufficio, viaggi in orizzontale (stesso giro, solo misura).** 384, 915×412, 1180×820, tempo fermo: ufficio, pullman, aereo,
sorteggio e bordo campo in orizzontale riempiono lo schermo, nessuno tagliato (bordo campo a 384 tocca il bordo sinistro, come prima).
La sala stampa è una striscia in alto per costruzione della schermata. La firma nel gioco vive dentro il suo involucro a forma fissa
(0,833): in orizzontale non cambia. Nessuna correzione.

## Giro 2038 / PO-2265 — testi e tasti sopra i visi (fuori campo e partita)

Controllo nuovo `tests/visual/testi-visi-2038.mjs`: rettangoli veri delle righe di testo (Range.getClientRects) e dei tasti contro il riquadro del viso costruito sull'osso della testa (raggio = distanza collo-testa proiettata).

- **Scene fuori campo** (20 scene × 5 misure: 360x640, 384x758, 412x915, tablet, orizzontale): nessun viso coperto.
- **Partita, scelta degli highlight** (12 scene × 5 misure, corpi accesi): la scheda delle scelte copriva la testa dell'eroe in 6 scene su 12 a 360x640 (gi0, 14, 50, 79, 133, 138) e in gi79 anche a 384x758. Causa: lo scorrimento della finestra di proiezione (7.999.72/86/88, src/12) supponeva la scheda sotto ndc -0,30; misurata, l'orlo alto sta a ndc 0,0-0,05 a 384 e 0,17-0,34 a 360.
- **Correzione** (src/12, blocco `_cur72`): ogni 12 fotogrammi della scelta si legge l'orlo vero di `[data-cpm=scelte]`; soglia +0,04 e bersaglio +0,14 sopra l'orlo (tetto 0,55, sotto il tabellone), tetto dello scorrimento al 50% solo quando lo chiede la scheda. Rosso `__CPM_NO_G2038`.
- Misura: eroe coperto 0 su 12 (verde) contro 6 su 12 (rosso). A 384x758 l'aspetto cambia solo dove l'eroe stava sotto la scheda (gi79, gi14 al bordo). Foto `scheda-eroe-prima-dopo.jpg`.
- Guardiano `npm run scheda-2038` (riga src/12 della mappa). Verdi: pannello-72, sotto-86, test:logic, mappa-unica. `apre-88` è rosso anche col mio rimedio spento (2 campioni contro 3-4, tutti al 2° campione con la camera ancora in viaggio, valori -571..-4930 px): preesistente, non mio. Non girati: hero-in-frame, framing-guard (lo scorrimento vale solo nella scelta).
- In orizzontale alcune teste di AVVERSARI piccole stanno sotto i tasti (gi146, 161, 168): non toccato.

## Giro 2039 / PO-2266 — partita su schermi estremi e telefono girato (solo misura)

Sonda `tests/visual/schermi-2039.mjs` (corpi accesi): 8 scene × 6 schermi (915x412, 740x360, 1180x820, 820x1180, 884x1104, 412x960), nella scelta e in 14 campioni dell'esito; testa e piedi dell'eroe, pallone e pali proiettati contro testi, tasti e riquadri opachi. Modo `CPM_GIRO=1`: telefono girato a metà scena (verticale→orizzontale e ritorno).
- Nessun difetto legato allo schermo. Eroe nel quadro e non coperto nell'86-100% dei campioni ovunque; le coperture rimaste sono lo stacco nero voluto (riquadro `inset:0` sopra la tela). gi133 esce dal quadro anche a 384x758 (dipende dall'esito, non dallo schermo). Un caso di eroe minuscolo (alt 0,03) su tablet non si ripete su pagina nuova (0,145).
- Telefono girato: aspetto della camera sempre uguale alla tela (0 scarti su 112 campioni), nessun ritaglio.
- Grafiche TV del ramo 1gj7dl (426c7d5d), sonda `tests/visual/tv-2039.mjs`: cartello del recupero 0-4% del campo, mai fuori schermo. **Tabellone dei rigori in orizzontale**: copre il 48% della tela a 740x360 (pali coperti, pallone 1 volta su 2) e 40% a 915x412; a 740x360 sotto la tela resta una fascia nera di 37 px. Misure e foto (`rigori-orizzontale-2039.jpg`) mandate al thread della grafica televisiva, che lo corregge.

## Giro 2040 / PO-2267 — tagli di teste, mani e spalle dopo i cambi del 24/12 (base main 7.999.691)

Sonda `inquadra-1914.mjs` estesa: per i protagonisti (alti almeno metà del più grande, per metà nel quadro) conta testa, mani e spalle fuori dal quadro (`protTesta/protMani/protSpalle/protDett`). 26 scene fuori campo × 7 schermi (384x758, 360x640, 412x915, 915x412, 740x360, 820x1180, 1180x820), corpi accesi, `CPM_FERMO=1` per numeri e foto nello stesso istante.
- Unico taglio vero: **autografi in verticale**, la fila della foto (9 persone) usciva dai due bordi con spalle e mani (3 protagonisti a 360/384/412, 1 a 820x1180). Firma: è il primo piano voluto sulle mani; ritiro: un giocatore in corsa al bordo; bordocampo: vive in un riquadro al 46%, a schermo pieno non si giudica.
- Correzione (src/16 `AutografiStage883`, `_fov`): con lo schermo più alto che largo il campo orizzontale non scende sotto tan 0,277 (`_FILA2040`), tetto 68; orizzontale invariato. 3→0 a ogni misura verticale, 1→0 su tablet. Costo: la fila è più piccola (altezza 0,31→0,255 a 384). Foto `autografi-fila-prima-dopo.jpg`.
- Guardiano `npm run autografi-2040` (riga src/16), rosso `__CPM_NO_G2040`. Verdi: autografi-1877, autografi-1023, autografi-883, orizzontale-1914, test:logic, mappa-unica.
- Panchine 2107-2108 non ancora su main: da provare quando arrivano. Zona mista dell'intervista: in rifacimento, da provare alla riconsegna.

## Giro 2041 (PO-2268): zona mista col telefono in orizzontale

Misurato con `zm-2041.mjs` sul ramo della zona mista (d217bce3), corpi accesi, 5 istanti per misura:
- in verticale (360, 384, 412, anche col testo +30%) e sul tablet la zona mista e' a posto; le risposte si raggiungono sempre;
- a 915x412 la scena era una striscia di 50 px sotto il foglio della domanda (teste coperte 10 su 10, mani 40, spalle 40);
- a 740x360 scena 155 px e mani sotto il foglio.

Correzione (src/16, `pc416`/`_oriz2041`): da 640 px di larghezza, schermo largo almeno 1,25 volte l'altezza e basso meno di 600 px,
l'impaginazione del PC (giro 416): scena a sinistra, foglio a destra largo meta' schermo (300-520 px). Dopo: 915x412 scena 279 px,
740x360 220 px, zero parti coperte. Guardiano `npm run zona-mista-2041` (verde e rosso `__CPM_NO_G2041`). Verdi: zona-mista-2048
(verde e rosso), intervista-pc-416, test:logic, mappa-unica. Foto: zona-mista-orizzontale-prima-dopo-2041.jpg. Commit d1f990ad.

## Giro 2042 (PO-2269): le panchine nuove (2107-2108) non coprono nessuno — solo misura

Sonda `pa-2042.mjs` (tunnel-245 + testimone dei corpi coperti da panchina/pensilina), corpi accesi, ingresso in campo e sostituzione,
panchine di prima (main 7.999.691) contro panchine nuove (c8eyn1 815c69b6):

| Misura | Ingresso: coperte prima / dopo | Sostituzione, scelta: mani+teste coperte prima / dopo |
|---|---|---|
| 412x915 | 0 / 0 | 89 / 58 |
| 360x640 | 0 / 0 | 232 / 169 |
| 915x412 | 0 / 0 | 23 / 0 |
| 820x1180 | 0 / 0 | 20 / 22 |

All'ingresso nessuno e' coperto, con le panchine vecchie e con le nuove; nessun tratto fuori quadro nuovo. Il residuo della
sostituzione c'era gia': la camera segue il sostituto da dietro la panchina e chi sta sotto la pensilina (x -6,5, z -36,2) o
appena oltre si vede attraverso la panchina. Non e' un difetto delle panchine nuove: nessuna correzione. Foto
panchine-ingresso-prima-dopo-2042.jpg (360, 412, 915x412, tablet; prima a sinistra, dopo a destra).

## Giro 2043 (PO-2270): ripasso delle scene fuori dal campo sulla 7.999.699 — solo misura

`inquadra-1914` (CPM_FERMO=1) su 18 scene × 5 misure (384x758, 360x640, 412x915, 915x412, 820x1180), esclusi aerei, presentazione
e alberi del ritiro (li rifa' il thread degli ambienti). La sonda ora monta anche la festa dello spogliatoio (`festa` da
zfight-scene-1241; varianti con `CPM_FLAGS='{"__CPM_SCENA_festa":"selfie"}'`).
- Protagonisti con testa, mani o spalle fuori: solo firma (primo piano voluto sulle mani, altro thread), bordocampo (vive nel
  riquadro del 46%), parata sul tablet (un compagno a bordo quadro, il gruppo continua fuori: non e' un difetto sicuro).
- Lettino (infermeria, fisio), pullman della parata, beneficenza (impegno, ospedale, scuola), sala, galà, autografi: puliti.
  autografi-2040 verde (0 tagli su 5 misure) e rosso.
- Festa (secchio, cerchio, selfie) a 9 s: nessun protagonista tagliato su nessuna misura; a 6 s e' ancora il mister.
- Ingresso coi bambini per mano (pa-2042, nazionale e partita normale, 384x758 e 915x412): nessuno coperto dalle panchine; la fila
  nella carrellata scorre oltre il bordo per regia (giro 255). Foto ingresso-bambini-384-orizzontale-2043.jpg.
Nessuna correzione: nessun taglio nuovo nato coi cambi della 7.999.692-699.

## Giro 2044 · PO-2271 — un secondo di cielo nella premiazione della coppa

Segnalato dal thread delle braccia in partita (giro 2122). Riprodotto a 384×758 con `coppa-strip-1582` (ora accetta `CPM_VP`):
due quadri tutti azzurri, prima del passaggio della coppa e prima dell'alzata dell'eroe. La camera non si muoveva: in quei
fotogrammi il ciclo non disegna, chiama solo `renderer.clear()` (lo stacco di regia del giro 204, 0,3 s). La pulizia usava il
colore di sfondo del disegnatore, che di giorno e' il cielo (0x6fa8dc): il «nero» dello stacco era azzurro (di notte era scuro e
non si notava). Ora lo stacco pulisce col nero e rimette il colore di prima (src/12, rosso `__CPM_NO_G2044`).

Guardiano `npm run cielo-2044` (sonda `cielo-2044.mjs --giudica` / `--rosso`): legge il colore di ogni pulizia senza disegno
durante la premiazione. Verde: 31 stacchi tutti neri, nessun fotogramma con la camera al cielo senza corpi; rosso: 38 su 38
azzurri. Altri formati verdi: 360×640, 412×915, 915×412, 820×1180 (il tablet sul banco arriva allo stacco dopo 30 s).
Rigirati verdi: coppa-capitano-2122, cielo-1583, alza-1584, test:logic, mappa-unica. Foto `cielo-2044-prima-dopo-384.jpg`.
