# Giro 3246 · PO-3473 — La convocazione dal divano di casa

Richiesta di Antonio (27/12): «le convocazioni in nazionale delle fasi finali devono essere epiche» · «tipo sono a casa con la famiglia
davanti alla TV e il mister mi convoca». È un'eccezione voluta da lui al fermo delle novità: **esce da sola, in una versione separata**.

## Cosa cambia
- Alla prima gara di ogni Mondiale o Europeo (fase finale) si apre un salotto 3D di sera: la famiglia sul divano, il CT in tuta coi colori e
  lo stemma della Nazionale legge la lista in TV reparto per reparto, silenzio, il tuo nome, mani nei capelli, salto, abbraccio, messaggi.
  Circa 20 s; «Salta» chiude, un tocco passa allo stacco dopo. Poi la lista intera, la maglia e il girone (scena 2461, accorciata).
- La famiglia è quella vera (`player.life`): compagna, neonato in carrozzina o figlio cresciuto; senza compagna, mamma e papà.
- **Difetto trovato e corretto:** chi simulava la prima gara non vedeva mai la convocazione, perché la scena stava solo sulla strada di
  «Gioca». Ora arriva anche con «Simula» (`simulaEM3246`), una volta per edizione. «Vai al prossimo momento» si fermava già sul torneo.
- Qualificazioni e amichevoli restano com'erano; da infortunato non sei convocato e la scena non c'è. Senza 3D resta la scena 2461 intera.
- I volti di CT e papà si preparano dalla Home (`scaldaSala3246`). In salotto la musica della cerimonia tace.
- `sc.compagni` ([{n,tipo,club,frase}]) è letto se c'è: nella lista in TV e nella riga «Con te in Nazionale». Lo riempie il ramo
  `claude/project-thread-asv44m`; senza quel ramo non compare niente.

## Dove
`src/16` in fondo (salotto), `src/17` `Convocati2461` (`S.dopoSalotto`), `src/18` (`festa848.sala3246`, `simulaEM3246`, precottura).
Nessun campo nuovo nel salvataggio. Ritirata: `__CPM_NO_G3246`.

## Misure
Guardiano `npm run salotto-3246` (verde + rosso, ~8 min): Mondiale simulato, giocato, saltato, 3D rotto, infortunato, qualificazioni.
Durata a schermo 19-20 s. Sul banco (senza scheda grafica) il velo dura 11-12 s; coi volti preparati 8 s; se si preme mentre li sta ancora
preparando 20 s (prima dell'unione coi giri 3227-3228 erano 94). Sul telefono non misurato.
Foto: 384x758, 360x640, 1280x720; Italia, Brasile, Germania; cinque carnagioni (`tara-3246.mjs`). Sonda `foto-3246.mjs`.

## Limiti
I volti di oggi non aprono la bocca; il figlio ha un'espressione un po' seria. Non provato sul telefono vero.

## Seconda versione: il momento dopo il nome
- Silenzio sul nome (mani in testa), poi boato dalla strada e fuochi alla finestra; salto dal divano in 0,4 s con la camera a mano; padre con le braccia al cielo, madre con le mani al viso; abbraccio petto a petto con le mani sulla schiena (genitori, compagna, neonato, figlio).
- La madre ha capelli grigi e rughe sulla trama del viso; la vita della gonna lunga e' stretta sul busto; la gonna da seduta non resta piu' sul divano quando ci si alza.
- La lista a due colonne ha un fondo scuro (solo dopo il salotto).
- Filmato: `video-3246.mjs` (orologio finto, un passo per fotogramma: i movimenti hanno la velocita' vera anche sul banco lento).
- Suono non ascoltato sul banco (nessun audio nelle prove): si giudica sul telefono.
- Ritocchi: con i genitori l'abbraccio sta davanti al divano (le gambe del padre non ci entrano piu'), il padre e' di fianco e i tre visi si vedono sempre; pelle della madre tarata per il suo modello (`resa3246`): guance da 166,111,96 (grigia) a circa quelle del padre.

## Seconda revisione (27/12, sera): volti e gesti

Antonio: «ok la scena, ma vanno naturalizzati i gesti e migliorati i volti...la madre sembra sfreggiata.»

- **Madre.** Gli sfregi erano le rughe disegnate sulla trama: tolte. L'età la danno i capelli grigi (`grigi3246`, per zona della trama: le ciocche chiare passavano per pelle e restavano rosse) e il sorriso arriva col nome (`sorriso3246`, vertici di bocca, guance e palpebre).
- **Genitori sempre uguali.** Alla prima apertura si sceglievano prima dell'arrivo dei ritratti, alla seconda dopo: il padre cambiava viso. Ora `casa3246` si rifà a ritratti pronti.
- **Gesti.** Attesa proteso a mani giunte (`attesa3246`), mano di lei sul suo avambraccio e poi alla bocca (`maniLei3246`), mani nei capelli una dopo l'altra, salto con la clip vera `mx-victory-jump` e piedi a terra (`aTerra3246`), padre con la clip `rohr-clap-twice-hand-up`, abbraccio che parte già vicino, due pacche del padre.
- **Figlio.** Salta anche lui, poi si stringe alla vita del papà (`stretti3246`); sorriso più largo e sopracciglia meno cadenti (`allegro3246`).
- **Lezioni.** Il mixer non riscrive un osso che non è cambiato: dopo aver rimesso una posa va svegliato (`_sveglia3246`). Le clip del pacchetto «po» muovono anche la radice: va tolta, o il corpo finisce altrove. Nelle foto a tempo fermo questo non si vedeva, nel filmato sì.
- **Mai fatto:** ascoltato il suono, misurata la fluidità su un telefono vero.

## Terza revisione (27/12, notte): abbracci e bimbo

Antonio, sui filmati: «gli abbracci attraversano il corpo dell'eroe, bimbo con braccia lunghissime ecc».

- **Misura prima.** `lib/contatti-3246.mjs` misura sulla pelle e sui vestiti disegnati quanto una parte di un corpo entra in un altro: mani e braccia entravano fino a 9 cm in spalla e schiena, il braccio del padre fino a 11 cm in quello dell'eroe durante il salto.
- **Abbracci.** Prese scritte in `STRETTI3246` (punto, dita, palmo, gomito per ogni mano) e cercate riducendo la profondità sulla pelle; le mani arrivano aperte e si posano (`stretti3246`). Padre con una mano sola sulla spalla; figlio alla vita, mani intere e visibili.
- **Bimbo.** Le braccia sono 0,38 della statura (proporzione normale): sembravano lunghissime perché tese sopra la testa. Ora salta coi gomiti piegati (`braccia3246`) e la mano parte dal verso aperto del modello.
- **Trovati cercando altro:** gambe piegate in volo, come seduti (`gambe3246`); padre che si scontrava con l'eroe nel salto; genitori tagliati dal bordo del telefono; pelle del bimbo che bucava la manica al gomito.
- **Guardiano.** Sezione A di `salotto-3246` (`lib/abbracci-3246.mjs`): punti di mani e avambracci affondati oltre 3,5 cm, sei istanti, tetto 120. Verde figlio 27 e genitori 33; rosso (prese spinte dentro) 644 e 850. Gomito del bimbo nel salto al massimo 138° (verde 123, clip 148).
- **Mano che spariva** (13,5-13,7 s, donna): i piani di taglio che nascondono le gambe sotto la gonna cancellavano anche la mano in grembo. Ora valgono solo per i triangoli che non sono di braccia o mani (`senzaBraccia3246`).
- **Braccia nel verso giusto** («Occhio alle braccia nel verso giusto»): nei passaggi fra un gesto e l'altro i polsi si rovesciavano (bimbo 149°, lei 84°, eroe 79°, padre 73°). `polsi3246` li ferma a circa 50°. Mano del padre più in basso, posata sulla schiena; la mano dell'eroe parte girata come nella presa della compagna, così la manica non fa più una punta al gomito.
- **Guardiano, aggiunta:** in 16 istanti dei passaggi mani mai cancellate e polso al massimo 55°. Verde: 0 triangoli, 52°, 14 e 36 punti affondati; rosso: circa 1.270-1.300 triangoli, 83-84°, 720 e 1.423 punti.
- **Alzata dal divano:** allo stacco l'eroe passava dalle mani nei capelli alle mani sulle ginocchia ed era in piedi in un quarto di secondo. Ora parte dalla posa dello stacco prima, si alza in circa 0,6 s col busto in avanti e i piedi a terra, poi salta (due salti, erano tre); il bimbo lo segue. Guardiano: a inizio alzata mani a 15 cm dalla testa e 24% della salita in 0,25 s; rosso 50 cm e 102%.
- **Mani del CT e foglio** (Antonio 28/12: «Le mani del CT che attraversano il foglio»). Causa: il foglio era inclinato verso la camera e passava dentro i pugni, col pollice nel vuoto e il bordo basso dentro le carte del leggio. Ora e' inclinato verso gli occhi di chi legge e tenuto per i bordi: pollice sulla facciata scritta, quattro dita distese sul retro (`LISTA3246`, `tiene3246`, `polsoLista3246`: ogni falange punta una direzione scritta nel sistema del foglio, il polso si raggiunge in 4 passi perche' il corpo ha la scala non uniforme). Il retro porta «CONVOCATI» e il nome della Nazionale. Misura sui triangoli disegnati in 11 istanti fra 4,95 e 13,2 s: 0 triangoli di mano tagliano il foglio (`lista3246` in `lib/contatti-3246.mjs`, dentro `salotto-3246`; nel rosso la presa si perde: pollice 22 volte, dita 34-37). `foglio3246` e' usato solo in questa scena. Raddrizzato anche lo stemma della tuta, che aveva la punta dentro la stoffa.
- **Abbraccio vivo (28/12, Antonio 02:47 Roma: «Migliora l'abbraccio, sembrano manichini»):** rifatto da capo. Causa: busti a 46 cm, visi fermi a occhi aperti, braccia tese verso punti fissi. Ora: arrivo a gomiti piegati (`apri`), busti a 35 cm, teste appoggiate a quote diverse, occhi chiusi, dondolio, respiro sfasato, mani che scorrono; padre e figlio arrivano dopo; il papa' apre il braccio e il bimbo ci entra sotto, lei gli accarezza il braccio. Le mani si appoggiano a punti cercati sulla pelle una volta sola (`prepara3246`, sotto il velo) e legati all'osso di chi le riceve. La testa parte dal collo dritto (`dritta`): la clip da fermo la faceva ciondolare e il viso spariva. Abbraccio 5 s (erano 4). Misure: 46 punti di mani e braccia nei corpi (figlio) e 38 (genitori), tetto 200 sulla somma di 10 istanti; il rosso (staccati, fermi, occhi aperti, mani affondate) ne fa 5565 e oltre. Giudizio di un sub-agente ignaro: 6 / 6,5, poi 5 / 6; corretti dopo i rilievi principali, la versione finale non l'ha rivista. Restano pieghe di manica che si toccano per 4-5 cm.
- **Scatto della mano del CT (28/12):** il guardiano, a banco carico, ha visto 144 triangoli di mano nel foglio in un istante su undici. Difetto vero: quando il respiro porta la spalla destra avanti il gomito e' quasi chiuso, il passo intero della correzione del polso rimbalzava e la mano scattava di 3 cm per singoli fotogrammi. Ora il passo si smorza e si tiene il migliore: scarto massimo 1 mm e 0 triangoli in 550 fotogrammi. Il guardiano misura sei fotogrammi per istante invece di uno.
- **Resta:** contatti leggeri di 3-4 cm fra mano e felpa, gambe che sfiorano la gonna lunga in basso; maniche a contatto sul divano.

## 28/12 — braccia e abbraccio, da capo
Antonio (09:38): «I video degli abbracci restano poco naturali, nelle convocazioni i protagonisti hanno le braccia troppo lunghe rispetto al
corpo, soprattutto il bambino».
- **Misura:** nessun osso si allunga. Eroe omero 26-27 cm, avambraccio 24-25, mano 15 su 1,80 m. Sembravano lunghe perché tese e viste di
  profilo, con una camera vicina e larga (44°); nel bimbo anche per la testa piccola e le braccia penzoloni.
- **Bimbo** (solo qui, `propor3246`): braccio ×0,90 e testa ×1,10; aspetta con le mani giunte davanti (`attesaB3246`).
- **Esultanza e arrivo nell'abbraccio:** il braccio non si distende mai oltre l'86% (`piegate3246`, tetto in `vU`; misurato 72%).
- **Abbraccio nuovo** (`ABB3246`, `stretti3246`): petti vicini e sfalsati di lato, le teste stanno accanto e non davanti; una mano sopra e una
  sotto; camera alle spalle di uno dei due con ottica 28-30, così si vedono un viso e le mani sulla schiena. Col figlio si stacca: papà in
  ginocchio, il bimbo gli salta al collo ripreso di tre quarti, lei si abbassa e li stringe. Coi genitori ripresa unica: mamma, poi il padre.
- **Guardiano** (`lib/abbracci-3246.mjs`): nuova prova «braccia distese» (rosso 100%), abbraccio col figlio giudicato nei suoi due tempi.
- **Prese sulla schiena:** il guardiano ha trovato 225 punti affondati col figlio (tetto 200): l'avambraccio tagliava il fianco. La mano va oltre
  la colonna (`az` 176-184), non sul lato vicino: con 146 i punti salivano a 663. Ora 27-63 col figlio, 154 coi genitori.
- **Girati verdi:** salotto-3246 (rosso cade), design-system, test:logic, save-compat, convocati-2461, chiusura-2464, scelte-2569, vita-2570, career-critical, notte-2804, volti-casa-3013.
  **Mai girati:** gate completo, partita-vera. Mai provati: suono, telefono vero.

## 28/12, pomeriggio — il braccio nella mamma e la lista senza il suo nome (giro 3247 / PO-3474)
Antonio (13:06): «il braccio dell'eroe attraversa il corpo della madre al momento dell'abbraccio, l'altro video è OK. Fai anche la versione da
non convocato, dispiaciuto ma carico a convincere il CT per le prossime convocazioni!».
- **Causa del braccio:** l'azimut positivo è il lato SINISTRO di chi riceve. La mano sinistra dell'eroe era a +162, oltre la colonna sull'altro
  lato: l'avambraccio passava dentro il busto (fino a 10 cm). Ora arriva dal suo lato (−158) e le gira attorno. Il guardiano contava i punti
  affondati (154, tetto 200) e non lo vedeva: ora misura anche la profondità massima di omero e avambraccio dell'eroe nel busto di lei (tetto 5 cm).
- **Manica di lei** che affondava nella spalla di lui dopo 4 s di dondolio: presa più alta (`alza` 0,035).
- **Scena «non convocato»** (`sc.fuori`, stacchi `altro`, `spento`, `conforto`, `carica`; `deluso3247`, `vicina3247`, `manoB3247`): stesso salotto e stessa
  lista vera; l'ultimo nome del reparto è di un altro; lui abbassa la testa; compagna o mamma gli mette la mano sull'avambraccio, il figlio sul
  braccio; si alza, pugno sul petto, «Gli farò cambiare idea», e sotto il motivo vero. Niente fuochi, messaggi o festa.
- **Quando** (`fuoriLista3247`, src/17): estate, sulla Home, Nazione qualificata davvero (`cammino440`), nessuna fase finale in corso per lui, da
  professionista con contratto, non infortunato, non ritirato dalla Nazionale; valore a non più di 6 punti dalla soglia del CT, oppure già presenze.
  Una volta per edizione (`convocazioni848.tornei`, chiave `|fuori`), con una riga di diario. **Le regole di convocazione non cambiano**, morale e
  altri valori nemmeno. Dove il 3D non parte resta la riga di diario.
- **Guardiano** `fuori-3247`: due casi con la scena, cinque senza; rosso `__CPM_NO_G3247`.
- **Prova del controllo sul braccio:** con la presa vecchia 8,3 cm e viene bocciata; ora 2,5-3,2 cm (tetto 5).
- **Girati verdi sulla versione finale:** salotto-3246, fuori-3247, design-system, test:logic, save-compat, convocati-2461, chiusura-2464, scelte-2569, vita-2570,
  career-critical, notte-2804, volti-casa-3013, audit-copyright. **Mai girati:** gate completo, partita-vera. Mai provati: suono, telefono vero.

## 28/12, secondo pomeriggio (giro 3247, seguito)
Antonio 13:32 UTC: «il braccio della madre attraversa nell'abbraccio il corpo dell'eroe, il mister CT ha volti diversi nei vari video. Migliorali tutti, l'idea è super OK!»
- **Braccio della mamma:** la manica tagliava la spalla di lui (26 punti affondati). Ora passa sotto il suo braccio e gli cinge la schiena, l'altra mano sta sul petto (16 punti, tetto 20 in abbracci-3246).
- **Compagna:** la mano dell'eroe per un decimo entrava nel fianco (7,8 cm, poi 5): gira piu' larga.
- **CT:** non era un difetto del gioco. I video erano di stagioni diverse (6 e 9) e il CT cambia ogni 4 stagioni. Misurato: nello stesso incarico la lista e la panchina usano la stessa figurina; ora lo prova fuori-3247.
- **Verdi:** salotto-3246, fuori-3247, design-system, test:logic; dopo l'ultimo spostamento del padre (1,5 cm piu' vicino) rifatto solo l'abbraccio coi genitori. Mai girati: gate completo, partita-vera.
- **Aperto:** l'aspetto del bimbo lo rifa' un altro lavoro (`bimbo1108`); poi video col figlio.

## 28/12, sera — il viso del CT (giro 3248 / PO-3475)
Antonio 14:27 UTC: «Tutto ok, tranne il viso deforme del CT».
- **Cause:** (1) la testa 3D ha la fronte alta e il mento corto rispetto alla figurina (mento 1,47 contro 1,66-1,75 distanze occhi-bocca), più evidente su Catalano;
  (2) leggeva col viso in giù fino a 51 gradi e piegato di lato fino a 6; (3) la luce calda del salotto valeva anche nello studio: pelle arancione, barba cancellata.
- **Correzione:** `FORMA3248`/`_alto3248` in `_chioma470` (fuori dalle funzioni che danno la firma dei volti già pronti): mento e bocca più lunghi, fronte più bassa, solo per i 19 volti
  dei mister, quindi anche in riunione, panchina e colloquio. Nello studio luce bianca, sguardo alla camera con un cenno al foglio, testa tenuta dritta (`dritta3248`: ora 1 grado di lato, 7 in giù).
- **Guardiano** `viso-ct-3248` (verde + rosso, circa 70 s), rosso `__CPM_NO_G3248`.
- **Resta:** la barba grigia di Catalano è un po' più chiara che nella figurina (la schiarisce la preparazione del volto, la cui modifica obbligherebbe a rifare i 1000 volti pronti).
- riunione-2789: rosso alla prima corsa e verde alla seconda, stesso codice; il motivo del primo rosso non è stato visto.

## 28/12, sera — il figlio col nuovo aspetto (giro 3249 / PO-3476)
Antonio 15:13 UTC sul viso del CT e sui due video coi genitori: «Ok vanno bene».
- **Unito** il ramo `claude/project-thread-vn6o6m` (giro 3460, bambini). Col corpo nuovo non si applicano più `propor3246` e `allegro3246`; le palpebre si scelgono sul viso di partenza e seguono la forma nuova.
- **Abbraccio:** la mano bassa del papà più staccata (il pollice entrava nella maglia), camera più a lato perché la testa del bimbo copriva il viso del papà; nella scena «carica» il bimbo resta nel quadro.
- **Lista dopo il salotto** e scena «chi ritrovi in Nazionale» (giro 3243) convivono: i compagni convocati arrivano da `compagniConvocati`.
- **riunione-2789, prova K:** rossa su GitHub (0,23 invece di 0,59) perché campionava la bocca a millisecondi; ora aspetta cinque fotogrammi.

## Giro 3250 / PO-3477: l'abbraccio col figlio a ogni età (28/12)

- **Difetto trovato dai controlli, non da Antonio:** l'abbraccio era costruito sul figlio di 8 anni (stagione 9). A 3 anni la mano destra del papà restava nel vuoto; a 12 le mani entravano nei corpi. Punti di mani e braccia oltre 3,5 cm dentro un altro: stagione 4 = 1117, 6 = 696, 9 = da 80 a 443 secondo la corsa, 13 = 449.
- **Correzione:** altezza del corpo e delle mani calcolate sulla statura del figlio (da 0,98 a 1,50 m): il piccolo viene sollevato da terra, col grande ci si abbassa meno; la mano sinistra del papà arriva più larga.
- **Dopo:** stagione 4 = 19, 6 = 46, 9 = 36, 13 = 46 punti, nessun altro motivo di rosso. Scena da non convocato guardata a 3, 5 e 12 anni: nessun difetto.
- **Guardiano `salotto-3246`:** prova A alle stagioni 4, 9 e 13 (era una sola), tetto da 200 a 120 punti; accetta la scena del ritrovo (giro 3243) fra la lista e la maglia.
- **Corsa 52325747201 su fb133afd (prima di questo giro):** 18 verdi su 19, fra cui career-critical, partita-vera, save-compat, test:logic, design-system, riunione-2789, viso-ct-3248, aspetto-bimbi-3460; rosso solo salotto-3246, per i due motivi corretti qui.
- **Corsa 52319583432 su b588d75c:** 19 verdi su 21; panchina-2015 rossa perché il suo braccio rosso non cadeva sul computer di GitHub (il verde passa, e al banco passano entrambi), riunione-2789 riparata nel 3249.
- **Non provati:** gate completo, suono, telefono vero.
- **Corsa 52341743684 su f3056e19 (793 unita):** 12 verdi su 15. `pronta-3441` (punto C) e `volti-pronti-3396` (punto B) sono rossi con gli stessi numeri anche su main 0a98bd40 (corsa 52352869020): non vengono da questo ramo. `salotto-3246` rosso a ragione: il busto dell'eroe seguiva il respiro della clip secondo l'orologio della pagina, e in certi momenti l'avambraccio entrava di 6 cm (45 letture a tempo fermo: da 4 a 174 punti).
- **Correzione:** nell'abbraccio il respiro è sempre lo stesso (`STRETTI3246.fase`, il migliore di otto provati) e il dondolio segue il tempo della scena; dopo `setTime` il mixer va svegliato (`_sveglia3246`), altrimenti restavano le gambe del salto della festa (bacino 2 cm più basso); coi genitori petti sfalsati di 2 cm in meno. Dopo: 15, 25, 34 punti col figlio (stagioni 4, 9, 13), 33 coi genitori.
