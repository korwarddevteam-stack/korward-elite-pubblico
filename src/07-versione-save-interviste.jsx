/* ========================================================================
 * KORWARD ELITE — frammento n° 07  (dei 21, numerati da 00 a 20)
 * src/07-versione-save-interviste.jsx
 *
 * VERSIONE · SALVATAGGIO · EUROPEI · INTERVISTE
 *
 * GAME_VERSION e il diario di versione, SAVE_VERSION e la migrazione dei salvataggi,
 * l’ordine/etichette dei turni europei, EVENT_SCOPE, DONATION_URL, APP_ENV e la
 * tabella INTERVIEW_QS con i toni di risposta.
 *
 * ----------------------------------------------------------------------
 * RIGHE DELL'ORIGINALE: 4858-6380   ·   1523 righe di 41427
 * La prima riga dopo questa intestazione è la riga 4858 di CARRIER-MANAGER-AV.html.
 * CONVERSIONE: riga N di questo file  =  riga N + 4834 del file generato.
 *
 * NON si modifica CARRIER-MANAGER-AV.html: è GENERATO. Si modifica QUESTO file,
 * poi si esegue `node tools/build-src.mjs`. La prova che nulla è cambiato per
 * sbaglio è `node tools/check-src.mjs`: il ricomposto deve essere identico byte
 * per byte. La riga qui sotto chiude l'intestazione — la build taglia tutto fino
 * a essa compresa, ed è per questo che il risultato torna identico.
 * ========================================================================
 */
/* CMAV-SRC-HEADER-END */
/* [7.999.53 collaudo PO «nel diario c'e' solo l'ultima stagione»] Il diario teneva le ULTIME 80 voci: con decine di voci a stagione
   (strisce, serie in gol, verifiche) dopo pochi mesi le stagioni vecchie sparivano. Ora il tetto e' 400 e, quando lo si supera,
   si sfoltiscono PRIMA le voci minori delle stagioni vecchie (oltre la precedente); trofei, premi, record, esordi e addii restano. */
const DIARY_CAP=400;
/* [7.999.54 censimento riquadri] i ricordi della carriera (worldMemory) erano tagliati a 40: le prime stagioni sparivano. */
const WORLD_MEM_CAP=200;
const _DIARY_MINORI=new Set(["milestone","story","vita","cup","euro_group","euro","euro_mondiale","mvp_mese","int","pledge","persgoal","national","league"]);
function capDiary(a){try{if(!Array.isArray(a)||a.length<=DIARY_CAP)return a;
  const cur=a.reduce((m,e)=>Math.max(m,(e&&e.season)|0),0);
  let r=a.filter(e=>!e||((e.season|0)>=cur-1)||!_DIARY_MINORI.has(e.type));
  return r.length>DIARY_CAP?r.slice(-DIARY_CAP):r;}catch(_e){return Array.isArray(a)?a.slice(-DIARY_CAP):a;}}
const GAME_VERSION="7.999.870";/* [7.999.870] Dopo la vigilia della finale «Simula» chiede conferma e simula: la riunione tecnica non parte più da sola (4190). */ /* [7.999.869] Campo delle formazioni ridisegnato (4183); prima l'arrivo in pullman o aereo e poi la sigla delle formazioni (4182); mani dell'eroe sul petto e la spalla dei compagni nella lite dello spogliatoio (4181); via le musiche malinconiche dalle scene e la musichetta in partita (3586); festone «Buon anno» leggibile, carta «Il tuo rivale» del galà coi gol di campionato, testi del CT, del diario Europeo e del toast «squalificato» corretti; inglese ripulito in Home, stagione e partita (3413). */ /* [7.999.868] La riunione tecnica del big match, dopo «Vai al prossimo momento», non si apre più da sola: aspetta «Gioca» (4170). */ /* [7.999.867] La Rosa non mette più i titolari fuori ruolo: nel 4-3-3 terzini sulle fasce e centrali in mezzo, e il campo ordina ogni riga coi posti del modulo (4164). */ /* [7.999.866] Correzioni: in Nazionale gli avversari hanno compagni ed ex compagni titolari (4158); la parata parte sempre e non anticipa la convocazione (4156-4157); Coppa delle Nazioni senza 0-0 falsi e conferenza sulla Nazionale (4159-4160); un compagno ceduto non torna subito (4161); il gol di un compagno su punizione o rigore si conta dopo il tiro (4155). */ /* [7.999.865] Dopo la parata del portiere l'azione non si ferma: il difensore spazza, il compagno calcia fuori, l'eroe ribatte, e più spesso un gol sulla ribattuta, mai due volte di fila uguali (4142). */ /* [7.999.864] Copertina nuova della schermata iniziale (4154). */ /* [7.999.863] Schermata iniziale nuova: le carriere scorrono di lato, tasti e barra in basso gli stessi del gioco, lingua nella testata delle Opzioni, volto giusto nella scheda del salvataggio. */ /* [7.999.862] Schermate fuori standard nello stile del gioco: errori, numero di maglia, 404 e privacy. */ /* [7.999.861] L'avvio in inglese è più veloce, la scheda del salvataggio mostra il volto scelto, e telecronisti, diario e tornei sono tradotti per intero in inglese (4150, 4152, 3412). */ /* [7.999.860] Brasile e Argentina hanno un torneo continentale: Coppa del Sudamerica e Coppa delle Nazioni sudamericana (4140). */ /* [7.999.859] La telefonata del CT che ti dice di non essere nella lista non arriva più prima che la lista sia uscita (4149). */ /* [7.999.858] L'inglese è acceso: un telefono in altra lingua parte in inglese al primo avvio, chi ha già una carriera resta in italiano, scelta Italiano/English in Opzioni (3411). */ /* [7.999.857] I tifosi sugli spalti hanno corpi, pelle e vestiti più curati, senza costo in prestazioni misurato (4143). */ /* [7.999.856] Il benvenuto dei cronisti non promette più cose che il gioco non fa (4139). */ /* [7.999.855] La scheda delle scelte in partita (mister, compagni, avversari, arbitro) ha la grafica nuova ed entra intera nello schermo (4138). */ /* [7.999.854] Nello spogliatoio il secchio in testa esce una festa su undici invece che una su tre, mai due vicine (4133). */ /* [7.999.853] Su una punizione con il pallone esattamente al centro l'eroe non viene più portato via dal campo e la camera non finisce più dentro i cartelloni (4132). */ /* [7.999.852] Auto sportiva più difficile da comprare: 250.000 € e solo dopo la prima stagione da professionista (4262); il gesto del braccio teso dopo l'esultanza corretto (4131); galà con sala, città e frasi diverse ogni anno (4119); la parata sul pullman ha un finale (3957); targa dei tifosi a 50 e 100 partite (4067). */ /* [7.999.851] Se lasci scadere la scelta su un'azione defilata, il portiere non esce più dai pali (4074); molte prove di scelta durante l'introduzione riparate. */ /* [7.999.850] Coreografie dei tifosi nuove: cartone e dedica (il cielo di stelle è stato tolto) (4125); prova vinto-libero-3724 riparata (3950). */ /* [7.999.849] Esultanze nuove: bachata, cappuccio, maglia tolta e trenino, con movimenti registrati dell'archivio CMU (4063-4066). */ /* [7.999.848] Direttore sportivo e medico sociale con un ruolo vero (4109); cartelloni dipinti degli stadi in matto (4083); la parata del club prima del torneo estivo (4088); a pari gol o assist il premio si divide (4114); interviste sempre diverse e TV/radio dei club grandi (4078); il ponte fra le stagioni raccontato nell'estate (3871); ingresso in campo più leggero sui telefoni lenti (4058); procuratori e procuratrici diversi (4098); cross vicino e cross dal fondo con il compagno nel quadro (4071-4073). */ /* [7.999.847-1] «Vai al prossimo momento» avanza al massimo otto settimane alla volta: si ferma alla settimana di partenza più otto con il riepilogo, la partita chiave che cade lì si ferma sulla partita, e i testi dicono «sett. N» invece di «fino a fine stagione» (4097). */ /* [7.999.846] All'intervallo in 2D il risultato si posa sopra pagelle e statistiche, niente scalino (4076); i mister hanno per lo più nome e cognome del Paese del club, uno su cinque è straniero (4030); prove di tiri, parate e deviazioni ancora più solide (4042). */ /* [7.999.845] Il difensore non devia più il tiro addosso al portiere in tuffo e, rialzandosi dalla scivolata, gli gira intorno; il cross di testa sulla fronte è più credibile; prove di parate, tiri e deviazioni riparate (4040-4041). */ /* [7.999.844] Il tasto indietro del telefono funziona in ogni schermata: torna indietro oppure chiede «Vuoi uscire?» dove si perde qualcosa, e uscendo durante i rigori la gara si chiude col risultato già deciso (4069-4070); highlights più fluidi sul telefono lento: campo dall'alto non rifatto a ogni scena, difesa delle teste interrogata una volta, campo che lascia il passo mentre il 3D si prepara, piani delle ossa a turno (4054-4057); prove di tiri, rigori e parate sistemate (4038-4039). */ /* [7.999.843] Il racconto della Primavera: convitto, sogno, utilitaria del club, serata da raccattapalle, fino alla notte prima della firma (4051); il primo anno in Lega B a capitoli con cinque traguardi e il quaderno di fine stagione (4059); provini meno severi, con offerte che crescono con gol, assist e voto (4048); su iPhone le finestre lunghe non escono dallo schermo, l'annuncio della convocazione si legge intero e i tasti della partita stanno sopra la barretta (4044-4046); nelle formazioni l'avversario ha lo stesso volto che ha in campo (4043). */ /* [7.999.842] Nuova schermata prepartita, volto contro volto con una storia vera per ogni gara (4037); le punizioni hanno rincorsa e corpo diversi per botta, giro e piazzato (3890); il compagno che tira carica con un passo e calcia di collo o d'interno (3949); negli abbracci le braccia dell'eroe non entrano più nel corpo di moglie, mamma e papà (4004); dopo la partita settimana e intervista partono subito (4032); un solo anno di Primavera, poi la prima squadra o titolare in Serie B (4050). */ /* [7.999.841] Nella serata di presentazione tornano i tifosi della partita al posto di quelli dipinti (4036) e dopo l'applauso il braccio sinistro della squadra torna al suo posto (4005). */ /* [7.999.840] Nelle partite di club, di coppa, europee e di Nazionale il prepartita e la Home dicono quali ex compagni ed ex mister ritrovi (4027); il compagno che riceve spalle alla porta si gira con passi e peso (3948). */ /* [7.999.839] Prima della lista del CT il tasto grande dice «Segui le convocazioni», senza svelare la partita (4026); il pullman che arriva allo stadio e l'aereo si muovono subito dopo il tocco (4033). */ /* [7.999.838] Nella scena delle convocazioni la lista, le facce conosciute e «Chi ritrovi» restano finché tocchi «Avanti» (4025); riepilogo di «Salta verso» che dice cosa è successo nello spogliatoio (4029); barra laterale su PC con «Sostieni il progetto» e «Problemi e idee» in fondo (4023); controlli riparati (4024); nessun errore di pagina dalle luci dopo la chiusura della partita (4030). */ /* [7.999.837] Durante «Salta verso» le finestre passano in fila come le scene, senza lampi né accavallamenti (4019-4021); commenti di Nadia e Corrado che seguono la settimana, torneo compreso (4022); primo file di caricamento più leggero (4011). */ /* [7.999.836] Convocazioni dei tornei con sigla, lista del CT per Coppa delle Nazioni e qualificazioni, quadro «Chi ritrovi», CT con due mani e l'eroe sempre fra gli attaccanti (3988-3990); nome squadra non tagliato col testo grande, margini di profilo e ufficio uguali (4015-4016). */ /* [7.999.835] Sala nuova per la riunione tecnica con il mister; corpi dei bambini con spalle intere, corsa e saluti da bambino (3462, 4009). */ /* [7.999.834] La serie finale dei rigori si ferma con l'app nascosta, con la grafica persa e finché i corpi non sono pronti, poi il rigore in corso si rivede (3980e). */ /* [7.999.833] Tornando nel gioco con la grafica persa, ingresso, momenti, premiazione, festa sotto la curva, scambio di maglia e rigori ripartono senza nero né tasti morti; il treno costruisce la pagina web per i controlli che la vogliono (3980d, 4014). */ /* [7.999.832] Nessuno cammina più attraverso i borsoni del ritiro; l'autista del pullman della parata ha la statura giusta; la conferma di «Simula» sulla Nazionale dice avversario e fase e c'è anche in inglese; controlli di memoria, avvio, stadi e salto della scena corretti (3923, 4003, 4010, 4013). */ /* [7.999.831] Il pugno non attraversa più la maglia nello scambio e polsi e gomiti giusti; conferma prima di «Simula»; il riquadro della partita non torna a 0-0 e «Continua» non sale; riquadri a tendina col bordo uguale agli altri; tornando nel gioco durante un'azione niente schermo nero; uscita dell'eroe senza gradino, colori del club e maglie dei portieri uguali ovunque; pantalone del mister pulito; tre controlli riparati (3945, 3980b, 3984, 3987, 3991-4002). */ /* [7.999.830] Formazioni più lente e senza figurine, con il portiere avversario sempre mostrato; colori pieni anche con la nebbia e 3D di nuovo nitido senza burattini a T; trame e volti che non restano vuoti quando il telefono perde la grafica; festa che aspetta i volti; spalle giuste con la coppa; compagni del club madre al rientro dal prestito (3921-3922, 3944, 3978-3983). */ /* [7.999.829] Su iPhone il campo parte a 1× con i tasti 1× 1,5× 2×, il pallone si vede meglio, audio e zoom a pizzico funzionano e il campo non resta vuoto dopo Continua; alberi ed erba delle scene all'aperto più leggeri (3969-3972, 3905). */ /* [7.999.828] Bambini con teste e corpi nuovi, scene coi bambini più curate (campetto con ingresso vero, accademia), applausi calmi, braccia più muscolose e uscita dallo spogliatoio insieme ai compagni, deviazioni più credibili sul gioco aereo (3462, 3974-3977, 3959-3960, 3943, 3935-3938). */ /* [7.999.827] Scene curate nei dettagli: notte prima della finale, ultima notte di mercato, sala stampa e zona mista arredate e chi parla muove le mani (3931-3934); invitate del matrimonio, riva del mare, nuvole e foglie, vigna più leggera (3961-3964); la cena col presidente ha il braccio in proporzione al corpo (3958); Corrado compare accanto a Nadia nei commenti della schermata Adesso (3956); vinto il contrasto l'eroe calcia il rinvio una volta sola (3942); la guida «Bentornato» si ritira se sopra il tasto si apre una scena, «Conferma» del numero di maglia sempre in vista sotto i 900 px, niente trattino solo nella scheda del salvataggio, punto separatore tolto dall'intestazione «Tu» (3965-3968); accademia e festa, e monitor del battito, più leggeri da disegnare (3864, 3919, 3920). */ /* [7.999.826] Lo scambio di maglia è rifatto: le maglie restano grandi e il gesto è più naturale (3940); il corpo del presidente nella cena è proporzionato al viso, braccia comprese (3955); Nadia commenta più spesso a carriera avviata, con una riga nella schermata Adesso (3956); dopo il gol il difensore battuto si dispera invece di restare fermo (3889); riparate le prove delle punizioni e del salto del punto (3887). */ /* [7.999.825] Le Nazionali giocano coi loro colori veri, seconda e terza maglia per tutte e 32 (3939); le formazioni scorrono più fluide, lente e morbide e la camera del telefono non scatta (3952, 3954); la cena col presidente ha tavola, cibo e candele (3946) e la sala si prepara a pezzi dietro la Home (3953); le stanze di preparatore, nutrizionista, mental coach e riunione tecnica sono arredate nei dettagli (3927-3930); la presentazione costa il 20% in meno (3925); chi batte una punizione prende la rincorsa (3888); dopo un contrasto la camera mostra scivolata e caduta, dopo il fallo l'arbitro arriva dal lato libero e il portiere che para il tiro del compagno si vede con la reazione (3915-3917, 3947); il pallone alto da dietro non copre lo schermo e si vede chi intercetta di testa (3900-3901); dopo il gol l'avversario non entra nell'abbraccio (3941); la Home si ferma meno dopo «Continua» (3827-3829, 3836, 3860-3863). */ /* [7.999.824] La maglia lanciata alla curva è quella vera dell'eroe (3912); i tifosi dell'arrivo e della serata di presentazione sono quelli della partita (3907); Corrado e Nadia spiegano ogni schermata anche nelle carriere già avviate e commentano sempre le partite (3926); chi riceve l'assist spalle alla porta si gira e calcia, l'eroe accompagna la ripartenza dopo una chiusura (3913-3914); camera subito su chi intercetta (3899), sul gol del compagno dopo il cross (3897); tiro del compagno sul palo e parata da vicino più credibili, rimessa laterale senza salto (3858-3859, 3886-3887); parata sul pullman preparata a pezzi (3918); classifica con lo stesso spareggio ovunque (3885); fiducia del mister ferma se non entri (3884). */ /* [7.999.823] Formazioni prima della partita con «la grande sfida» e regia TV (3837-3840); il ritiro d'estate con passeggiata col figlio, ritiro e partitella giocata (3819); meno attese: file di rete muti richiesti di nuovo dopo 6 s (3866, 3869, 3903) e «Continua» che non resta appeso; tiro del compagno murato, camera sul gol e sul cross al secondo palo (3849, 3880, 3883); assist vero sul cartello (3881); doppio colpo di testa sbagliato e raddoppio riusciti ripresi meglio (3876-3878); calendario europeo «Ottavi»/«Quarti» (3894); attesa del pullman e dell'ingresso più leggera (3896). */ /* [7.999.822] I tasti scattano al primo tocco: la protezione contro i doppi tocchi scartava ogni tocco entro 1 s sullo stesso punto, ora scarta solo quello su un tasto visibile da meno di 250 ms (3891); sonda memoria più affidabile (3843). */ /* [7.999.821] Chi devia il tiro dell'eroe scivola a gamba distesa senza rotolare dentro le sue gambe (3834); chi mura il tiro gira attorno all'eroe (3846); dopo una punizione messa in area e persa la camera tiene nel quadro l'eroe e chi porta via il pallone (3848); durante l'ingresso i bambini fuori dallo schermo non si animano (3842); «Scatta e tira» e simili fanno correre l'eroe 7-18 m col pallone prima del tiro (3855); in estate da infortunato il medico dice se sei guarito o quante settimane restano (3870); più prove di rilascio affidabili (3865). */ /* [7.999.820] Chi scappa col pallone non attraversa più il compagno (3833); l'ingresso in campo parte senza fermo perché i bambini accanto ai calciatori sono pronti prima (3841); a gennaio il mister nuovo ti spiega che la fascia da capitano resta al club lasciato (3817) e dopo un Mondiale o un Europeo un compagno ti nomina con i fatti veri (3818); la pulizia delle scene chiuse libera davvero la memoria (3796-3797). */ /* [7.999.819] Vinto il pallone la camera segue il compagno che lo riceve e l'eroe non si pianta più in mezzo al campo (3831); il difensore che mura un tiro non attraversa chi ha calciato (3832); dopo un colpo di testa fuori il portiere resta in porta e in «Solo davanti al portiere» il tiro sbagliato lo para lui (3822-3824); con la pioggia il fermo prima delle formazioni passa da 1,8 a 0,4 s (3696); dopo «Continua» la Home non si ferma mentre prepara l'eroe a sedere (3826); «Torna al menu principale» subito dopo la fine di una settimana non fa più perdere i progressi (bug carriera 30/12); più controlli sul giocatore a caso e sulle prove. */ /* [7.999.818] L'ingresso in campo è più spettacolare: fiammate al tunnel, flash dei telefoni in tribuna e fuochi nei colori del club (3807); la scivolata si vede dall'inizio (3802); il cambio di stagione è spiegato: fascia, mister nuovo e riscatto (3816); le maniche lunghe si calcolano a pezzi dietro la Home (3792); controlli più affidabili su tiri, parate e rigori (3701, 3801). */ /* [7.999.817] Chi si gira verso un pallone alto o cambia posa da fermo muove i piedi invece di scivolare (3763-3764); dopo la finta il difensore resta indietro e nel cross corre di fianco all'eroe (3798-3799); vinto il pallone la camera va subito al compagno che lo riceve (3800); se l'app si chiude in panchina o dopo una sostituzione la partita riprende al minuto lasciato (3794-3795); ingresso in campo più rapido (3719); le mani sulle gambe di chi è seduto e la veste delle scene costano meno su telefoni lenti (3789, 3791); rientro dal prestito raccontato, con presidente che ricorda i titoli e «Voglio andare via», mister del nuovo club al cambio (3814-3815); correzioni di carriera: scadenza contratto dopo il prestito, cartellini europei, Coppa delle Nazioni nel diario, possesso dei primi minuti, espulso nella simulata (bug carriera 30/12). */ /* [7.999.816] Il cross non passa più dentro un avversario e il raddoppio è fatto davvero in due (3768-3769); dopo una parata la porta resta nello schermo (3786); se una scena 3D a più passi si ferma la rete di sicurezza la chiude tutta (3793); la sala del preparatore atletico si apre in circa un secondo a processore lento (3740); nuove battute dei tifosi e scene del fantacalcio (3806); l'Europeo e il Mondiale non convocano più l'eroe svincolato e l'infortunio dell'eroe guarisce d'estate come quello dei compagni. */ /* [7.999.815] Nei tiri in porta il pallone non passa più attraverso un difensore e il colpo di testa fuori non sfiora la rete da dentro (3762); nelle feste e sul pullman nessun compagno ha più un braccio solo teso o la testa rovesciata (3783); alla scuola calcio i bambini applaudono senza che il braccio copra il viso (3784). */ /* [7.999.814] Presentazioni delle squadre rifatte (3773-3774), ogni club ha il suo presidente con volti e corporature diverse, su PC le finestre della carriera e l'apertura di stagione a due metà (luogo a sinistra, domande a destra), la rete di sicurezza non salta più una scena sana aperta subito dopo un'altra (3707B), chi parte dalla panchina ha di nuovo il controllo (3706c), il gala di fine stagione si prepara a pezzi (3739), difensori che si rialzano e non affondano nel prato (3748-3750), contrasti e colpi di testa murati più credibili (3765-3767). */ /* [7.999.813] I provini diventano un mini torneo a quattro squadre, sempre tre partite, con una coppetta semplice da torneo giovanile (giro 3770). */ /* [7.999.812] Tante scene si aprono già pronte: ufficio del mister, sala stampa, sorteggio di coppa, intervista dopo «Avanza», cena del presidente, pullman del ritiro (giri 3711-3717, 3736-3737, 3742-3745, 3752-3756); nel ritiro estivo i compagni si guardano e si parlano (3751); in partita il contrasto vinto e la finta persa non fanno attraversare i compagni (3722-3724), la camera tiene insieme eroe e avversario sugli intercetti (3734-3735); Opzioni più semplici (3757); Provini: finestra intera su PC (3771) e pannelli granata (3782); primi passi e guida a ogni schermata (3758, 3772, 3781); sfide iniziali corrette (3775); nell'intro solo la musica e nelle schermate iniziali solo musica (2997, 3585). */ /* [7.999.811] Una partita lenta non finisce più su «La partita in 3D non si carica» (giro 3706/3741); il compagno non attraversa il duello, la camera non scatta dopo un gol e dopo una parata si vede la porta, il pallone vola a velocità vera sui gol subiti e sui colpi di testa (giri 3673-3674, 3682-3684, 3697-3698, 3721, 3731-3733). */ /* [7.999.810] La partita non resta più coperta da «Ci siamo quasi» quando un'altra scena sta preparando i suoi giocatori (giro 3705); la rete di sicurezza del 3D vede anche la scena che continua a disegnare mentre l'orologio è fermo da un'attesa dimenticata, e la chiude col suo tasto dopo 30-45 s (giro 3709); il velo «Ci siamo quasi» rimasto sopra la partita mentre il 3D sotto già disegna sparisce da solo, dopo 5 s negli highlight e 25 s all'ingresso in campo, senza passare al campo 2D (giro 3726). */ /* [7.999.809] Dopo una partita la rete di sicurezza delle scene non trattiene più la scena in memoria (da 262 a 170 MB nella Home) e un'attesa dimenticata non ferma più gli orologi delle altre scene (giro 3623); lo scambio di maglia diventa una stretta di mano con la mano sulla spalla, al posto dell'abbraccio, come scelto da Antonio (giro 3691); ogni pulsante e scheda mostra una piccola ondina sotto il dito (giro 3710); dopo il gol nessun compagno passa davanti alla camera (giri 3680-3681); la convocazione dal divano parte senza perdere il primo tocco e i bambini e il fumo della parata si preparano senza fermare il gioco (giri 3702-3703); con «Vai al prossimo momento» la sala della riunione tecnica è pronta mentre si legge il colloquio (giro 3694) e la presentazione al club nuovo non si apre più a freddo (giro 3695); su telefoni da 2-3 GB pullman e campo del ritiro, scena toccata, seguito e gala si preparano meglio (giri 3686-3689); controlli dei portieri e del tiro riparati (giro 3654). */ /* [7.999.808] La partita e le scene a schermo intero hanno una rete di sicurezza: se il disegno 3D si ferma per 8 s o la grafica si perde per più di 3 s, la scena si chiude da sola col suo tasto, e in partita il 3D si rimonta una volta e poi si passa al campo 2D (giro 3707); nel pre-partita del capitano lo sguardo è all'altezza degli occhi, non più verso il pavimento (giro 3708); a inizio stagione conferenza e serata di presentazione si preparano insieme, prima dell'intervista della settimana (giro 3693); la convocazione dal divano e le interviste si montano dietro la Home (giri 3669, 3692); sulla finta e tiro nessun compagno finisce addosso all'eroe e sul tiro murato il pallone raccolto è coerente (giri 3671-3672); i bambini dell'ingresso costano meno a ogni fotogramma (giro 3622). */ /* [7.999.807] La schermata iniziale suona la sigla «Tutti in campo» e il tema dell'addio non ripete più il brano appena sentito (giro 3584); chi chiude il gioco davanti a un'intervista o a un colloquio col mister la ritrova pronta in meno di mezzo secondo (giri 3667-3668); sui telefoni da 2-4 GB il pullman del ritiro, la parata, il gala e la cena del presidente si preparano prima e due scene alla volta da 4 GB (giri 3675-3678); chiusa la parata la fila delle scene si svuota in circa 1 s, la riunione e la conferenza si preparano dopo 1,2 s dal velo, l'arrivo al club nuovo non viene più scalzato e la parata nel ritiro non dà più errore (giri 3660-3663); dopo un assist nato a centrocampo il compagno porta avanti il pallone e tira da 27 metri al massimo, sul tiro fuori il portiere non cammina oltre il palo e un compagno non passa dentro la schiena del portiere che si rialza (giri 3651-3653); «Accetta la cessione» trova la firma già pronta (giro 3679) e la presentazione in sala stampa nel club nuovo si prepara dietro la Home anche nelle settimane senza partita (giro 3685); negli highlight chi viene scostato muove le gambe e quando l'eroe rientra dalla fascia il compagno gli lascia la strada (giri 3644, 3649) e sul colpo di testa dell'eroe il difensore più vicino salta con lui, più basso (giro 3670). */ /* [7.999.806] I bambini hanno finalmente un aspetto da bambini: corpo, testa e posa più piccoli e proporzionati (giri 3460-3461, approvati da Antonio); la fascia di statistiche e pagelle della partita 2D ha il fondo pieno, i colori delle squadre e tasti disegnati (giro 3330); i telefoni da 2-4 GB preparano le scene dietro la Home una alla volta e dopo la firma visite e arrivo allo stadio arrivano pronti (giri 3658-3659); le scene nascoste non muovono i corpi a ogni pezzo (giro 3665); nello scambio col compagno il pallone resta sullo schermo e nel cross col dribbling c'è un solo stacco nero (giri 3642-3643); in «Rientra e tira» e mentre stacchi di testa o colpisci al volo i compagni girano al largo (giri 3647-3648); dopo un tiro sbagliato la gamba non scatta più quando riprendi a correre (giro 3650). */ /* [7.999.805] Le scene fuori partita si preparano prima e dietro la Home: la festa dopo la partita, l'intervista dopo lo spogliatoio, la conferenza stampa d'inizio stagione, il campo del ritiro durante il viaggio in pullman e «Vai al prossimo momento» arrivano già pronte (giri 3604-3608, 3629, 3655-3657, 3660-3662); dopo un aggiornamento il telefono richiede solo i file 3D davvero cambiati, e maniche e teste rifinite restano salvate (giri 3638-3639); una scivolata o un contrasto vinto fanno ripartire l'eroe e il compagno va a prendere il pallone (giri 3645-3646); la camera tiene insieme eroe e pallone dopo un pallone vinto o perso in dribbling, e il gol su rigore o punizione non riceve più un assist a sorte (giri 3602-3603, 3640-3641). */ /* [7.999.804] Anche le punizioni hanno la rincorsa dei rigori e il pallone parte al tocco del piede; il rigore assegnato all'eroe si batte sempre; sulla rimessa laterale l'eroe aspetta il pallone (giri 3614-3618, 3634). Dopo un tiro o un colpo di testa murato l'eroe torna sul pallone e rincorre chi ce l'ha davvero; vinta una scivolata o una sterzata esterna riparte subito invece di restare fermo accanto al pallone (giri 3630-3633); giacche, pantaloni, calzettoni e gesti si dipingono più in fretta e non si ripetono dopo un aggiornamento (giri 3635-3637); dopo un'azione sbagliata l'eroe non finisce più di viso davanti all'obiettivo (giro 3600); la convocazione in Nazionale si vive anche dal salotto di casa (giri 3246-3248); la firma del contratto non dipinge più la maglia da gara sotto la tuta. */ /* [7.999.803] Nei rigori la rincorsa parte da fermo, i piedi non scivolano e il pallone parte quando il piede lo tocca, per eroe, compagni e avversari (giro 3593); la partita non resta più ferma al tunnel e, se un'attesa non si chiude, l'ingresso riparte da solo dopo 45 s (giro 3624); il montaggio a pezzi dopo «Gioca vs» è di nuovo acceso e lo stadio si costruisce a pezzi (giri 3587-3588); toccato «Firma» la scena pronta non si butta più (giro 3628); da infortunato l'infermeria è pronta nella Home e corpi e primi volti si caricano già dal menu (giri 3626-3627); aprire una carriera con giornate da recuperare non va più a scatti (giro 3621). */ /* [7.999.802] L'ingresso in campo non resta più fermo al tunnel col montaggio a pezzi (giro 3624); un compagno non viene più disegnato dentro l'eroe sul cross e il tiro al volo carica la gamba mentre il pallone arriva (giri 3581-3583); sul cross e sulla rincorsa lunga l'eroe va incontro al pallone (giri 3580-3581); accettare subito un'offerta non blocca più il gioco e la settimana avanza senza fermarsi (giri 3619-3620); la serata dei premi è pronta dopo 3 s di Home invece di 7 (giro 3625); nello spogliatoio i compagni guardano chi parla e le teste basse restano alla sconfitta (giro 3601); sotto tuta e camice non si dipinge più la divisa (giro 3577) e una scena toccata nell'attimo in cui un'altra si prepara non perde più il posto (giro 3578). */ /* [7.999.801] La partita non resta più ferma all'ingresso in campo (il montaggio a pezzi dopo «Gioca vs» è spento finché non è corretto); la scena scelta si apre anche con un'altra già pronta dietro la Home e contestazione, lite e staff si vestono a pezzi (giri 3575-3576); col ritiro da fare l'intervista della settimana non occupa il posto del pullman (giro 3502); cognome sopra il numero in tutte le scene fuori partita (giro 3610); un'offerta non ferma più la pagina (giro 3477); sul rigore a cucchiaio parato il portiere tiene il pallone e «Legno!» esce solo se il pallone colpisce davvero (giri 3591-3592); le scene si aprono una alla volta: l'intervista dopo la partita e l'auto nuova non si accavallano più (giro 3598); interviste dopo la Nazionale simulata e dopo la partita giocata pronte subito (giri 3595-3596); la scena della scelta a inizio stagione in 0,2 s (giro 3597); arrivo al club nuovo e al primo club da professionista pronti (giri 3563, 3594). */ /* [7.999.800] Dopo l'arrivo al club nuovo e quando diventi professionista la scena si apre subito (giri 3563, 3594); tutti i 252 club hanno lo stadio vero, con posti, tribune coperte e facciata all'arrivo del pullman (giro 3528); in trasferta il riquadro dopo l'azione non rovescia più il risultato né il possesso e «Si riparte dal centro» non copre Statistiche e Pagelle (giri 3572-3573); dopo un assist parato la camera torna su chi ha tirato e davanti all'eroe c'è l'avversario che la scritta nomina (giri 3571, 3599); sul contrasto perso chi toglie il pallone lo segue subito e la corsa arriva fino in fondo (giri 3579-3580); sul tiro che esce il portiere non fa più un passo verso il pallone (giri 3589-3590). */ /* [7.999.799] La preparazione della partita non blocca più lo schermo dopo «Gioca vs» (giro 3587); l'intervista della settimana e la firma con un'offerta aperta si vedono in meno di due secondi (giri 3561-3562) e il pullman del ritiro si prepara prima (giro 3501); le persone vestite usano una sola serie di maschere della stoffa, circa 30 MB in meno alla scheda grafica negli autografi (giro 3574); dopo il gol nessuno viene spostato di colpo e dopo il gol subito i compagni non restano accovacciati (giri 3533, 3569-3570); nessuno gira più su se stesso per voltarsi di poco (giro 3558); musica tribal house moderna per Terrazza, vacanze, casa al mare, preparazione, palestra, festa dello spogliatoio e pullman scoperto (giro 3522). */ /* [7.999.798] Le scene della settimana si preparano una alla volta e si aprono già pronte, con le ombre solo sotto chi si vede e il pullman del ritiro pronto dietro la Home (giri 3498-3500, 3559); chi salta la firma trova visite mediche e arrivo al club già pronti (giro 3548); le scene 3D si aprono senza scatti, con la metà dei conti sulle ossa e l'ombra sotto i piedi preparata prima (giri 3549-3553, con il velo che resta finché le persone non sono arrivate); i portieri si tuffano dalla parte giusta e il pallone non attraversa più il loro petto sul tiro a giro (giri 3564-3566); chi vince il contrasto vicino all'area porta via il pallone di corsa e il rosso non passa più in silenzio all'eroe (giri 3540-3543); in conduzione l'eroe tiene il pallone ai piedi (giri 3555-3557); lo stadio di Salerno è l'Arechi (giro 3528); l'attesa prima della partita mostra la sfida e le formazioni (giro 3481); dopo la sconfitta suona «Tamburi di battaglia» (giri 3520-3521); con «📊 Misura» accesa il riepilogo porta l'attesa di ogni scena 3D (giro 3560). */ /* [7.999.797] Dopo la firma le visite mediche e l'arrivo al club si aprono subito, come la notte in albergo, il salotto dell'ultima notte di mercato, la consegna della fascia, la festa con la squadra e il presidente nello spogliatoio (giri 3525-3526, 3535-3537, 3544); la parata dello scudetto si apre subito anche senza podio o saltando il gala, e sul pullman i tifosi hanno sempre un volto (giri 3527, 3545-3547); dopo il calcio il pallone si vede alla velocità vera e i tiri partono da più lontano (giri 3511-3512); l'eroe si dispera senza avversari accucciati in guardia, resta di spalle sul gol subito, la camera resta dietro dopo il dribbling e sul gol del compagno (giri 3530-3532, 3554); chi viene saltato rincorre l'avversario un passo dietro (giro 3539); dopo una sconfitta solo tamburi e suoni di premio per le giocate riuscite (giri 3520-3521) */ /* [7.999.796] Il ritiro si apre col campo già visibile e i materiali pronti prima dei volti (giro 3498); la riunione tecnica, la conferenza stampa, l'intervista dopo la partita e la riunione del big match si aprono subito, già preparate nella Home (giri 3504-3506, 3534); l'intervista della settimana e il colloquio col mister sono pronti quando si aprono (giri 3492, 3524); gli stadi dei 32 grandi club hanno posti, copertura e angoli di quelli veri (giro 3528); nel colpo di testa il marcatore non copre più l'eroe (giro 3529); nella finta sul fondo l'eroe parte subito (giro 3486); la trama dei vestiti si dipinge una sola volta e si conserva sul telefono (giro 3478); la distanza del tiro è giudicata meglio (giro 3510); ogni scena ha il suo suono, con sigle per i momenti di carriera, partita che si sente e musica di fine stagione secondo il risultato (giri 3513-3516); una scena della settimana che finisce da sola non blocca più quelle dopo, e dopo il ritorno dall'infortunio la partita parte anche senza toccare «Salta» (giri 3538, difetti online dal 3437 e dal 3503); la notte in albergo, il salotto dell'ultima notte di mercato e la consegna della fascia si aprono in meno di un secondo (giri 3535-3537); niente più musica triste dopo le sconfitte: ogni momento ha il suo brano, i tamburi si sentono dal telefono e le dissolvenze sono intere (giri 3517-3519); la sala stampa dopo la partita resta una sola (giro 3506) */ /* [7.999.795] Quando la schermata «Ci siamo quasi» aspettava volti già pronti restava fino a 12 secondi sopra una scena finita: ora sparisce subito (giro 3467); la serata dei premi, la firma del contratto, il discorso del presidente, staff, nascita, matrimonio, scuola, ospedale e fisioterapia si aprono subito (da 2-13 secondi a meno di mezzo secondo: giri 3437-3438, 3466, 3489-3490); la partita finita non resta più in memoria (giri 3439, 3465); i gesti costruiti si conservano sul telefono (giro 3320); il portiere resta fra i pali sul colpo di testa defilato (giri 3433-3434); il compagno si piega prima di staccare di testa (giro 3484); nuove pause, ambienti e musiche del gioco, con i tamburi alla vigilia delle partite pesanti (giri 3493-3497); chi esulta non ha più avversari fermi in guardia accanto e in partita non si vede mai il viso del pacchetto (giri 3470-3471); nella finta e tiro l'eroe fa un passo vero prima di calciare (giro 3485); il ritorno dall'infortunio e l'ultima in casa si aprono in meno di un secondo (giro 3503) */ /* [7.999.794] I bambini delle scene 3D hanno viso, capelli e proporzioni da bambini, diversi per età (giro 3460); la partita finita non resta più in memoria e le scene si aprono prima (spogliatoio, pullman e aereo pronti al tocco, calzettoni e abiti conservati sul telefono, persone e mani più rapide, file scaricati dalla Home: giri 3444, 3450-3454, 3463-3464, 3319); tocco, Home e «Vai al prossimo momento» più rapidi, motore della partita più leggero (giri 3445-3459); quando un compagno segna sul cross alza le braccia e segna chi è sul cartello ASSIST (giri 3423-3424); dopo il gol la mano del compagno arriva sulla spalla del marcatore (giro 3469); chi ruba il pallone su una finta scappa di corsa e l'eroe lo insegue subito (giro 3483); nello spogliatoio le mani dei compagni scendono da sopra la coscia (giro 3488) */ /* [7.999.793] In partita i giocatori si vedono sempre, anche se il volto non è ancora pronto (giro 3468); l'avversario non scatta più al via dell'esito e a fine azione nessun corpo salta (giro 3432); nell'abbraccio del compagno dopo il gol gomiti piegati e mani ai fianchi (giro 3429) */ /* [7.999.792] Le scene 3D si aprono prima: parata, serata di presentazione e autografi si montano prima del tocco, gli abiti si dipingono in un processo a parte e restano dopo un aggiornamento, la prima scena scarica 5 MB in meno (giri 3441-3443, 3435-3436, 3399); le scene chiuse non restano più in memoria (giro 3398); sotto il velo «Si entra in campo» il giro 3D si ferma (giro 3318); dopo una chiusura riuscita l'eroe riparte senza sfiorare chi ha perso il pallone, e se l'intervento fallisce l'avversario riparte mentre l'eroe si allunga (giri 3422 e chiusura); le braccia sono lisce anche da vicino, senza gradino al gomito (giro 3427) */ /* [7.999.791] Nelle scene 3D i volti arrivano già pronti (1000 file, il sito cresce di 80 MB) e nessun personaggio ha più il viso predefinito (giri 3396-3397); dopo una finta persa l'eroe torna subito sul pallone e insegue, e dopo un contrasto vinto non resta più sul bordo dello schermo (giri 3420-3421); sui bambini applausi veri, maniche corte sopra il gomito e strisce nitide (giri 3408-3409, 3425-3426); sul cross da lontano l'eroe colpisce di testa quando il pallone arriva */ /* [7.999.790] Salti-274 giudica il calcio col pallone lontano e la «Conclusione di prima» tiene il pallone ai piedi dell'eroe (giri 3403, 3404); sui bambini niente macchia sotto il colletto e l'ingresso si giudica sempre (giri 3405-3407); tredici controlli del 3D riparati, abbraccio più dolce e portiere puntuale sul cross e sul colpo di testa (giri 3367-3369); il gioco in inglese è pronto ma spento (giro 3410); la grafica 2D della partita è più pulita (giri 3326, 3328, 3329) */ /* [7.999.789] In carriera i minuti corrono veloci fino al primo highlight (giro 3281); all'apertura di stagione la conferenza stampa e la partenza per il ritiro sono scene 3D (giri 3341, 3342); abbraccio allo scambio di maglia a mezzo passo, con i gomiti piegati e non a specchio (giro 3323); il compagno vicino si scansa quando l'eroe fa la finta e parte (giro 3402); nella scena dell'addio padre e figlio si tengono per mano (giro 3389); alla firma del contratto la mano del presidente si posa sulla spalla dell'eroe e diciotto controlli del treno grande tornano a misurare il gioco com'è (giro 3395) */
/* [7.999.788] Le finte e i velo restano a un piede a terra, il pallone alto di un compagno vicino sale meno e scende con calma, dopo il lancio e la chiusura vinta l'eroe riparte subito e la camera lo tiene nello schermo (giri 3375, 3376, 3377, 3378, 3379, 3400, 3401); in partita nessun corpo scatta o sterza di colpo e chi va sul pallone resta largo dal portiere (giri 3365, 3366); mano che abbraccia sulla spalla, sposa col bouquet, fisioterapista che tocca la gamba, mano sulla valigia, maniche senza spacchi, occhi e sopracciglia dei bambini (giri 3358, 3359, 3385, 3386, 3387, 3388); bambini biondi con i capelli visibili, scritte «Fondazione», «Area medica» e «Forza campioni» dentro lo schermo, maglie appese come quelle indossate, mano e foglio interi alla firma del contratto, mister in tuta più leggero in memoria (giri 3380-3383, 3390-3394) */
/* [7.999.787] Chi vince il contrasto porta via il pallone correndo e chi batte parte senza scivolare, il doppio passo da fermo gira il piede sopra il pallone (giri 3347, 3348, 3349); eliche del drone, parata e corsa estiva sul cordolo, cappuccio e colletto dritti in mezzo alla schiena (giri 3355, 3356, 3357); il difensore che esce palla al piede gira intorno al portiere a terra (giro 3365); fisioterapista con il polso giusto e palloni tondi (giri 3363, 3364); serata di beneficenza con sipario e scritta «Fondazione» dentro lo schermo anche per i club dal colore quasi nero o dal nome lungo, tute nere e gialle dei club con i colori giusti, targa del pullman e striscione della scuola calcio al loro posto (giri 3371, 3372, 3373, 3374, 3380, 3381) */
/* [7.999.786] Dopo il gol l'eroe salta come una persona, si piega, stacca e atterra sulle gambe, e sul colpo di testa si carica prima di staccare (giri 3345, 3346); tiro o testa troppo alti finiscono fra i tifosi invece di fermarsi a mezz'aria (giro 3305); chi corre sul tapis roulant guarda avanti e gli alberi del ritiro hanno il tronco (giri 3339, 3340); stemma vero del club nell'ufficio del mister, sul pullman, sul tappeto dello spogliatoio, sul prato e nella firma (giri 3352, 3354, 3361); fascia e banda dei bambini e della maglia scambiata con i colori giusti (giri 3351, 3353); spogliatoio con le targhette avvitate e fisioterapista senza macchia al fianco (giri 3360, 3362); [7.999.785] Nel ritiro niente giocatori a T o che scivolano fra una pagina e l'altra (giro 3337); manica cucita alla maglia, polsino, palmo sulle cosce e spalla del fisioterapista senza spigolo (giri 3312-3315); nel ritiro la squadra guarda l'obiettivo nella foto (giro 3338); le frasi in partita dicono sempre il punteggio giusto e il riquadro dei momenti salienti resta fermo (giri 3193, 3194); «Velo e tiro» mostra di nuovo il velo e chi chiude un dribbling perso arriva sul pallone (giro 3298); scritte sui muri, stemmi nei pannelli e numeri leggibili con ogni colore di club (giri 3334, 3335); un difensore in pressing non passa piu' dentro il portiere a terra (giro 3304); l'autista del pullman arriva senza fermare la scena (giro 3317); [7.999.784] Il gioco non perde piu' le righe di un giro gia' fatto (controllo automatico dopo ogni unione) e i compagni convocati tornano raccontati (giro 3321); «Sostieni il progetto» torna anche nell'app Android, piu' discreto, con «Problemi e idee» e la versione in una riga in fondo ad Adesso (giro 3322); l'eroe che esulta in scivolata non scatta in avanti e il braccio dell'arbitro non salta (giri 3302, 3303); colpo di testa con la frustata e guardia prima del contrasto (giri 3296, 3297); gomito piegato senza spicchio scuro, scritte dei club leggibili con ogni colore, pubblico con capelli lisci (giri 3308, 3309, 3310); nella riunione il volto del mister e' pronto e i giocatori hanno la stessa tuta, la croce rossa solo a chi cura (giri 3331, 3332, 3333); l'ingresso in campo dura i suoi secondi anche sui telefoni lenti (giro 3283); [7.999.783] Rimesse le righe dei compagni convocati (telecronaca, avviso, acquisto in rosa) perse in un'unione; Nel rigore e nella punizione il punteggio sale quando il pallone entra in rete e «PARATA!», «PALO!» e «Fuori!» aspettano l'arrivo del pallone (giro 3301); nei passaggi la gamba carica indietro, colpisce e accompagna, e il pallone parte dal piede (giro 3295); pantaloni e maniche delle tute non sembrano piu' strappati o strozzati e i bambini hanno l'orlo dritto e le fasce intorno alla manica (giri 3287, 3288, 3306, 3307); braccia: polsi dritti, spalle al loro posto e niente macchia scura nella piega del gomito (giri 3199, 3311); [7.999.782] La schermata di apertura del gioco e' la copertina col giocatore (giro 2996) e i caratteri del gioco tornano anche sul sito e nell'app, che da qualche versione usavano quello del telefono; giro 3270: nel rigore il piede d'appoggio tocca il prato e resta fermo mentre l'altro calcia; giro 3285: nella foto ricordo degli autografi il telefono del tifoso non sembra piu' un cappello nero; giro 3286: le bandierine dei tifosi hanno l'asta e stanno in mano; giro 3294: dopo un dribbling riuscito con occasione l'eroe scappa verso la porta col pallone al piede; [7.999.781] Compagni ed ex compagni ritrovati in Nazionale o arrivati nel tuo club: ora li vedi con il volto, lo stemma e la vostra storia insieme (giri 3243, 3244, 3274); giri 3267-3269: nella festa del gol i compagni non tremano, le braccia non scattano e a fine azione nessuno sparisce mentre e' inquadrato; giro 3279: la scena 3D non lampeggia nera quando prende il posto del campo; giri 3289-3293: nel contrasto il pallone parte appena il piede lo tocca, nessuno attraversa pali e reti, nella rovesciata il piede colpisce il pallone, sul colpo di testa il pallone arriva dall'alto e dopo un anticipo vinto l'eroe riparte subito; giri 3197-3199: braccia nel verso giusto nelle esultanze e una regola sola per le braccia di tutti i corpi; giro 3284: corpi copiati senza dati inutili; [7.999.780] giro 3300: nell'app Play non c'e' piu' «Sostieni il progetto» ne' il link a PayPal (sul sito resta), per non rischiare con le regole di Google sui pagamenti; giri 3258-3260: premiazione, festa e scambio di maglia non si fermano piu' a costruire il mister nel primo fotogramma, nello slalom del ritiro nessuno scatta di lato e nella festa dello spogliatoio il secchio vuoto sta fuori dai corpi e cade col peso vero; giri 3264-3265: il colpo di testa in corsa e' uno stacco vero (salta 60 cm e colpisce a 2,20) e vinto il pallone in scivolata l'eroe riparte subito senza correre sollevato dall'erba; giro 3273: mentre scegli il matrimonio si preparano i volti di compagni e padre, cosi' si apre con gli invitati gia' pronti; [7.999.779] giro 3257: i volti dei tifosi del murale si preparano in Home e mentre si legge l'invito, cosi' il murale non mostra piu' visi provvisori (sul telefono lento di prova 9,8 s contro 17,2); giro 3263: nell'uno-due e nei passaggi corti il pallone resta a terra (saliva a 1,66 m per un compagno a 10 m, ora 0,38); giro 3266: nella festa di un gol decisivo i compagni arrivano di fianco all'eroe e non gli passano piu' davanti al viso; [7.999.778] giro 3214: nella festa dopo il gol il compagno accanto mette la mano sulla spalla dell'eroe e due compagni che si incrociano non si scambiano piu' di posto in un lampo, e sul gol subito la telecamera arriva in tempo sulla porta; giro 3219: al tetto dei 12 s il campo 2D resta finche' la scena 3D si vede, niente stacchi neri (su un telefono carico il campo puo' restare fino a 25 s invece di 12); giri 3255, 3261, 3262: dopo il calcio nessun avversario passa dentro l'eroe, su passaggio e cross il marcatore non e' disegnato addosso al pallone e dopo un lancio la gamba si ferma all'anca; giro 3256: fuori dal campo le persone non inquadrate non si disegnano piu' (meno lavoro grafico in spogliatoio, presentazione e ritiro); [7.999.777] giri 3229-3231: l'avambraccio non buca piu' il polsino del guanto del portiere, l'arbitro entra col suo volto vero e nella parata le copie dei capelli passano da 14 a 2 (meno memoria); giro 3236: nella conferenza stampa domanda e risposte compaiono subito e la sala si completa dietro; giro 3192: col testo del telefono molto grande la partita 2D non taglia piu' la voce del commentatore ne' sovrappone i numeri; giri 3252-3254: col pallone fra i piedi l'eroe tira o passa subito e nel passaggio non supera il pallone prima di calciarlo; [7.999.776] giri 3213, 3251: nel rigore il tuo giocatore prende una rincorsa vera di cinque metri e la vedi tutta, col pallone fermo sul dischetto fino al colpo (la scena del rigore dura circa 1,4 secondi in piu'); nel dribbling perso l'eroe parte subito, il pallone rubato resta basso senza rimbalzi e senza salti quando il difensore lo prende; [7.999.775] giri 3202, 3203, 3204, 3212, 3238, 3239: nei contrasti l'eroe parte subito, arriva sul pallone con i passi e lo tocca col piede, e il pallone vinto resta a terra vicino a lui; i cross dell'eroe si calciano in corsa e dopo il passaggio l'eroe continua l'azione; le qualificazioni mondiali si chiamano per nome in intestazione, disco di centrocampo e sala stampa; il cartello dell'intervallo non copre piu' il gioco a 2x e nei soli salienti; [7.999.774] giri 3226, 3227, 3228, 3232, 3235: nel colloquio col mister (anche dentro Vai al prossimo momento) non compare piu' il viso predefinito; la Notte dei Premi non resta ferma mentre si preparano i presentatori; nella carta Prossima di coppa niente classifica ne frasi di campionato; l'intervista prima della partita sta nella sala stampa 3D; [7.999.773] giri 3019, 3211, 3216, 3220-3222, 3225, 3232: la prima schermata di chi non ha una carriera e' lo stadio pieno con il tuo calciatore che esulta e un solo tasto per cominciare; sui telefoni i bordi del 3D sono lisci e l'ingresso in campo e la festa restano a piena definizione; la punizione ha la rincorsa vera col pallone fermo e la respinta rimbalza sulla barriera; nelle scene fuori dal campo l'attesa non riempie piu' tutto il riquadro; agli autografi la foto ricordo aspetta tutti i tifosi anche su un telefono lento; nella carta Prossima di coppa non c'e' piu' la classifica del campionato; [7.999.772] giri 3144, 3191, 3201, 3205, 3210, 3211, 3137, 3223, 3224: le maglie dei giocatori che non si vedono lasciano la memoria grafica e tornano identiche quando servono; nel rigore in area restano solo tiratore e portiere e il pallone sta sul dischetto; sui gol il pallone non attraversa piu' il portiere in tuffo; nella punizione il tuo giocatore prende la rincorsa e calcia; nel colpo di testa lo stacco si vede e il pallone parte dalla fronte; quando il club rifiuta il rinnovo non mostra piu' la sua proposta; una telecronaca lunga col testo grande non resta tagliata sui telefoni lenti; la coppa ha due manici e una base; la festa di fine partita non e' piu' coperta da pali e rete; [7.999.771] giri 3142, 3184, 3190, 3200: il 3D non resta sgranato (definizione mai sotto 1,0, risalita a 30 fotogrammi al secondo); chi corre palla al piede ha il pallone che rotola a terra davanti ai piedi; ai bambini dell'ingresso si aspetta il modello prima di mostrarli; nella partita 2D sul telefono la parte bassa resta ferma; [7.999.770] giri 3176-3183, 3190, 3196: nello spogliatoio e nella presentazione mani e piedi non scattano più (alzata dalla panca, cerchio, primo passo, capitano che parla, saluto); se la memoria grafica del telefono è piena la testa non diventa nera; nella riunione tecnica chi indica ha il braccio dritto e chi ascolta le braccia lungo i fianchi; sul telefono in verticale la partita 2D resta ferma in basso; [7.999.769] giri 3153-3154, 3168-3169, 3173, 3185, 3190, 3195: nell'abbraccio dopo il gol chi abbraccia scansa le braccia del marcatore e il quarto compagno arriva davvero; dopo un passaggio o un cross sbagliato la camera resta sull'azione e sul gol su passaggio tira il compagno scritto sul riquadro; nella partita 2D sul telefono la parte bassa non balza più; il salto settimane ha i numeri 1-4 sempre attivi; l'avvio su rete lenta è ancora più leggero; [7.999.768] giri 3164-3167, 3171-3172, 3175: chi applaude non attraversa le dita dell'altra mano; negli highlights la camera non taglia l'eroe sul calcio d'angolo, resta su chi ha segnato dopo l'assist e non taglia l'avversario nell'esultanza; l'avvio su rete lenta è più rapido (carriera nel secondo file) e l'avviso «Rete lenta» non viene coperto; controlli riparati; [7.999.767] giri 3141, 3158-3159, 3162-3163, 3170: i gesti dei giocatori occupano memoria solo quando partono (−110 MB a partita); la camera resta dietro l'eroe quando ruba il pallone e sul tiro del compagno parato; l'autista tiene le mani sul volante senza polsi piegati; chi cammina nelle scene non scatta più col ginocchio; la prova dell'avvio misura ciò che il menu aspetta; [7.999.766] giri 3152, 3135, 3157, 3160-3161: nelle discese sulla fascia la camera resta dietro l'eroe verso la porta; nella contestazione e davanti al murale chi aspetta in piedi tiene le braccia lungo i fianchi; il treno grande della notte torna a partire (il custode scriveva «partito» senza scaricare main); controlli di braccia e tuffo di nuovo capaci di vedere il difetto, zona mista e bordo campo allineati; [7.999.765] giri 3148-3151, 3156, 3134, 3140: chi applaude batte davvero le mani in tutte le scene e nella lite dello spogliatoio nessuno tiene le mani giunte, la testa non scatta più in zona mista, a bordocampo e alla festa, in vacanza, matrimonio e preparazione estiva i volti sono già pronti, dopo un contrasto vinto o un cross parato la camera resta sull'azione; misura: da dove vengono i 100 MB in più di memoria; [7.999.764] giri 3122, 3155, 3147, 3133: nei minuti decisivi dopo un tiro o un colpo di testa fallito la camera resta dietro l'eroe, sul gol del compagno dopo il suo cross chi segna, il portiere e la porta restano nel quadro, le mani nelle scene 3D non fanno più salti di un fotogramma, e il cambio di tiratore ai rigori ha sempre il suo stacco anche sui telefoni lenti; [7.999.763] giri 3121, 3127, 3145-3146, 3091-3092: nei cross lunghi il pallone e chi lo riceve restano nel quadro, la consegna della fascia ha inquadratura libera, braccia naturali e applausi veri, i capelli chiari in ritiro e sul pullman hanno la tinta giusta, le mani del fisioterapista il colore della sua figurina; nuovo controllo che la memoria resti ferma dopo la terza partita; [7.999.762] giri 3076-3077, 3033-3037, 3098-3103, 3062-3068, 3089-3090, 3120, 3131, 3132: le scene 3D fuori campo mostrano meno il viso dell'eroe e più il luogo e le altre persone, si aprono prima dopo la partita e i modelli già controllati non tornano in rete (sw.js); il campo 2D non resta nero tornando nell'app, il tasto Inizia Stagione non va a capo a 360 px; dopo il cross il compagno che tira resta nel quadro; il presidente alla cena ha il suo viso; prove riparate; [7.999.761] giri 3095, 3118-3119, 3124-3126, 3130: l'esultanza di un gol normale è a figura intera con i compagni e la curva, nei contrasti e nei cross la camera sta più bassa; in parata le ombre stanno sotto le scarpe, i bambini hanno pantaloni lunghi veri; quindici difetti di due stagioni giocate (apertura su telefono piccolo, marcatori, testi del club lasciato, presidente dopo prestito, procuratore); nella riunione tecnica la felpa non è più bucata; [7.999.760] giri 3108-3112, 3123, 3115-3117, 3128-3129, 3042, 3031: spogliatoio e festa visti da vicino con passi naturali e sguardi in macchina, interviste e colloqui con gesti e postura più naturali, cornice dell'ufficio che non attraversa più il braccio del mister, volti già pronti a firma/zona mista/autografi, tifosi del ritiro con le gambe intere; prove di tiri e ripresa riparate; [7.999.759] giri 3039-3041: il gioco si carica in due file (la Home a freddo passa da 9,7 a 5,4 s) e i caratteri escono dalla pagina in un file a parte; versione tutta sua, si toglie con un solo passo; [7.999.758] giri 2982-2983, 3093-3094, 3073, 3113-3114, 3085: il viso grande dell'eroe resta solo quando la notizia è lui (nelle finestre, in Home, al fischio finale, nelle offerte e all'arrivo al club si vede ciò di cui si parla); esultanze con le mani davvero dietro le orecchie e le ginocchia sull'erba nella scivolata; nel ritiro e alla festa mani e braccia hanno il colore del viso; [7.999.757] giri 3082-3084, 3087-3088: nell'avvio di stagione si parla davvero col presidente (tre domande, tre risposte) e a ogni passo c'è l'immagine di ciò di cui si parla, non sempre il volto dell'eroe; meno memoria (testo del programma a un byte per carattere, 11 MB in meno; volti pronti senza appunti di cottura, circa 12 MB in meno; schermate della carriera chiuse non restano in memoria); [7.999.756] giri 3031-3032, 3058, 3071-3072, 3081, 3086: l'apertura di stagione parte dai passi uno alla volta («Completa»), «Veloce» resta come tasto; nelle punizioni la barriera è al completo dal primo istante; se il telefono perde la memoria grafica i ricci non restano neri; la prova del disegno sotto l'attesa «Si entra in campo» non rifà il lavoro nella prima azione; sui telefoni lenti la folla passa a sagome sotto il campo 2D e non nel mezzo dell'azione; [7.999.755] giri 2981, 3056-3057, 3074-3075: nelle esultanze l'eroe ha i pugni chiusi e i gomiti raccolti, niente mani sui fianchi dopo il gol; pressing e chiamata in corsa non si costruiscono più in mezzo all'azione; i 22 bambini dell'ingresso in campo nascono uno per volta (390 ms in meno in un fotogramma); i tempi dell'ultimo ingresso in campo si leggono in Opzioni sotto la versione; [7.999.754] giri 3059-3061, 3069-3070: i volti in preparazione non si buttano più se si chiude presto una scena 3D (riapertura infermeria 16 s → 8,5 s); sopra il colletto non spariscono più pezzi di collo (punte nere e puntini sulla gola); nella riunione tecnica il gomito di chi parla sta più distante dal vice; [7.999.753] giri 2964, 2986b, 3054-3055: nei soli momenti salienti il campo 2D fra due azioni dura meno (il 2986 allungava la partita di 43 s, ora circa 20); la stessa partita sceglie le stesse schede di riserva a ogni velocità del telefono; i giocatori lontani si aggiornano a turno (al massimo 16-18 corpi per fotogramma invece di 23 e 4 alternati); i capelli scuri dei giocatori stempiati non escono più castani o grigi; [7.999.752] giri 2963, 2974, 3025: «Si entra in campo» è più rapido (dal tocco all'ingresso 12,8 s contro 17 s, la percentuale non si ferma più per 3-5 s e arriva a 100); la musica resta compressa e si decodifica solo quando suona (audio in memoria da 113 a 25 MB); vista di lato la barba resta folta fino all'orecchio e del colore della figurina, senza macchia arancione; [7.999.751] giri 2973, 3026: la partita è un po' più leggera quando la scena cambia (una visita sola invece di tre); l'icona dello stadio è un campo visto dall'alto, non più una torta, e gli edifici che non sono stadi hanno il palazzo; la ricevuta d'acquisto di un modello 3D esce dal repository pubblico; [7.999.750] giri 2972, 3017, 3046-3047, 3053: nei momenti che contano, con il contrasto vinto e il pallone lontano o il passaggio intercettato, la camera resta dietro l'eroe verso la porta senza girare sulla tribuna; volti pronti nei primi provini, alla prima partita e nella parata sui telefoni lenti; sui telefoni lenti i volti della partita si preparano a mezza definizione e lo scheletro non si cerca più nel corpo a ogni fotogramma; al fischio d'inizio il pallone resta al centro; [7.999.749] giri 2986, 2979-2980, 3016, 3028, 3038, 3043-3045, 3048-3052: fra due momenti si vede il campo 2D, poi subito la scena 3D (niente schermata rossa e verde); data la coppa il capitano abbassa le braccia e chi esulta ha i polsi dritti; il cross sbagliato esce sul fondo senza spegnersi davanti alla porta, la punizione in area viaggia come un cross vero e il cross bloccato entra nelle mani del portiere senza accelerare in aria; volti pronti anche nelle scene improvvise; icone dell'app più leggere; sui telefoni lenti la definizione della scena scende solo se serve, il mixer dei corpi lavora meno e dopo una partita storta il pubblico 3D torna da solo; su PC a tutto schermo la partita ha cronaca e pagelle vive a destra; [7.999.748] giri 2989, 2988, 2990-2992, 3018, 2977-2978, 2969, 3013-3015, 2922, 3024: nei momenti salienti il campo 2D si vede davvero; dopo la partita e a fine stagione bastano una o due schermate invece di cinque; i due cronisti accompagnano chi comincia; i corpi hanno l'omero della lunghezza giusta e la manica corta poggia sul braccio alzato; sul cross il compagno colpisce di testa al volo senza fermarsi sulla fronte; i volti sono pronti già nelle scene 3D; il matrimonio si costruisce un invitato alla volta (pagina ferma 17 → 3 s); «Si entra in campo» dice cosa prepara e a che punto è; [7.999.747] giri 2987-2989: nei soli momenti salienti il campo 2D resta a piena luce e si muove (prima era coperto da un velo quasi nero e i minuti passavano con lo schermo nero), con la scritta e «Torna al campo» in una fascia sotto; [7.999.746] giri 2995, 3000-3004, 3018, 2987, 2962, 2967-2968, 3008: l'apertura è un filmato girato dal gioco vero e parte subito anche con la rete lenta; i primi passi nel Filo sono guidati (la vigilia dice il provino giusto, il tasto Avanti resta in vista con la tastiera aperta, i due cronisti accompagnano chi comincia, volti subito anche su un telefono lento); nei soli momenti salienti il tasto «Torna al campo» sta in mezzo allo schermo e la scelta prima del fischio dice cosa non si vede; il tiro fuori passa la linea di fondo senza bloccarsi e il tuffo non si chiama più «Conclusione centrale»; nell'abbraccio di gruppo niente braccia tese a croce verso un compagno lontano; [7.999.745] giri 3005-3007, 2280, 2960-2961, 2966, 2975-2976: in Adesso restano sempre in vista Sostieni il progetto e Problemi e idee, e le Opzioni sono rifatte per gruppi; il procuratore conosce già la tua squadra del cuore e non te la chiede più; negli stempiati i capelli scendono davanti all'orecchio e si uniscono alla basetta, sparisce la lineetta scura sul collo; il compagno servito lontano corre verso l'area e calcia col pallone sul piede, niente testa da 40 metri; alla prima parata il volto dell'autista è già pronto e le giacche si disegnano senza conti ripetuti, vestire i corpi 3D costa circa il 28% di processore in meno; [7.999.744] giri 2956-2959, 2965, 2970-2971, 2985, 2886, 2797: i tiri deviati partono dritti dal piede, il gol del compagno entra in rete con la sua velocità, il tiro parato del compagno arriva sui guanti e il rallentatore dell'esito entra a poco a poco; dopo un passaggio intercettato la camera resta dietro l'eroe; nell'esultanza il compagno non copre più lo schermo; un doppio tocco su Gioca non copre più il campo 2D tra le azioni; il tasto Partita in tribuna dice quale gara salti; nella nuova interfaccia le finestre degli impulsi, dello spogliatoio, del mister e delle offerte hanno un luogo nei colori del club e il volto grande di chi parla, in basso sul telefono; [7.999.743] giri 2907-2909, 2821-2822, 2797: il ritiro si apre più in fretta coi volti già pronti; la croce rossa torna solo sulla polo bianca di chi cura; i titoli degli highlight non si ripetono e le giocate offerte variano; sipario di caricamento delle scene col disegno nuovo, tasto della controproposta visibile, la freccia Indietro sull'offerta di trasferimento vale Ci penso; [7.999.742] Il filo, la nuova interfaccia, è acceso per tutti: una grafica sola in ogni schermata, la freccia indietro del telefono ti riporta alla schermata precedente, cronaca della partita senza emoji; il ritiro si vede in grande con un bosco vero intorno al campo; i tifosi scrivono e cantano nella lingua del loro Paese coi nomi nuovi dei club; la punizione respinta sbatte davvero sugli uomini della barriera; [7.999.741] giri 2885, 2905, 2934, 2937-2938, 2950-2952: l'estate si vede in 3D (vacanza, preparazione, scuola calcio) e non è mai la stessa due anni di fila, con la compagnia che segue la tua vita; se resti fuori dalla convocazione due gare di fila, la terza ti porta in panchina con ingresso nel finale; il ritiro ha un bosco vero intorno al campo; il compagno che riceve spalle alla porta si gira col pallone al piede; capelli biondi e rossi col colore giusto fuori partita; pantaloni della tuta dritti; [7.999.740] giri 2745, 2903-2904, 2933, 2936: nomi dei club francesi e di dodici club di altre leghe resi leggibili e lontani dai marchi veri (Firenze e Cremona restano come sono), con migrazione dei salvataggi; l'aereo della squadra con ali, porte, finestrini e scaletta rifatti; lo studio del sorteggio con luci, parete e riflessi nuovi; il colpo di testa murato parte deciso; capelli chiari senza chiazze color pelle; [7.999.739] giri 2745, 2819-2820, 2931-2932, 2935, 2797: i club francesi hanno nomi antichi o di regione, più riconoscibili e furbi; su cross e angoli colpisci di testa da una distanza vera senza il portiere addosso; la punizione rasoterra che prende il palo corre davvero a terra sotto la barriera; l'eroe resta intero nel quadro dopo il tiro e la finta riuscita mostra la porta davanti; capelli corti crespi con ciuffetti veri; «Il filo» (spenta): il tasto Indietro del telefono torna alla schermata precedente; [7.999.738] giri 2930, 2929, 2920, 2794-2799, 2810: tiri da posizione defilata: il pallone va dritto verso la porta ed entra senza cambiare strada; capelli scuri con fascia di luce, non più un casco; il velo d'ingresso è più corto (gli oggetti nascosti si preparano dopo, nel gioco in 2D); in prestito il procuratore non parla più di scadenza; «Il filo», la nuova interfaccia, resta spenta (si prova con ?filo=1); [7.999.737] giro 2928: tuta e giubbotto disegnati bene anche di spalle, con colletto rivoltato, sprone curvo, cuciture e filetto del club; [7.999.736] giri 2867, 2926-2927: quando ti prepari a tirare il portiere si mette dal tuo lato, invece di lasciare aperta la porta dalla parte sbagliata; camici, giacche e polo disegnati bene anche di spalle, calzoncini di chi è seduto con cavallo, cuciture e pieghe; [7.999.735] giri 2866, 2896-2899, 2900-2902, 2925, 2485: di testa hai la porta libera davanti e la punizione a giro non passa addosso ai compagni, ombra sotto ogni scarpa nelle scene fuori partita, presentatori della Notte dei premi in smoking e con gambe, capelli e scarpe veri, scarpini con fascia e cuciture; [7.999.734] giri 2864-2865, 2892-2895, 2484: correzione di un difetto online (durante la scelta del tiro un compagno poteva scattare di colpo di 24 metri): quando tiri i compagni lasciano libera la linea fino alla porta e chi serví vicino alla porta tira da più lontano; tute con tasche e cerniera, calzoncini con banda del club, giubbotti e felpe, scarpe vere con suola e lacci per chi è in tuta o in abito; [7.999.733] giri 2860-2863, 2871-2878, 2884, 2888, 2890-2891, 2483: sui cross e sui calci d'angolo arrivi di corsa sul pallone, dopo un cambio di club niente altre offerte fino alla finestra successiva, le domande dopo la partita non si ripetono, bordi di scarpini, maniche, camici e giacche disegnati più puliti, sedie, piedi e inquadrature delle scene di vita più naturali; [7.999.732] giri 2847-2849, 2836-2839, 2857-2859, 2868-2870, 2883: il tiro parte forte e rallenta in volo come un pallone vero, mentre calci il difensore non ti copre e i compagni ti lasciano libera la corsia, il fisioterapista massaggia con la schiena dritta, il ragazzo del vivaio si ferma senza strisciare i piedi, l'ombra sotto i bambini è piccola e morbida, il viso dell'autista ha il colore giusto, giacca e camice si chiudono con orlo e bottoni, i pantaloni di tute e completi hanno riga e pieghe, da solo con la casa nuova guardi le chiavi e alzi il viso, dal mental coach sei in felpa, «Non ora» sulle offerte di sponsor vale per ogni fascia; [7.999.731] giri 2794-2799, 2810: la nuova interfaccia «Il filo» entra nel gioco con l'interruttore SPENTO (chi gioca non vede differenze; si prova aggiungendo ?filo=1 all'indirizzo); valgono per tutti tre correzioni (il risultato della partita non è più tagliato col testo grande, i tasti crescono subito quando si accende il testo grande, le cifre di quattro numeri restano com'erano) e l'avviso dopo una scelta dice la fiducia del mister vera, non un +8 che resta fermo sotto il tetto; [7.999.730] giri 2829, 2835, 2854-2856: i monumenti della città si vedono anche in aereo, pullman, autografi, ufficio, presentazione e scuola calcio (a Roma Colosseo, San Pietro e Vittoriano insieme), nella serata di presentazione i visi hanno il colore giusto in ogni festa, il giubbotto non ha più la cucitura a denti di sega, le pieghe fra le dita sono ombre e non macchie rosse, niente trattini scuri sulle cuciture degli abiti; [7.999.729] giri 2757, 2758, 2817, 2828, 2833-2834, 2845-2846, 2685, 2826-2827, 2853: la parata passa davanti ai monumenti veri della tua città (50 monumenti in 3D per le città italiane, due o tre per ognuna delle 24 estere), nella presentazione e al ritiro le gambe e i passi sono naturali, quando calci il difensore non ti sta più addosso e il tiro a giro da vicino gira un terzo in meno, dopo l'assist i compagni abbracciano subito, la maglia non ha più scalette né angoli sulla spalla, medico e fisioterapista hanno i capelli castani; [7.999.728] giri 2482c, 2825, 2832, 2850-2852, 2786-2787, 2823-2824, 2830-2831, 2763 (seguito): la partita finita non resta più in memoria fino alla successiva (Home dopo la 2ª partita da 542 a 169 MB), nella premiazione i giocatori stanno a gambe naturali, a titolo vinto la conferenza chiede del trionfo e non della volata, i tifosi della parata hanno volti diversi, la basetta dei rasati e l'angolo della barba sono puliti, nelle scene di tiro il compagno non sta addosso all'eroe e dopo lo scambio col compagno si tira dal limite dell'area; [7.999.727] giri 2763, 2777-2778, 2789-2791, 2804-2805, 2812-2814, 2816, 2818: la riunione tecnica in 3D prima delle partite importanti, il campetto dove hai cominciato, la notte prima della finale, l'ultimo giorno di mercato, il ritorno dopo l'infortunio lungo e l'ultima partita in casa col figlio per mano (visibili anche con i momenti salienti), la sciarpa stretta fra le dita nella firma, il tiro al volo da cross con la camera dietro l'eroe, otto azioni scritte a mano che partono da 15 metri in su; [7.999.726] giri 2437, 2482b, 2749, 2760, 2762, 2766-2768, 2769, 2773-2776, 2780-2783, 2785, 2808-2809: la freccia «Vai al prossimo momento» sta fissa sopra le schede, chi conclude di piede tira da più lontano e la festa dopo il gol è a velocità umana, la fiducia del mister dai voti non regala più il posto da titolare, la maschera dell'ossigeno segue il viso, il ginocchio non scatta nel ritorno in fila, sul cross la camera sta dietro chi colpisce, i rasati sono uniformi e l'attaccatura senza bordo arancione, dopo una serie nera i tifosi ti aspettano ai cancelli e c'è la lite nello spogliatoio; [7.999.725] giri 2702, 2728, 2756, 2764-2765, 2779, 2784: nella mischia dopo il cross mancato il difensore parte subito sul pallone, chi intercetta passa a distanza giusta, mentre una scena 3D si prepara vedi i colori del club e non lo schermo nero, i capelli lisci hanno ciocche vere, dopo il gol del compagno la camera torna su chi ha segnato e dopo un contrasto vinto l'eroe riparte col pallone; [7.999.724] giri 2437, 2629-2630, 2690, 2701, 2712, 2745-2748, 2758-2759: la fiducia del mister sale e scende coi voti, il brindisi seduto e l'esultanza col pugno sono più naturali, il pressing parte anche da fermo, la camera nel contrasto da vicino sceglie il lato libero, i nomi dei club nella lista dei salvataggi seguono i nomi nuovi e in testa alla Home sta tutto ciò che chiede una decisione; [7.999.723] giri 2300, 2684, 2741, 2744, 2752-2753, 2761: la scivolata sulle ginocchia si vede, nel contrasto perso e nel cross dal fondo la camera tiene insieme eroe, avversario, porta e portiere, sui ricci castani non c'è più la riga color pelle sulla cima della testa, il titolo dopo il provino parla dell'interesse dei club e il pallone rinviato negli highlight resta coerente con la partita; nella settimana della chiamata in prima squadra la card Prossima mostra la partita giusta; [7.999.722] giri 2679-2683, 2706, 2724-2727, 2739-2740, 2742-2743, 2750-2751: l'esultanza dell'eroe non resta mai ferma a braccia giù o a T, di spalle verso la curva festeggia con gesti che si vedono e l'arbitro non gli sta davanti; sui telefoni lenti i tifosi hanno i colori del club; il portiere sta in guardia sul tiro del compagno, chi corre gli gira intorno e si rialza prima dopo la parata, con il nome sul corpo; ciuffo, codino, ricci e afro dei capelli giusti; scambio col compagno alle spalle e duello perso con la camera dietro l'eroe; la linguetta dei cartellini aspetta la fine della scelta e il tasto Gioca mostra il nome dell'avversario intero; [7.999.721] giri 2482, 2543, 2708-2711, 2718, 2723, 2738: il tiro del compagno tiene una velocità costante, il cross arriva sulla testa senza lo scatto finale, quando ti saltano il pallone continua a rotolare, il compagno porta il pallone e crossa per il terzo uomo e i gol di testa nascono in area; la barra «Vivi la settimana» non copre più «Non ora»; sulla fascia non si vede più il retro dei cartelloni; i capelli visti dall'alto sono a ciocche senza la rete di macchie chiare; la partita finita non resta più in memoria (la terza partita pesa circa la metà); [7.999.720] giri 2678, 2722, 2737, 2745: la fronte dei volti non ha più la piega a mezzaluna sotto la luce dall'alto; quando l'avversario salta l'eroe la camera lo segue subito; finito il fiato la festa dell'eroe continua verso il pubblico; i club francesi con nomi identici a quelli veri hanno un nome nuovo che li ricorda (aggettivo della città), e i salvataggi vecchi li ritrovano; [7.999.719] giri 2327, 2540-2542, 2560-2562, 2587, 2658-2662, 2675, 2700, 2703-2705, 2721, 2729-2732: arrivo al club come scena con speaker e musica della serata che cambiano col club, lancio della maglia sotto la curva leggibile, tamburi e tifosi coi colori del loro club, portiere che segue il pallone dopo la respinta e primo piano della parata dopo un cross, tiri e retropassaggi più naturali, angolo battuto dal crossatore giusto, settimana corta, LED dello stadio appoggiato al tetto; [7.999.718] giri 2583-2587, 2627-2628, 2653-2655, 2677, 2688-2689, 2693-2696, 2699, 2716-2717, 2719-2720: guida alla prima partita in dodici passi e conferma di «Vai al prossimo momento» che non si apre più sotto la barra; musica nuova per vigilia, vittoria, sconfitta, scene di vita e ufficio, boati diversi per stadio piccolo e grande, calcio, rete e parata che suonano quando il pallone parte e arriva; la squadra sotto la curva cambia scena ogni volta; in fisioterapia il fisioterapista massaggia davvero e al murale ci si volta sui piedi; dopo l'assolo i compagni si stringono all'eroe; autografi e festa sul pullman con i volti pronti subito, camice del medico in un capo solo; frasi d'esito del colpo di testa; cross e angolo con l'eroe subito in quadro e dopo un dribbling fallito si vede l'avversario che fugge; [7.999.717] giri 2459, 2528, 2601-2602, 2626, 2640, 2676, 2686, 2692, 2698, 2713-2715: «Chiudi la stagione» alla settimana 39 non perde più Coppa delle Nazioni, Europeo e Mondiale ancora da giocare; la riga «Questa settimana» in Home racconta un fatto vero della carriera; il castello di Salerno e il simbolo di ogni città si vedono in partita all'ingresso in campo; la città del club sta dietro matrimonio, casa, villa e discorso del presidente, e all'arrivo del pullman resta più a lungo nel quadro; esultanze con i compagni che si stringono all'eroe; nel finale di un dribbling subìto restano nel quadro eroe e avversario; sul calcio d'angolo il colpo di testa è uno stacco vero; fascia e banda della maglia dritte; autografi con ogni tifoso con la sua faccia fin dall'inizio; gomiti dell'eroe seduto in infermeria vicini al busto; [7.999.716] giri 2379-2381, 2533, 2570-2575, 2580-2582, 2593-2596, 2617, 2631-2635, 2639, 2665-2666, 2672-2674, 2687: le vite private in 3D con il figlio che cresce in quattro tappe; murale e accademia con il ragazzo che si allena con la prima squadra; autografi e infermeria mai insieme e scene in coda che non si aprono addosso al galà; l'aeroplano con le ali che si inclinano in virata; pressing e chiamata con le gambe alla velocità giusta, piedi che non strisciano; camera più vicina sul colpo di testa; dopo una finta l'eroe non torna indietro; in zona mista giornalista ed eroe hanno il colore della loro figurina; nessun puntino scuro sulle mani con la tuta; ogni tifoso cambia gesto dopo il gol e nessuna testa taglia il tetto; scelte della settimana che tornano partono dalla risposta data allora; [7.999.715] giri 2448-2450, 2535-2538, 2533, 2580-2581, 2559, 2569-2575, 2576-2581, 2583, 2588-2592, 2593-2594, 2598-2600, 2603-2608, 2614, 2623-2625, 2653-2654, 2664, 2671: la squadra sotto la curva dopo una vittoria importante o una sconfitta pesante; il presidente parla alla squadra (brindisi di Natale, conforto, grazie a tavola); scene brevi e saltabili per la vita privata (casa al mare, matrimonio, figlio, auto, barca, ristorante); staff e investimenti in 3D (preparatore, personal trainer, mental coach, test fisici); presentazione della squadra diversa per club e stagione; mai due scene speciali insieme e niente scene ripetute nella stessa stagione; tifosi con un viso, maniche e bandiere di stoffa; pullman della festa con autista, ruote e retro veri; citta' corrette sulle fonti; aereo con scaletta e persone; fisioterapia con le mani sulla fascia; fiducia del mister con le cinque tacche; [7.999.714] giri 2327, 2405-2407, 2480, 2507, 2523, 2525-2527, 2544-2558, 2618-2622, 2641-2652, 2656-2657, 2663: la citta' vera dietro gli spalti in partita e palazzi con le finestre fino a terra; campagna illuminata di notte nei campi di provincia; Home guidata con il prossimo passo in cima e un tasto solo; schermate senza informazioni scritte due volte (finestre, interviste, Club, Profilo, Opzioni, diario); testo grande senza tagli in Home e nel Club; viso dell'eroe, del mister e del presidente con i colori della figurina e visi interi anche con la rete lenta; autografi con otto tifosi diversi; portiere che si stacca in tempo e braccia aperte lungo tutto il tuffo; presa a terra sul tiro debole; [7.999.713] giri 2092, 2335, 2366-2367, 2377-2378, 2475, 2481, 2504-2506, 2512, 2529, 2534, 2539: chi corre verso il pallone nella chiusura immediata riparte correndo; barriera che carica prima e salta in tempo; chi sta fermo si volta verso il pallone; abbraccio di fianco e chi arriva tardi applaude; tiro al volo col pallone che ricade sul piede; il cartellino si dice una volta sola; tamburi della curva con un tifoso che li suona; gente fitta dietro le transenne nella parata; volti senza stacco della guancia e della fronte; pelle giusta in sala stampa e in infermeria; citta' vera dietro le scene fuori dallo stadio (aereo, firma, presentazione); [7.999.712] giri 2256-2257, 2376, 2412, 2431-2432, 2446-2447, 2458, 2473-2474, 2478-2479, 2493, 2497, 2501, 2503, 2508-2511, 2513-2514, 2521-2522: il bilancio di fine stagione non resta piu' su «Riepilogo in corso» e «Inizia stagione» si accende; abbraccio dei compagni senza scatti; allungo del difensore non piu' seduto; compagni che chiamano palla e fanno pressing; firma del contratto col volto e il presidente; ultime tre giornate con la posta in gioco; festa in tribuna e coriandoli; gradoni e colline negli stadi di paese; tiro da vicino con l'eroe al centro; una sola domanda «resti o vai?»; citta' vere dietro le scene fuori dallo stadio; vigilia e chiusura delle finali di coppa; testi grandi che non si tagliano; Europeo e Mondiale nella grafica TV; [7.999.711] giri 2326, 2334, 2387, 2403-2404, 2408-2412, 2420, 2422, 2427, 2430, 2435, 2444-2445, 2453-2455, 2457, 2463-2464, 2470-2472, 2476-2477, 2486-2489, 2491-2492, 2496: il portiere parte prima sulle punizioni, reagisce dopo la parata e respinge di pugno; chi vince il contrasto parte e frena in rampa; l'intercetto parte al passaggio; le squadre escono dal tunnel e la tribuna applaude; striscioni e cartoncini dei tifosi puliti; calzettoni, righe e stemma delle maglie; la grafica TV riconosce derby, finale e notte europea; il torneo della Nazionale dall'inizio alla fine; Agente e Ufficio da svincolato senza voci a vuoto; momenti propri per soste e fine campionato; testi fuori campo dai fatti veri; [7.999.710] giri 2254-2255, 2341-2342, 2350-2352, 2356-2357, 2371-2372, 2375, 2386, 2402, 2413-2416, 2418-2419, 2423-2426, 2428-2429, 2441-2443, 2451-2452, 2456, 2461-2462, 2466-2469: i polsi dei giocatori non frullano piu', il muro non fa la capriola, le scene fuori campo si leggono meglio (fascia in fisioterapia, mani sulle cosce da seduti, siepe che non taglia piu' il tunnel, cerchio dello spogliatoio, filmato d'avvio con l'esultanza), gli stadi piccoli senza tabellone hanno i fotografi dietro la porta, le coreografie d'ingresso sono piene, l'ufficio e lo spogliatoio cambiano col club, i compagni sul pullman della parata sono i tuoi, la prima mezz'ora e la guida della Home sono piu' semplici, la Home ha un titolo e un racconto della settimana, le convocazioni e la vigilia di Europeo e Mondiale sono una diretta TV, Agente e Ufficio hanno sotto-schede ordinate, la telecronaca ricorda la storia e i record e i titoli degli highlights dicono il momento vero; [7.999.709] giri 2317, 2321-2322, 2330-2333, 2341, 2345-2351, 2355, 2358-2365, 2373-2374, 2383-2385, 2388-2401, 2413-2415, 2418, 2423-2424, 2428, 2433-2434, 2438: i compagni vengono ad abbracciarti dopo i gol normali e l'esultanza cambia su rigore, punizione e testa, i giocatori partono e frenano con le gambe senza scatti secchi, la barriera guarda il pallone e salta al calcio, dopo un dribbling perso l'eroe rincorre, i vicini seguono il pallone dopo la conclusione, nelle scene fuori campo le mani si posano senza salti (autografi, ritiro, cerchio nello spogliatoio, filmato d'avvio), le teste hanno tempie e guance puliti, la curva reagisce a gol e rigori nel momento giusto, negli stadi piccoli sparisce il tabellone, sala stampa e spogliatoio cambiano col club, il procuratore ti propone di giocare di piu' o di restare a vita, le scelte della settimana tornano, fine stagione senza tocchi inutili, dai 33 anni il fisico cala di piu' e puoi scegliere un ruolo piu' arretrato, titoli e telecronaca dicono il momento vero; [7.999.708] giri 2044, 2123-2124, 2325, 2339-2340, 2344, 2354, 2359, 2368-2370: lo stacco della premiazione e' nero e non un secondo di cielo, il disappunto parte solo a corpo fermo e sul fallo fischiato l'eroe protesta a braccia aperte, negli highlights i giocatori seguono il pallone con lo sguardo, nel ritiro i colori del viso e delle mani sono a posto, le scritte dei tifosi dietro le panchine si leggono intere e lo stadio ad arco non ha fili bianchi, la basetta e l'attaccatura dei capelli sono al posto giusto, l'ingresso in campo non rallenta quando i seduti in panchina posano le mani, l'apertura da vicino non finisce contro l'obiettivo e la camera dopo un'azione murata va subito sull'eroe; [7.999.707] giri 2122, 2227, 2276-2277, 2292, 2312-2316, 2320, 2324, 2328-2329, 2338, 2343, 2353, 2358: nella premiazione i compagni festeggiano gia' mentre il capitano alza la coppa, il tiratore ha il corpo piu' fluido e i tiri fuori escono di poco, l'arbitro indica la punizione col braccio che scende senza crollare, l'eroe non resta fermo un fotogramma mentre gli altri corrono e dopo il gol non si blocca a meta' passo, il compagno dosa la corsa sul tempo di volo del pallone, nel ritiro partenze e frenate naturali con la partitella nel quadro, l'insegna luminosa dello stadio e' piena, camera piu' bassa nell'esultanza e meno scattosa sull'angolo, tempie e fronte dei capelli e dei rasati puliti, la prova del sito misura davvero l'attesa all'ingresso in campo; [7.999.706] giri 2121 ter, 2147, 2170, 2216-2217, 2268-2272, 2283-2291, 2295-2297, 2310-2311, 2319, 2323: dopo un gol subito il marcatore alza le braccia e l'eroe si prende la testa, chi esce dal corridoio della camera non scatta, il portiere in primo piano non schizza via da fermo e le braccia nei tuffi sono piu' naturali, i volti si preparano nelle pause e non mentre l'azione si muove, secchio in spogliatoio con polsi e gomiti naturali, camera dietro a chi calcia nei tiri del ritiro, il tabellone e gli angoli dello stadio sono a posto, i volti rasati hanno attaccatura e ricrescita come nella figurina, i gesti d'azione non partono prima della scena; [7.999.705] giri 2147, 2169, 2189-2191, 2262, 2275, 2283-2287, 2293-2294, 2299, 2309: ingresso in campo senza salti, braccia ferme col corpo fermo e niente scatto a ogni falcata, in ritiro il pallone lo passa il preparatore e le riserve siedono sulla panca, sul duello perso il difensore interviene una volta sola, tiri che non passano dentro ai difensori e punizione rasoterra bassa sotto la barriera, camera sul compagno e sul portiere dopo la respinta lunga, insegna dello stadio appoggiata alla tribuna e piazzale di cemento, teste rasate con il tono della figurina; [7.999.704] giri 2121 bis, 2146, 2168, 2201, 2232, 2253, 2261, 2274, 2298, 2308: l'eroe riprende fiato con le mani sui fianchi dopo l'esultanza e dopo un tiro sbagliato, sul duello perso il difensore fa il contrasto in piedi, niente scatto all'inizio del gioco, scene fuori partita piu' leggere, calciatori piccoli con la forma leggera, la camera segue il compagno sul tiro fuori, retro dei cartelloni, volto scelto alla creazione anche nei provini; [7.999.703] giri 2121, 2145, 2167, 2200, 2212-2215, 2224-2226, 2231, 2238-2242, 2253, 2259-2260, 2273, 2278-2279: chi sta fermo nelle scene fuori campo respira e il portiere del ritiro si rialza, scatti e partenze delle gambe piu' fluidi, il rialzo dopo il contrasto, gesti preparati a passi nel pre-partita, barba e baffi della tinta dei capelli, dopo partita piu' veloce con il minuto vero del gol, scene dell'eroe distribuite sui 90 minuti, stadi con meno triangoli e pallone a posto, il procuratore puo' chiederti se vuoi giocare nella tua squadra del cuore, muro dei tiri corretto; [7.999.702] giri 2035-2036, 2100, 2129-2132, 2144, 2186-2188, 2199, 2207, 2221-2223, 2228-2230, 2258, 2263-2264: rigori e punizioni con pallone, tuffo e frase dalla stessa parte, il portiere del giocatore si tuffa sui gol subiti, tiri piu' credibili col muro che si muove prima, chi aspetta il cross basso non scappa all'indietro, teste piu' tonde e capelli con la luce giusta fuori partita, divisa vera nella serata di presentazione, in ritiro nessuno attraversa nessuno e il gomito del portiere nel tuffo non cambia lato, riquadro dell'esito del tiro del compagno parato dopo mezzo secondo, righe del mister legate alla settimana vera, svincolato senza mister e compagni, stadi con meno triangoli, LiveMatch si ridisegna 6 volte al secondo invece di 17; [7.999.701] giri 2043, 2054-2055, 2143, 2166, 2198, 2205-2206, 2211, 2220, 2243-2247, 2249-2250: in Home resta il conto della settimana (scelta, effetti, parola del mister), in Primavera il mister parla ogni settimana, la scelta dell'estate arriva prima del ritiro, «Salta il galà» e' il tasto principale fuori dal podio, il duello capocannoniere solo se recuperabile, intervallo con +25 energia, possesso del tabellino corretto nei primi minuti, il difensore che mura il tiro del compagno gli sta davanti, tiro defilato con l'eroe intero nel quadro e camera dietro l'eroe dopo il tiro fallito, palleggio con mani sciolte e piedi a terra, scene fuori dal campo senza chiusure anticipate sui telefoni lenti, campo 2D piu' leggero; [7.999.700] giri 2165, 2195-2197, 2210, 2219, 2233-2237, 2248: la mimica dei volti si prepara mentre leggi, il viso neutro delle teste si calcola in un quinto del tempo, a fine costruzione nessun giocatore si ferma di colpo, nella festa le mani seguono il secchio mentre ruota, interruttore «Senza fretta» in Accessibilita' (tempo di scelta negli highlights x4, spento come prima), la mappa delle ombre fisse sul telefono si rifa' di rado, prestigio di offerte e Home chiaro, striscia Sostieni piu' bassa, testi d'italiano corretti, notizia della settimana con «Popolarita' in salita», il controllo del gioco vero gioca coi modelli 3D accesi; [7.999.699] giri 2032-2034, 2053, 2142, 2157, 2204, 2209, 2218: portiere che si tuffa anche sul palo quando il pallone gli entra a portata, niente piu' errori di disegno sul gol da cross senza ricevente, spazzata vera su «Spazza via il pericolo» (solo vicino alla nostra porta), pubblico con corpi veri in sala stampa e alla beneficenza, calzoncini giusti da seduti, nella festa il pugno scende prima del secchio e nel selfie l'eroe sta diritto, la camera dell'esultanza scavalca chi e' fermo, le gambe di compagni e avversari partono insieme al corpo; [7.999.698] giri 2155-2156, 2180-2181, 2183-2185, 2193-2194, 2203, 2208: gambe degli highlights senza scatti folli (compagni e avversari corrono con lo scatto vero, al massimo 5,6 passi al secondo), eroe seduto sul lettino e figurine di tutti sul pullman della parata, tuta pulita (vita, manica, polsino, orlo sulla scarpa), punizione in area vista da dietro l'eroe, esultanza sotto porta senza il portiere davanti, gol del compagno sul cross con esultanza prima, texture e programmi grafici piu' leggeri; [7.999.697] giri 1958, 2113, 2119-2120, 2141, 2149-2154, 2158-2163, 2182, 2192, 2202: dita chiuse senza schegge e visi dei calciatori da vicino puliti (attaccatura, mandibola, barba), modelli sotto il limite di triangoli, bambini dell'ingresso composti e mano nella mano, indice al cielo lontano dal viso, puntini via dalle maniche della tuta, pugno al cielo sul pullman piu' deciso, compagno che sbaglia il tiro fa il disappunto, fermate della corsa che dicono il vero, una sola finestra da sola per settimana, video d'apertura con le parole della partita, gambe e braccia degli highlights piu' leggere; [7.999.696] giri 1676-1679, 2020-2021, 2027-2031, 2042, 2050-2052, 2107-2108, 2128, 2135-2140, 2148, 2164, 2175-2179: highlights con primi piani solo nei momenti che contano (negli altri si parte subito sull'azione), tiro del compagno fuori senza camera sulla porta vuota, cross respinto che sbatte sul difensore, una sola finestra che si apre da sola per settimana, scene fuori campo senza attese vuote, ombra della tribuna ferma, portiere battuto e piedi piantati, contropiede con compagni in corsie separate, panchine e stadi nuovi; [7.999.695] giri 1676-1679, 2020-2021, 2027-2031, 2042, 2050, 2107-2108, 2135-2140, 2148, 2175, 2177: portiere battuto dalla parte giusta e piedi piantati, tiri dal limite senza il portiere addosso, contropiede con compagni in corsie separate e avversari che rientrano, assist di testa che non si ferma davanti al portiere, finale sull'eroe dopo cross su punizione e pallone sull'erba, riserve sedute sulla panca, ritiro con sguardo avanti, panchine e stadi nuovi, un solo programma grafico per tutte le carnagioni; [7.999.694] giri 1864, 1949, 2040-2041, 2048-2049, 2099, 2112, 2117-2119, 2120b, 2133-2134, 2163: zona mista della settimana in 3D (giornalista con mano e spalle giuste, anche col telefono in orizzontale), fiducia del mister col tetto dai risultati, «Vai al prossimo momento» che dice il vero alle fermate e chiude la stagione in un tocco, camera del cross più giusta, tiro murato e finale, teste rasate pulite, fila degli autografi tutta nel quadro; [7.999.693] giro 1957: il testimone del giro 1999 non lancia piu' un'eccezione a ogni render (10 ms per fotogramma dalla 689, guardiano disegno-1957); [7.999.692] giri 1863, 2018-2019, 2116, 2120: tiro murato che rimbalza su un difensore, spalle dritte e larghe come negli highlights in tutte le scene 3D, braccio sinistro del portiere all'atterraggio, assist da cross lungo, «Vai al prossimo momento» che si ferma per il mercato solo con un'offerta da aprire; 691: giri 1894, 2001, 2109-2111, 2114-2115: terzo uomo che attacca l'area nel gol a tre tocchi, tuffo del portiere senza salto di clip, righe verticali delle maglie e degli asciugamani, capelli corti a fili veri, camera dietro l'eroe nel tiro da fuori; 690: giri 1892-1893, 1956, 2000, 2014-2017, 2047, 2085-2086, 2089-2091, 2098: braccio dritto nella scena dell'ospedale coi bambini (segnalazione di Antonio), convocazioni dalla forza della rosa, mister e vice composti in panchina, riserve con pelle e capelli, tuta del mister pulita, ricci a ciocche, compagno che passa e calcia con gesto, braccio del portiere nel tuffo, esultanza vicino alla linea di fondo, bambini con visi diversi; 689: giri 1861-1862, 1891, 1902-1904, 1948, 1999, 2064-2065, 2067, 2079-2081, 2083-2084, 2088, 2097, 2039: punizioni crossate che non finiscono più sul palo, stacco sul guardalinee al fuorigioco, abiti per ruolo e platea viva, dopo partita più leggero e rigori col telefono girato, statistiche che restano dopo un riavvio, camera che tiene il pallone fino in porta, colletto senza strappi; 688: giri 1884, 2012-2013, 1945, 1955, 2004-2006, 2007-2011, 2077-2078, 1979, 2082, 1860, 1890, 1997-1998, 1901, 2037-2038, 1937-1939, 1994, 2022-2026, 2057-2063, 2087: spogliatoio con mani sulle cosce, presentazione senza scatti, partita in pausa quando esci dall'app, qualita ridotta senza altalena, telecronaca e testi fuori campo piu vari, grafica TV (fischio finale, rigori, recupero, formazioni, festa) con un messaggio alla volta, highlights con ritmo e finali piu naturali, tiro con inquadratura stabile, colpo di testa col pallone sulla fronte, bandierina del guardalinee, avvisi che non coprono i tasti, barra Gioca fissa, firma con il viso intero, collo, occhi, nuca, lacci e maniche a cerchi puliti; 687: giri 1699, 1857-1859, 1878-1883, 1842-1844, 1889, 1990-1993, 1953-1954, 1976-1978, 1981-1984, 1899-1900, 1913-1914, 1942-1944, 1985-1989, 1936, 1688-1689, 1995-1996, 2002-2003: grafica televisiva della partita (a Fine primo tempo e sul gol niente dati gia scritti sullo schermo), tiro, rovesciata, scivolata e rialzo del portiere piu naturali, partita in pausa senza consumo, scene fuori campo piu grandi in orizzontale, pullman e aereo, firma con le dita raccolte, bordo del colletto senza gradino, ritiro e testi che cambiano ogni stagione; 686: giri 1809, 1975, 1696-1698, 1965-1969, 1980, 1855, 1887-1888, 1897-1898, 1952, 1935, 1910-1912, 1941: il tiro resta nel quadro, il compagno calcia col pallone sul piede, niente scatti dalle copie dei corpi, seme con il giocatore nelle carriere nuove, ritiro e impegni diversi ogni stagione; 685: giri 1840-1841, 1808, 1695, 1929, 1970-1973, 1934, 1962-1964, 1876-1877, 1907-1909: partita libera la memoria tornando in carriera, riccioli del colore giusto, nomi sponsor inventati, ritiro con test atletici e pettorine, offerte e prestiti corretti; 684: giri 1839, 1806-1807, 1925-1928, 1895-1896, 1931-1933, 1769, 1960-1961, 1920-1924, 1694, 1950: camera sul compagno che tira, loghi veri degli sponsor, ombre vere nelle scene fuori campo, fine stagione, intervista e rinnovo a vista sui telefoni bassi, punizioni con rincorsa e barriera, cognomi unici nelle classifiche, testi di mercato e prestito *//* [7.999.683] giri 1648-1649, 1930, 1838, 1693, 1886, 1875, 1638, 1905-1906, 1916-1919: schermate a 360x640 col testo grande, stemma su maglie e tute, braccia vicine al corpo e senza torsioni, nessun salto di testa col pallone lontano, ritiro con panca e pullman, curva coi trofei del club *//* [7.999.682] giri 1646-1647, 1723, 1768, 1865-1874, 1915: scelte e scheda del mister a vista sui telefoni bassi, controllo della ruleta, rigori con mira e quota proprie, testi di Nazionale e finali, trasferimento a girone cominciato *//* [7.999.681] giri 1805, 1645, 1821-1824, 1852-1854, 1885: camera dietro l'eroe sul tiro defilato, avviso che non copre il suggerimento, mister e corpi in piedi naturali, ritiro vero nei testi, il compagno calcia una volta sola *//* [7.999.680] giri 1804, 1637, 1641-1644, 1835-1837, 1845-1851: zoom del tiro senza tagliare l'eroe, highlights senza compilazioni, primi minuti del tester nuovo senza tasti nascosti, corpi da vicino, testi di carriera lunga *//* [7.999.679] giri 1767, 1798, 1803, 1815-1820, 1825-1830: rincorsa nella serie dei rigori, capelli veri, camera dopo giocata sbagliata, scambio di maglia e firma senza braccia storte, racconti di carriera più coerenti *//* [7.999.678] giri 1686-1687, 1692, 1718-1719, 1722, 1782-1789, 1795-1797, 1802, 1810-1813: portiere e difensore dopo la respinta, avversario che ti salta, piedi a terra e autografi, racconti coerenti, collo, occhi e pallone di gara veri, camere dopo cross, premiazione *//* [7.999.677] giri 1691, 1766, 1775-1779, 1791-1794, 1800-1801: niente quadratino nero sotto il pallone, camera sulle punizioni dei compagni e dopo interventi e assist, scene fuori campo riviste, scarpini, guanti e orli delle maglie *//* [7.999.676] giri 1597-1599, 1628-1629, 1634-1635, 1675, 1684-1685, 1690, 1708-1709, 1716-1717, 1720-1721, 1749, 1758-1760, 1761-1765 (legno e rete, barriera, portiere sulle punizioni), 1770-1774 (scuola, ufficio, ospedale, spot, ritiro), 1790 (arbitro): contrasti e recuperi in piedi, portiere in guardia sui rigori, gol subito con camera e rete, maglie senza buchi, scene fuori campo più leggere *//* [7.999.675] CORREZIONE URGENTE: i volti a mosaico e senza capelli fuori partita (spogliatoio, ufficio, autografi) della 7.999.674. Le saldature del giro 1746 cambiavano il numero di vertici della testa e src/16 la riconosceva da quel numero: ora la riconosce dal nome del file (giro 1746-bis). Guardiano lod-testa-1749, rosso __CPM_NO_LOD1749 *//* [7.999.674] giri 1596 (il muro si fa dove sta il difensore), 1569 (nessuno resta attaccato all'eroe), 1683 (portiere in guardia), 1707 (camera scatta a schermo nero sui telefoni lenti), 1714-1715 (coppa che non si stacca dalle dita, spalle larghe), 1746-1748 (visi, dita intere, fascia da capitano) *//* [7.999.673] giri 1568 (passaggi corti rasoterra), 1626-1627 (stacco di testa senza scatto, tiro rasoterra), 1680-1682 (mani del portiere sul pallone, presa al petto, due mani nella parata in piedi), 1705-1706 (luce da cinema, pioggia vera), 1713 (braccia della premiazione), 1744-1745 (piedi piatti sul prato, scarpini senza schegge), 1755-1757 (parata con palazzi e luminarie, alberi, gala con sipario) *//* [7.999.672] giri 1595 (chiusura vinta: l'eroe riparte, non pattina), 1566-1567 (uno-due e passaggio d'apertura), 1623-1625 (portiere, tiri sbagliati con gravita' vera, stacco di testa), 1700-1704 (esultanza in primo piano, rete che si gonfia, zolle e scia, camera sul tiro, grafica TV del gol), 1711 (coppa fra le mani), 1736-1738 (derby, bandiere, pullman con fumogeni), 1742-1743 (maglie nitide, pallone con cuciture), 1752-1754 (spogliatoio, infermeria, ufficio) *//* [7.999.671] giri 1640 (guida del primo giorno vera), 1594 (chi perde palla dopo la chiusura la rincorre), 1667-1669 (avvisi Nazionale e coppa in italiano), 1780-1781 (diario Nazionale, volata scudetto), 1730-1735 (bandiere di stoffa, cartoncini, fumo e torce, tifosi che reagiscono, settore ospiti), 1740-1741 (pelle che non buca la maglia, pieghe e cuciture), 1750-1751 (coppe cesellate, sala stampa), 1711-1712 (coppa fra le mani, applauso), sonde 1325/1245/1527/salta-163 *//* [7.999.670] giri 1579 (settimana della chiamata in prima squadra: il tasto dice dove porta), 1665 (88 accenti, inglese, un nome solo per ogni coppa europea), 1666 (avvisi vecchi in coda scadono, card Europeo tolta a fase finale giocata), 1673-1674 (cielo con nuvole, luna e stelle, fari; cartelloni di bordo campo interi e nitidi), 1506 (esultanza al rallentatore), 1565 (sotto il velo dell'intro il pallone va sul crossatore), 1631-1633 (bilancio grafico degli highlight, qualita' che si adatta al telefono) *//* [7.999.669] giri 1578 (ufficio del mister, infermeria e bordo campo: il pannello e' alto quanto il contenuto e la scena 3D prende il resto), 1593 (nel contrasto perso chi ti salta prende subito il pallone), 1672 (gradinate con cemento a pannelli, scale e ringhiere vere), 1588 (sponsor sul petto grande e nitido; la Nazionale non prende lo sponsor di un club) *//* [7.999.668] giri 1577 (conferenza stampa: il foglio delle domande non copre piu' la sala 3D, giornalisti con facce diverse), 1586 (niente punte bianche sull'orlo delle maglie in premiazione), 1617-1619 (firma del contratto, applausi davanti al petto, galà con la busta in due mani), 1710 (infermeria, fisioterapia e sala stampa: l'eroe seduto ha collo e spalle naturali), 1670 (tifosi con vestiti, pose e ombre diverse), 1671 (prato verde naturale con fasce del taglio), 1660 (Ultime notizie senza «{club}»), 1662 (qualificazione della Nazionale su 8 giornate), 1664 (niente risultato vecchio spacciato per l'ultimo), misure 1553-1554, 1609, 1661, 1663 *//* [7.999.667] giri 1592 (il gomito dei gesti in partita resta una cerniera), 1585 (sponsor di maglia sul davanti vero), 1616 (festa nello spogliatoio: applausi davanti al petto), 1575 (col testo grande testata e striscia bassa su una riga), 1576 (l'avviso «scrivi un post» solo se il post c'e'), 1564 (l'ingresso dalla panchina non occupa l'highlight), 1623 (il portiere si tuffa sui tiri raggiungibili anche se torna al suo posto), 1605-1608 (testi: rassegna stampa nelle gare a eliminazione, promesse del presidente, controlli) *//* [7.999.666] giri 1584 (la coppa si alza tenendola per la base), 1613 (autografi: sciarpe sul petto, applauso davanti al petto), 1614 (parata sul pullman: il braccio non scatta piu'), 1615 (maglie del colore del club anche se scuro), 1603-1604 (testi: cena col procuratore, post sui social), 1620 (calcio d'inizio dopo rigore con tutti nella propria meta'), 1621 (tiro fuori col portiere vicino esce a meno di 2 m dal palo), 1622 (controlli) *//* [7.999.665] giri 1591 (braccia: il cambio di gesto e' una dissolvenza, niente scatti), 1581-1583 (scene fuori partita: bimbi che applaudono, applauso in premiazione, braccia al cielo), 1610-1612 (braccia nel ritiro, corsa senza fermi a ogni passo, volto senza mosaico), 1563 (finale persa ai rigori raccontata come finale), 1602 (primo anno da pro), 1630 (in partita al telefono 15,2 MiB di modelli invece di 16,0) *//* [7.999.664] giri 1590 (il disappunto dell'eroe senza la mazza da golf: mani alla testa), 1562 (rigori a oltranza coi nomi veri, calcia chi e' andato meno), 1574 (suggerimenti del primo giorno con il tasto Indietro), 1601 (Primavera e primo anno da pro raccontati coi fatti veri), controlli *//* [7.999.663] giri 1572 (primo avvio su rete lenta: splash che dice «Rete lenta», niente pagina bianca), 1573 («Segnala un problema» con il testo visibile prima di mandarlo; privacy e scheda Play su korward-elite.pages.dev), 1552 (modelli 3D dalla copia gzip: primo avvio su rete lenta da 45 a 25 s), 1580 (braccia dell'abbraccio nello scambio di maglia) *//* [7.999.662] giri 1561 (la premiazione non inquadra mai il retro del fondale), 1559 (prestito: la controproposta non promette la seconda stagione, milioni con la virgola), 1600 (offerta di prestito: minuti ed esperienza), sonda 1580 *//* [7.999.661] giri 1570 (tasto Indietro di Android: chiude le finestre, mette in pausa, poi esce), 1571 (sfondo-ritorno riparato), 1498 (chi ruba palla in area non la porta sul portiere), 1558 (misura pareggi) *//* [7.999.660] giri 1519 (la forma torna piano verso 70 dopo ogni gara, scelta di Antonio), 1551 («Ingresso in campo» senza la pausa da 1,5 s: maschera dei capelli a passi), 1497 (chi si oppone al tiro scivola verso il tiro), 1557 (misura pagelle) *//* [7.999.659] giri 1505 (teste della presentazione di misura giusta), 1560 (l'esultanza dopo il gol non si taglia sul telefono lento) *//* [7.999.658] giri 1496 (chi raccoglie il pallone vagante ci va di corsa), 1518 (forma nelle simulate come nelle giocate, preparatore verso 60, vice-mister dai tuoi voti, rinnovi almeno al 60% della stima, sponsor col prestigio del club: scelte di Antonio), 1548 (avvisi di fine stagione in un riquadro), 1550 («Ingresso in campo» senza attese), 1555-1556 (testi di fine partita e conferenza) *//* [7.999.657] giro 1449 (targhetta col nome sopra la testa dell'eroe) e guardiano parata-vicino-1448 *//* [7.999.656] giri 1495 (dopo un contrasto perso l'eroe rincorre il portatore), 1516 (le carriere concluse prima della 478 entrano in «Le tue leggende»; 23 salvataggi vecchi riaperti), 1547 (barra delle schede a 360 px), esultanza corale ripresentata, 1529 *//* [7.999.655] giri 1545 (telecronaca sotto il campo col testo grande), 1546 (Formazioni: tasti d'ingresso in vista), 1504 (morale: recupero solo fino a 55; titolo «Stagione da promessa» col solo Giovane dell'Anno), 1494 (chi recupera al limite dell'area non resta incollato al battuto), 1528 *//* [7.999.654] giri 1493 («Scarico a X libero» va al compagno nominato), 1448 (tiro del compagno parato da vicino: il portiere para con il corpo), 1543 (conferma col testo al 200%), 1544 (da infortunato la partita chiave non ferma il salto) *//* [7.999.653] giri 1492 (la pressione negli highlight e' un pressing, non una scivolata), 1541 (la conferma di «Vai al prossimo momento» non resta a schermo), 1542 e controlli *//* [7.999.652] giri 1540 (card «Prossima» col testo grande), 1527 (candidato alla produzione sul percorso vero), 1523-1524 e controlli *//* [7.999.651] giri 1447 (gol del compagno col portiere vicino al palo: il pallone passa dall'altra parte), 1491 (difensore del duello al suo posto sui telefoni lenti), 1538 (barra delle schede a vista col testo al 200%) e controlli riparati (portiere-1232, ydzlxb) *//* [7.999.650] giri 1289 (scatto di scena sul nero anche su telefoni lenti), 1490 («Colpo di testa sul secondo palo»), 1535-1537 (titolo, apertura e «Inizia la tua storia» col testo al 200%) e controlli *//* [7.999.649] giri 1288 (il difensore saltato nel dribbling rincorre l'eroe), 1525 (highlights: corpi fuori quadro non disegnati, -11% chiamate), 1532 (avviso contratto dopo il prestito), 1533, 1534 (Avvia stagione non coperto), ritiro del 1503 *//* [7.999.648] giri 1503 (camera sull'esultanza corale), 1514 (testi d'addio: Fedelissimo, ritiro scorrevole al 200%, niente mercato), 1531-1533 (motivo «avvia la stagione» cliccabile, contratto del prestito, Premi con tasto in vista), 1522-1524 e controlli riparati *//* [7.999.647] giri 1446 (corner e punizione: nessuno incollato all'eroe), 1457-1458 e 1530 (partita chiave e convocazione: tasto Simula spento, «Vai alla partita»), 1514 (testi dai 30 anni al ritiro), 1522 (ritiro e firma a pezzi) *//* [7.999.646] giri 1287 (cross respinto si ferma sul difensore), 1443-1445, 1512-1513, 1520-1521 (avvio a pezzi: simula, autografi, parata) e controlli *//* [7.999.645] giri 1285-1286 (stacco sull'area, pressing alto), 1456 (aiuto sui piazzati), 1467-1469 (avvio a pezzi), 1489 (salvezza-394), 1510-1511 (record di gol col club; popolarita' piu' lenta in alto, scelta di Antonio 23/12) e controlli riparati dei rossi del treno grande *//* [7.999.644] unione notturna dei giri 1278-1502 gia' provati sul ramo: parate e piazzati (1440-1442, 1502), scene fuori partita (gavettone, arbitro 1501, mister), schermate a telefono piccolo e in orizzontale (1430-1455), testi contro i fatti (1480-1488), velocita' (1460-1466), controlli riparati; errore di unione SalaStampa1187 corretto *//* [7.999.643] errori d italiano nei testi composti corretti: «1 punti», «al 8° posto», «il dischetto restano», nazionali senza articolo, «il Italia»/«il la squadra» nel giornale locale (giro 1426, PO-1653; guardiano lingua-1426, rosso CPM_ROSSO1426); match-sequence verde su Actions (giro 1425) */ /* [7.999.642] il coro dei tifosi scende anche sotto la pillola Sostituito/Espulso, non la copre piu (giro 1374b, PO-1601; guardiano panchina-1372 con terzo braccio, rosso __CPM_NO_G1374B) */ /* [7.999.641] serie di rigori a 360 col testo grande: se la riga dei pallini non ci sta, le due squadre vanno su due righe e la sigla di casa si legge intera (giro 1374, PO-1601; guardiano rigori-1374, rosso __CPM_NO_G1374) */ /* [7.999.640] i modelli 3D restano nella cache del service worker dopo un aggiornamento: rete prima, copia se la rete tace 6 s (giro 1417, PO-1644; guardiano sw-modelli-1417, rosso CPM_ROSSO1417) */ /* [7.999.639] il mister al panchinaro accorda l articolo (non piu «la tua fisico») e il commento tecnico della cronaca passa da 6 a 16 frasi per zona (giri 1397-1398, PO-1624/1625; guardiani voci-1397 e commento-1398, rossi __CPM_NO_G1397/__CPM_NO_G1398) */ /* [7.999.638] il riepilogo Misura dice quante volte, quanti secondi, perche, dove e chi usa i corpi di riserva e quanti modelli 3D arrivano da telefono o rete; 0 fotogrammi di riserva su rete lenta, contesto perso, cerimonia e scambio a CPU x4 (giro 1416, PO-1643; guardiano riserva-1416, rosso __CPM_NO_G1416) */ /* [7.999.637] esultanza scivolata sulle ginocchia vera: prima l eroe restava in piedi fermo (giro 1406, PO-1633; guardiano ginocchia-1406, rosso __CPM_NO_G1406) */ /* [7.999.636] tabellone: il nome della competizione sotto il minuto si legge intero col testo grande e l xG resta su una riga (giro 1373, PO-1600; guardiano tabellone-1373, rosso __CPM_NO_G1373) */ /* [7.999.635] le misure a terra delle scivolate valutate solo sui pezzi di vertici che possono essere il punto piu basso: tracce identiche bit per bit, misura a CPU x2 da 594-742 a 396-486 ms (giro 1415, PO-1642; guardiano suola-1415, rosso __CPM_NO_G1415) */ /* [7.999.634] nelle scene col portiere in uscita il portiere apre 7 u davanti all eroe, non di fianco o alle spalle (giro 1405, PO-1632; guardiano portiere-1405, rosso __CPM_NO_G1405) */ /* [7.999.633] dopo il tuo cross riuscito la regia stacca sull area: pallone e compagno grandi nel quadro (giro 1281, PO-1508; guardiano cross-area-1281, rosso __CPM_NO_G1281) */ /* [7.999.632] entrando dalla panchina la telecronaca si nasconde per il cartello «Entri in campo»; da sostituito o espulso la pillola scende sotto statistiche e linguette (giro 1372, PO-1599; guardiano panchina-1372, rosso __CPM_NO_G1372) */ /* [7.999.631] senza i corpi CGTrader la idle del corpo regular non muove piu ginocchia e bacino: eroe fermo nello scambio maglia e nei festeggiamenti (giro 1345, PO-1572; guardiano passi-riserva-1345, rosso __CPM_NO_G1345) */ /* [7.999.630] il giro delle trame in partita visita solo gli oggetti con materiale: da 5,5-7,2 ms a 2,0-2,5 ms a giro (giro 1338, PO-1565; guardiano trame-1338, rosso __CPM_NO_G1338) */ /* [7.999.629] Zona Mista: un velo pieno del colore di fondo copre la striscia sotto il tasto, tabellino e statistiche non scorrono piu a vista (giro 1371, PO-1598; guardiano piede-1371, rosso __CPM_NO_G1371) */ /* [7.999.628] esultanza in coro: col marcatore a braccia alzate le mani di chi abbraccia scendono alla vita, avambraccio dentro il braccio dal 75-96% allo 0-13,5% (giro 1279, PO-1506; guardiano abbraccio-1279, rosso __CPM_NO_G1279) */ /* [7.999.627] controllo anti-lampeggi delle scene fuori partita: riusa i piani degli oggetti fermi, triangoli riletti al 20-23% (giro 1344, PO-1571; guardiano antiz-1344, rosso __CPM_NO_G1344) */ /* [7.999.626] revocato il giro 1394: il caso del difensore non nasce in una carriera vera (eroe sempre attaccante) */ /* [7.999.625] cinque eventi casuali della settimana escono solo col loro fatto vero (giro 1395, PO-1622; guardiano voci-1395, rosso __CPM_NO_G1395) */ /* [7.999.624] l autodifesa delle teste negli highlight non visita piu tutta la scena: registro con riferimenti deboli, da 3,5 ms a meno di 0,1 ms (giro 1337, PO-1564; guardiano difesa-1337, rosso __CPM_NO_G1337) */ /* [7.999.623] gol a giro di gi67: il portiere rimira il tuffo dopo la deviazione e legge la curva vera (giro 1278, PO-1505; guardiano portiere-1278, rossi __CPM_NO_G1278/B) */ /* [7.999.622] il procuratore non dice «i numeri non stanno arrivando» a un difensore o centrocampista che rende per il suo ruolo (giro 1394, PO-1621; guardiano voci-1394, rosso __CPM_NO_G1394) */ /* [7.999.621] verifica trimestrale del mister: «eccellente» vuole forma >=72, media delle ultime 4 gare >=6,8 e voto in almeno 3; battute sul ruolo solo a titolare o leader (giro 1393, PO-1620; guardiano voci-1393, rosso __CPM_NO_G1393) */ /* [7.999.620] scheda Nazionale con i numeri dentro le colonne (giro 1382, PO-1609); il presidente giudica la classifica contro l obiettivo dichiarato (giro 1391, PO-1618); lo spogliatoio non commenta gare non giocate (giro 1392, PO-1619); offerta: situazione del club senza numeri a capo (giro 1370, PO-1597); partita simulata -28% a risultati identici (giro 1336, PO-1563) */ /* [7.999.619] la cronaca racconta i gialli del motore sulla riga del loro fallo, nel loro minuto e col cognome giusto, senza aggiungere righe: 15 gialli su 16 raccontati in 4 partite vere (giro 1390, PO-1617; guardiano cronaca-1390, rosso __CPM_NO_G1390) */ /* [7.999.618] scheda Club: il nome del club sta su una riga (prima tre righe a 360 px col testo grande) e il prestigio va in riga sotto (giro 1381, PO-1608; guardiano club-1381, rosso __CPM_NO_G1381) */ /* [7.999.617] intervista sul telefono: col testo grande il riquadro sale sopra la scena se le risposte non ci stanno (giro 1309, PO-1536; guardiano intervista-1309, rosso __CPM_NO_G1309); arrivo in trasferta: lo stadio e quello del club e il pullman e moderno, facciate nuove per ferro di cavallo, collina e storico (giri 1400-1401, PO-1627/1628; guardiano pullman-1401, rossi __CPM_NO_G1400/__CPM_NO_G1401) */ /* [7.999.616] aprire una carriera con giornate da recuperare non ferma piu la pagina: le partite simulate scendono da 28 a 7 (2,1 -> 0,9 s, a CPU x4 da 9,2 s), salvataggio scritto identico (giro 1335, PO-1562; guardiano recupero-1335, rosso __CPM_NO_G1335) */ /* [7.999.615] scene coi corpi: il velo c e dal primo fotogramma, la stanza non resta piu vuota 1-10 s ne diventa nera in attesa dei volti; Salta e i testi compaiono prima dei corpi (giro 1343, PO-1570; guardiano apertura-1343, rossi __CPM_NO_G1343/S) */ /* [7.999.614] 123 etichette di sezione in maiuscolo spaziato passano al peso del kit (grassetto) tramite un solo stile (giro 1380, PO-1607; guardiano etichette-1380, rosso __CPM_NO_G1380) */ /* [7.999.613] fine stagione: il gala non dice 1 e per te con l eroe solo secondo e il presidente non rimprovera numeri personali gia raggiunti (giro 1354, PO-1581; guardiano fine-stagione-1354, rosso __CPM_NO_G1354) */ /* [7.999.612] highlights piu fluidi: la postura delle spalle non rifa lo scheletro di ogni corpo una decina di volte a fotogramma, da 3,34 a 1,23 ms (circa 13 -> 5 ms a processore x4), ossa identiche al bit (giro 1334, PO-1561; guardiano postura-1334, rosso __CPM_NO_G1334) */ /* [7.999.611] le schede Classifica/Calendario/Coppe stanno allo stesso posto: la riga sull obiettivo va sotto le schede e il chip della versione si toglie a fine dissolvenza (giro 1369, PO-1596; guardiano schede-1369, rosso __CPM_NO_G1369) */ /* [7.999.610] gli avvisi restano in coda anche sopra spogliatoio (festa e fascia), bordocampo, pullman, aereo e firma (giro 1308, PO-1535; guardiano toast-scene-1308, rosso __CPM_NO_G1308) */ /* [7.999.609] nessun avviso sopra le scene a tutto schermo (autografi, impegno, infermeria): la coda aspetta e lo mostra a scena chiusa (giro 1307, PO-1534; guardiano toast-scena-1307, rosso __CPM_NO_G1307); finestre-150 riparato (giro 1306) */ /* [7.999.608] il sotto-titolo di Avvia Stagione nomina i passi d apertura davvero in sospeso (in Primavera obiettivi, maglia e presentazione) (giro 1368, PO-1595; guardiano sotto-1368, rosso __CPM_NO_G1368) */ /* [7.999.607] Angolo corto Triangola: ora e un vero corner battuto corto da un compagno e non gioco aperto col pallone ai piedi dell eroe (giro 1277, PO-1504; guardiano angolo-1277, rosso __CPM_NO_G1277) */ /* [7.999.606] carriera: lo svincolato per tutta la stagione non riceve piu scudetto e Coppa del club che ha lasciato, la scheda Carriera non conta due volte i gol della stagione chiusa, il ruolo piu basso da pro e fuori rosa e non Primavera (giro 1353, PO-1580; guardiano carriera-1353, rosso __CPM_NO_G1353) */ /* [7.999.605] offerta di mercato: il nome del club che offre non si spezza piu a meta parola (58 club su 252 a 360 px col testo grande) (giro 1305, PO-1532; guardiano offerta-nomi-1305, rosso __CPM_NO_G1305) */ /* [7.999.604] la chiusura dell apertura di stagione elenca solo cio che la stagione ha fatto (in Primavera niente piu Ritiro fatto... stampa sistemata) (giro 1367, PO-1594; guardiano chiusura-1367, rosso __CPM_NO_G1367) */ /* [7.999.603] carriera lunga: la prima apertura della scheda Nazionale non ferma piu la pagina (1,15 s -> 0,17 s a CPU x4), la rosa per le punte del CT si chiede senza numeri di maglia (giro 1333, PO-1560; guardiano nazionale-1333, rosso __CPM_NO_G1333) */ /* [7.999.602] finita l apertura di stagione Si parte il tasto della Home dice Vivi la Settimana invece di ripetere Avvia Stagione (giro 1366, PO-1593; guardiano avvio-1366, rosso __CPM_NO_G1366) */ /* [7.999.601] parata del tiro del compagno: la freccia dell eroe si spegne mentre lo zoom del giro 948 pesa oltre 0,15 (prima 3,3 volte piu grande in basso nel quadro) (giro 1276, PO-1503; guardiano freccia-1276, rosso __CPM_NO_G1276) */ /* [7.999.600] guida del primo giorno piu corta e senza parole tecniche, nuvolette senza 2D/3D, striscia di caricamento Preparo i giocatori; ripara ritocchi-302 (altoparlante sotto la striscia) (giro 1365, PO-1592; guardiano guida-1365, rosso __CPM_NO_G1365) */ /* [7.999.599] Zona Mista a fine partita: il nome della squadra non si spezza a meta parola e il tasto Risultati provino / Torna alla Home resta sul fondo dello schermo (giro 1304, PO-1531; guardiano fine-1304, rosso __CPM_NO_G1304) */ /* [7.999.598] dieci domande d intervista che davano per scontato un fatto ora lo controllano (transizione dal giovanile solo nelle prime due stagioni da pro, Calcio italiano solo con club italiano, gia titolare, promessa seguita, grande club...); interviste-211 riparato sulla classifica vera del girone (giro 1352, PO-1579; guardiano domande-1352, rosso __CPM_NO_G1352) */ /* [7.999.597] highlights piu fluidi: la scena ha 13.592 nodi e se ne disegnano 2.140, ora i rami nascosti non si ricalcolano a ogni fotogramma (matrici da 4,0 a 1,8 ms; circa 9 ms in meno a processore x4) (giro 1331, PO-1558; guardiano fluidita-1331, rosso __CPM_NO_G1331) */ /* [7.999.596] meno lampeggi nella partita 3D con profondita a 16 bit: negli highlight il piano vicino della camera sale da 10 a 50 cm al massimo (mai oltre il 40% della distanza dalla cosa piu vicina), pixel sbagliati -44/-73% di notte (giro 1341, PO-1568; guardiano lampeggi-1341, rosso __CPM_NO_G1341C) */ /* [7.999.595] il pullman arriva all ora della partita (giorno, tramonto, notte) e l aereo atterra la sera prima con la scritta domani contro (giro 1362, PO-1589; guardiano pullman-1362, rosso __CPM_NO_G1362) */ /* [7.999.594] tiro del compagno parato: la respinta si ferma in area a x 89 invece di rotolare da sola fino a x 74 (giro 1275, PO-1502; guardiano respinta-1275, rosso __CPM_NO_G1275) */ /* [7.999.593] offerte dopo i provini: la carta evidenziata e la Consigliata (giro 1298, PO-1525; guardiano offerte-1298, rosso __CPM_NO_G1298); carta Prossima della Home con Avversario 55/99 piu debole di voi (giro 1299, PO-1526; guardiano avversario-1299, rosso __CPM_NO_G1299) */ /* [7.999.592] finali in campo neutro: il pullman arriva a uno stadio coi colori della competizione, tifosi meta e meta, scritta Campo neutro (giro 1361, PO-1588; guardiano pullman-1361, rosso __CPM_NO_G1361) */ /* [7.999.591] scheda La tua giocata di rigore e punizione: la frase sotto ogni scelta va a capo e si legge intera a 360 e 412 px, icona di Palla in area non piu doppia (giro 1303, PO-1530; guardiano piazzati-1303, rosso __CPM_NO_G1303) */ /* [7.999.590] Coppe: con la Coppa Nazionale in corso e nessun turno giocato la scheda dice avversario, casa/fuori e settimana del prossimo turno (giro 1297, PO-1524; guardiano coppa-1297, rosso __CPM_NO_G1297) */ /* [7.999.589] testi della Nazionale e delle coppe coerenti coi fatti: qualificazioni non piu Amichevole, ritorno non piu (andata), punti di andata e ritorno, eliminazione ai rigori detta, finale vinta non passi il turno (giro 1351, PO-1578; guardiano testi-1351, rosso __CPM_NO_G1351) */ /* [7.999.588] Corner Attacca il secondo palo: l eroe sta oltre il secondo palo e il corner arriva dalla bandierina opposta (giro 1274, PO-1501; guardiano angolo-1274, rosso __CPM_NO_G1274; firma golden gi6 aggiornata) */ /* [7.999.587] apertura dell app: le mappe dei capelli nascono dal file in un filo a parte, tocchi bloccati nei 10 s dopo la Home da 1.295 a 138 ms (giro 1330, PO-1557; guardiano apertura-1330, rosso __CPM_NO_G1330) */ /* [7.999.586] dopo un contrasto vinto la regia guarda 1,5 u davanti all eroe e non verso la nostra porta: eroe ben inquadrato 95-100% dei campioni contro 57-70% (giro 1280, PO-1507; guardiano contrasto-camera-1280, rosso __CPM_NO_G1280) */ /* [7.999.585] Fine stagione: il tasto Inizia stagione tocca il bordo e il riquadro del contratto e nei toni scuri (giro 1296, PO-1523; guardiano fine-1296, rosso __CPM_NO_G1296) */ /* [7.999.584] nella vista 2D della partita a 360 px col testo grande la pillola del coro non copre piu i tasti Statistiche e Pagelle (giro 1302, PO-1529; guardiano coro-1302, rosso __CPM_NO_G1302) */ /* [7.999.583] Corner sul primo palo: l eroe nasce davanti al primo palo e non fuori area vicino alla bandierina (giro 1273, PO-1500; guardiano angolo-1273, rosso __CPM_NO_G1273; firma golden gi76 aggiornata) */ /* [7.999.582] la scheda del mister in partita sta a schermo a 360 px col testo grande: testa visibile e terza scelta raggiungibile (giro 1301, PO-1528; guardiano pop-1301, rosso __CPM_NO_G1301) */ /* [7.999.581] Creazione del giocatore: dal menu si apre in cima, altoparlante tondo, barra Inizia i provini senza fessura (giro 1295, PO-1522; guardiano crea-1295, rosso __CPM_NO_G1295) */ /* [7.999.580] il vestito di mister e vice in panchina si prepara un pezzo per maglia: pezzo piu lungo da 619 a 219 ms, vestiti identici (giro 1252, PO-1479; guardiano vesti-1252, rosso __CPM_NO_G1252) */ /* [7.999.579] il raccoglitore del pallone vagante lo prende al piede e lo porta via fino a 8 u, verso la sua meta campo e la fascia (giro 1263, PO-1490; guardiano raccoglitore-1263, rosso __CPM_NO_G1263) */ /* [7.999.578] in trasferta la grafica TV della sala stampa mette prima chi ospita (giro 1360, PO-1587, secondo pezzo) */ /* [7.999.577] punizione dalla fascia con l area piena e visibile: 11-12 corpi in area, camera dietro il battitore, barriera intera (giro 1272, PO-1499; guardiano punizione-1272, rossi __CPM_NO_G1272/B/C) */ /* [7.999.576] il filmato d avvio non sfarfalla piu: strisce del prato a 1 cm dal campo, 23 coppie di facce che si rompevano a zig-zag sui telefoni, ora 0 (giro 1340, PO-1567; guardiano lampeggi-1340, rosso __CPM_NO_G1340) */ /* [7.999.575] Club > Rosa leggibile a 360 px: nomi su due righe invece dei puntini (giro 1294, PO-1521; guardiano rosa-1294, rosso __CPM_NO_G1294) */ /* [7.999.574] Carriera > Profilo leggibile a 360 px: cifre delle statistiche su una riga, proiezione dei gol come frase + cifra (giro 1293, PO-1520; guardiano profilo-1293, rosso __CPM_NO_G1293) */ /* [7.999.573] niente catena aerea Palla vagante in area dopo il gol del compagno sul cross (giro 1262, PO-1489; guardiano catena-gol-1262, rosso __CPM_NO_G1262) e Club > Lo spogliatoio leggibile a 360 px (giro 1292, PO-1519; guardiano spogliatoio-1292, rosso __CPM_NO_G1292) */ /* [7.999.572] Sala stampa del dopo partita di chi ospita, col logo della competizione (giro 1360, PO-1587; guardiano sala-1360, rosso __CPM_NO_G1360) */ /* [7.999.571] Carriera > Nazionale leggibile a 360 px (giro 1291, PO-1518; guardiano nazionale-1291) e scena della partita preparata gia sul pre-partita, attesa Si entra in campo da 8,6 a 4,1 s (giro 1251, PO-1478; guardiano avvio-1251, rossi __CPM_NO_G1291 / __CPM_NO_G1251) */ /* [7.999.570] Stagione leggibile a 360 px col testo grande: caselle del calendario su una riga, classifica senza scorrimento di lato (giro 1290, PO-1517; guardiano stagione-1290, rosso __CPM_NO_G1290) */ /* [7.999.569] niente piu lampeggi sui muri delle scene fuori partita: 231 coppie di facce sovrapposte in 13 scene su 17, ora 0 (giro 1241, PO-1468; guardiano lampeggi-1241, rosso __CPM_NO_G1241) */ /* [7.999.568] colpo di testa e volee su cross: la regia stacca sul controcampo, eroe e pallone nel quadro durante il volo (giro 1261, PO-1488; guardiano cross-camera-1261, rosso __CPM_NO_G1261) */ /* [7.999.567] impulso, spogliatoio della settimana, verifica trimestrale e Il mister ti cerca hanno la stessa testata di finestra (giro 1266, PO-1493; guardiano testa-1266, rosso __CPM_NO_G1266) */ /* [7.999.566] Angolo sul secondo palo e un vero calcio d angolo: bandierina dal lato opposto, eroe sul secondo palo, colpo di testa (giro 1271, PO-1498; guardiano angolo-1271, rosso __CPM_NO_G1271; golden e baseline della scena 80 aggiornati) */ /* [7.999.565] la settimana senza scelte non apre piu la finestra Questa settimana: riquadro di una riga in cima alla Home (giro 1265, PO-1492; guardiano settimana-1265, rosso __CPM_NO_G1265) */ /* [7.999.564] classifiche dei gironi della Nazionale coerenti e card in Home solo se ti riguarda (giro 1254, PO-1481; guardiano cammino-440, rosso nuovo CPM_NO_G1254) */ /* [7.999.563] gli stati con quattro facce anche nella scheda Club senza club e nei premi della stagione vuoti (giro 1260, PO-1487) */ /* [7.999.562] stati vuoto, in arrivo, chiuso e fatto con quattro facce su bacheca, edizioni passate, turni di coppa, albo, storico patrimonio e ufficio chiuso (giro 1260, PO-1487; guardiano stati-1260, rosso __CPM_NO_G1260) */ /* [7.999.561] la parata comoda si prende in piedi al petto e il portiere non si stacca piu dal prato dopo la parata (giro 1270, PO-1497; guardiano parata-1270, rossi __CPM_NO_G1270 e __CPM_NO_G1270B) */ /* [7.999.560] Opzioni: interruttore Misura per le prestazioni sul telefono, conta anche gli avvii di partita (giro 1250, PO-1477; guardiano misura-1250, rosso __CPM_NO_G1250M) */ /* [7.999.559] stadi: ogni club ha la sua tinta per struttura e copertura (bianco moderno, cemento sabbia, colore del club, acciaio scuro) (giro 1239 parte 4, PO-1466; rosso __CPM_NO_G1239E) */ /* [7.999.558] Profilo: il Prossimo gradino e una lista di controllo, una riga per requisito con soglia, valore di oggi e spunta (giro 1259, PO-1486; guardiano gradino-1259, rosso __CPM_NO_G1259) */ /* [7.999.557] finestre del mister con risposte e uscita da 44 px (giro 1248, PO-1475; guardiano mister-1248, rosso __CPM_NO_G1248) · l avviso sta sopra la barra, non sopra Sostieni e Idee (giro 1249, PO-1476; guardiano avviso-1249, rosso __CPM_NO_G1249) */ /* [7.999.556] Ufficio: titolo accanto al tasto e descrizione a tutta larghezza, piano del trainer in griglia, tasti piu e meno da 44 px (giro 1258, PO-1485; guardiano ufficio-1258, rosso __CPM_NO_G1258) */ /* [7.999.555] stadi: fondale diverso per citta (mare col porto, montagne, duomo, grattacieli) e seggiolini nei colori del club con 4 schemi (giro 1239 parte 3, PO-1466; rossi __CPM_NO_G1239D e __CPM_NO_G1239C) */ /* [7.999.554] nella finestra dell offerta ufficiale Rifiuta, Accetta e Ci penso stanno nel piede fisso, sempre a vista (giro 1247, PO-1474; guardiano offerta-1247, rosso __CPM_NO_G1247) */ /* [7.999.553] Home: Da decidere con piu scelte diventa un elenco compatto, una scelta aperta alla volta (giro 1253, PO-1480; guardiano scelte-1253, rosso __CPM_NO_G1253) · al rigore lunetta e strada della camera libere, posti misurati dal dischetto (giro 1244, PO-1471; guardiano rigore-camera-1244, rosso __CPM_NO_G1244) */ /* [7.999.552] la prepartita si adatta all altezza: se scorre toglie le righe meno importanti senza rimpicciolire i testi (giro 1256, PO-1483; guardiano prepartita-1256, rosso __CPM_NO_G1256) */ /* [7.999.551] stadio sulla collina: tribuna Est bassa davanti a un pendio con alberi (giro 1239 parte 2, PO-1466; rosso __CPM_NO_G1239B) */ /* [7.999.550] tre stadi nuovi (quattro tribune, ferro di cavallo, arco): ogni club tiene il suo, il modello piu frequente scende da 15 a 7 club su 18 (giro 1239, PO-1466; guardiano stadi-1239, rosso __CPM_NO_G1239) */ /* [7.999.549] quando Vai al prossimo momento si ferma compare il riepilogo: perche ti sei fermato, la tua squadra e la rivale, i tuoi numeri, fino a tre fatti (giro 1243, PO-1470; guardiano riepilogo-1243, rosso __CPM_NO_G1243) */ /* [7.999.548] sotto la schermata Si entra in campo il ciclo 3D non disegna piu l ingresso dietro il velo: attesa piu corta (giro 1237, PO-1464; guardiano avvio-1237, rosso __CPM_NO_G1237) */ /* [7.999.547] durante Vai al prossimo momento le scene 3D mettono il salto in pausa: pillola Salto in pausa, riparte da solo a fine scena (giro 1242, PO-1469; guardiano pausa-1242, rosso __CPM_NO_G1242) */ /* [7.999.546] schermata prepartita ricomposta, piu ordinata sul telefono (giro 1240, PO-1467; guardiano prepartita-1240, rosso __CPM_NO_G1240) */ /* [7.999.545] sul gol il pallone non attraversa piu il corpo del portiere: si allarga fino a 1,7 u dalla parte opposta al tuffo (giro 1232, PO-1459; guardiano portiere-1232, rosso __CPM_NO_G1232P) */ /* [7.999.544] la prima convocazione in Nazionale non ferma piu la pagina: i candidati escono senza i numeri di maglia di 200 club (giro 1236, PO-1463; guardiano convocazione-1236, rosso __CPM_NO_G1236) */ /* [7.999.543] lo scatto di scena del pallone aspetta il nero pieno anche quando lo stacco e ancora in salita (giro 1231, PO-1458; guardiano salto-scena-1231, rosso __CPM_NO_G1231) */ /* [7.999.542] testo di sistema al 130% a 360 px: la striscia Sostieni il progetto/Idee e feedback non e piu tagliata e i nomi del tabellino di fine partita non hanno i puntini (NomeSquadra182) (giro 1234, PO-1461; guardiano testo-1232, rosso __CPM_NO_G1232) */ /* [7.999.541] la rimessa toccata col pallone in volo non lo teletrasporta piu all eroe (salto su gi83 da 15,6 a 1,2 u) (giro 1165, PO-1391; rosso __CPM_NO_G1165C, rimessa-2112) */ /* [7.999.540] tiro fuori: il pallone passa la linea e finisce sul cartellone; tiro alto: passa sopra la traversa e ricade dietro la porta; portiere-295 riparato (giro 1165, PO-1391; guardiani fuori-1165 e alto-1165, rossi __CPM_NO_G1165 e __CPM_NO_G1165B) */ /* [7.999.539] Home: il toast sale in alto quando sotto di lui sono a vista Gioca, Simula o Vivi la settimana, cosi non li copre (giro 1226, PO-1453; guardiano avviso-1200d, rosso __CPM_NO_G1200D) */ /* [7.999.538] ufficio: gesto della mano del mister seduto con la statura vera dei corpi, avambraccio 0,62 rad (giro 1224, PO-1451; guardiano gesto-1224, rosso __CPM_NO_G1224) */ /* [7.999.537] URGENTE blocco al 95%: il rig del bambino mascotte e le ossa dei corpi non si copiano piu in testo a ogni clone (SkeletonUtils.clone faceva JSON.stringify di trame con toDataURL; pagina ferma 140 s -> 3 s) (giri 1223/PO-1450 e 1225/PO-1452; guardiani rig-1223 e avvio-1200, rossi __CPM_NO_G1223 e __CPM_NO_G1200O) */ /* [7.999.536] prepartita: «Torna alla home» in alto a sinistra, la schermata non scorre piu, nota dentro il tasto Analisi (giro 1220, PO-1446; guardiano prepartita-509, rosso __CPM_NO_G1233) */ /* [7.999.535] prepartita: le info vanno a capo col testo del telefono ingrandito (giro 1221, PO-1447; rosso __CPM_NO_G1219, testo-grande-400); la fila delle teste non tiene in vita una scena chiusa, WeakRef (giro 1222, PO-1448; guardiano teste-fila-1222, rosso __CPM_NO_G1222) */ /* [7.999.534] URGENTE caricamento dei giocatori: guardia con orologio proprio, dopo 20 s a 85% o piu si parte e la schermata si toglie anche se il controllo dei corpi da errore (giro 1219, PO-1445; guardiano attesa-1200c, rosso __CPM_NO_G1200C) */ /* [7.999.533] rimessa laterale: lo stacco di scena in ritardo non rimette piu camera e sguardo della regia (giro 1165, PO-1391; guardiano rimessa-2112, rosso __CPM_NO_G2112F2) */ /* [7.999.532] audio piu leggero (sotto 6 MB), sw.js precarica brano home e inno, licenza inno (giro 1133); causa accanto a ogni rosso nel riepilogo del treno (giro 1363) */ /* [7.999.531] la classifica passa sempre da ordinaClassifica259 (Europa, lotta salvezza, Home) (giri 1206-1207, PO-1432-1433) */ /* [7.999.530] il tunnel fallito non fa piu scivolare il difensore sul pallone (giro 1165, PO-1391) */ /* [7.999.529] cerchi dei passi Come si inizia a misura di tocco; sala stampa 3D con i token del design (giri 1204 e 1205, PO-1430 e PO-1431) */ /* [7.999.528] le scene 3D fuori partita non restano sotto il velo con un modello appeso (giri 1202 e 1203, PO-1428 e PO-1429) */ /* [7.999.527] il riquadro Caricamento dei giocatori ha lo sfondo pieno: niente doppio testo (giro 1201, PO-1427) */ /* [7.999.526] nuca dell eroe nella serata piu stabile (giro 1197, PO-1423); passata realismo 1196 e controllo ufficio-1311 per ritratto 1198 */ /* [7.999.525] l app torna da sfondo lungo e si aggiorna da sola fuori dalle partite; banco dei toast e dei dieci anni riparato (giri 1200u e 1165) */ /* [7.999.524] la partita non resta piu ferma al 95% per il bambino mascotte; ombre dei giocatori sul telefono (giri 1200 e 1165 pezzo 24) */ /* [7.999.523] arbitro sui calci piazzati e rigore dal dischetto senza ritorno al limite (giro 1165, PO-1391 pezzi 25-26) */ /* [7.999.522] parata del pullman piu fluida: folla in tratti per lato (giro 1193, PO-1419) */ /* [7.999.521] riflesso del prato bagnato dalle luci vere dello stadio (giro 1165, PO-1391 pezzo 22b) */ /* [7.999.520] la nebbia si vede negli highlight (giro 1165, PO-1391 pezzo 23) */ /* [7.999.519] prato bagnato che specchia i riflettori sotto la pioggia (giro 1165, PO-1391 pezzo 22) */ /* [7.999.518] pioggia e neve visibili negli highlight (giro 1165, PO-1391 pezzo 21) */ /* [7.999.517] premiazione con palco, fontane di scintille, nastrini e piedistallo (giro 1186, PO-1412) */ /* [7.999.516] lo sponsor di maglia lo sceglie il club, non l eroe (giro 1192, PO-1418) */ /* [7.999.515] festa dello spogliatoio ricca e sala stampa 3D accesa di default (giri 1185 e 1187b, PO-1411 e PO-1413) */ /* [7.999.514] righine dei calzettoni intere nel colore di contrasto (giro 1165, PO-1391 pezzo 20) */ /* [7.999.513] sala stampa 3D dell intervista rifatta, spenta finche Antonio non approva le foto (giro 1187, PO-1413) */ /* [7.999.512] cognome sopra il numero sulle maglie, sempre dentro la schiena (giro 1165, PO-1391 pezzo 19) */ /* [7.999.511] Vai al prossimo momento non si ferma piu per il rivale e il primo match dopo l infortunio; le ultime giornate fermano solo se la posta e aperta (giri 1189-1190, PO-1415-1416) */ /* [7.999.510] panchine non piu nascoste dai cartelloni (giro 1165, PO-1391 pezzo 18) */ /* [7.999.509] schermata d attesa delle scene 3D curata e unica (giro 1188, PO-1414) */ /* [7.999.508] centro sportivo degli autografi piu ricco: cielo, torri faro, facciata, piazzale (giro 1184, PO-1410) */ /* [7.999.507] infermeria piu ricca e a costo ridotto (giro 1183, PO-1409) */ /* [7.999.506] ritiro piu ricco e a costo ridotto (giro 1182, PO-1408) */ /* [7.999.505] striscia LED a bordo campo con pannelli e marchi (giro 1165, PO-1391 pezzo 17) */ /* [7.999.504] testate delle tribune e angoli chiusi degli stadi (giro 1165, PO-1391) */ /* [7.999.503] piazzale dell aereo a lastre con segni, linea e numero della piazzola, mezzi di rampa (giro 1181, PO-1407) */ /* [7.999.502] angoli degli stadi rifiniti (giro 1165, PO-1391 pezzo 14) */ /* [7.999.501] Il pullman in arrivo ha marciapiede a masselli, strisce pedonali, tombini, luci d'ingombro, nuvole e skyline (giro 1180, PO-1406). */ /* [7.999.500] La serata di presentazione ha prato, stemma e cielo più curati (giro 1179, PO-1405). */ /* [7.999.499] Allineamento: highlights credibili pezzi 7-13 (498) più firma del contratto (1178, 497) e scene fuori partita 1169-1178. */ /* [7.999.498] highlight più credibili: corner con area piena, fallo tattico vero, rete visibile, arbitro sul fallo, rigore con area vuota, duello difensivo (hl2112, PO-1211) */ /* [7.999.497] La firma del contratto ha più dettagli (giro 1178, PO-1404). */ /* [7.999.496] Lo spogliatoio ha più dettagli (giro 1177, PO-1403). */ /* [7.999.495] Il palco del galà ha americana con nove proiettori, targa e LED sul podio, fiori e pavimento a lastre (giro 1175, PO-1401). */ /* [7.999.494] Il bordo campo del centro sportivo: panchina con sedili a guscio, prato a fili d'erba, sacca e palazzina dettagliate (giro 1173, PO-1399). */ /* [7.999.493] Scuola calcio più leggera da disegnare, stesso dettaglio (seguito del giro 1172, PO-1398). */ /* [7.999.492] La scuola calcio ha un campetto vero (giro 1172, PO-1398). */ /* [7.999.491] Lo spot si gira in un set fotografico: fondale curvo, softbox, traliccio coi fari, croci di nastro, cavi e cassette (giro 1171, PO-1397). */ /* [7.999.490] La visita all'ospedale è un reparto di pediatria: murale, finestra con tende, tappeto da gioco, disegni, flebo, monitor e scaffale dei giochi (giro 1170, PO-1396). */ /* [7.999.489] L'ufficio del mister ha legno venato, boiserie, foto di squadra, lampada e oggetti sulla scrivania (giro 1169, PO-1395). */ /* [7.999.488] Le strisce «Sostieni il progetto» e «Idee e feedback» hanno la misura di tocco su telefono (giro 1174, PO-1400). */ /* [7.999.487] Una finestra alla volta e piede dei Modal sempre in vista (giro 1166, PO-1392); prepartita senza scroll (giro 1167, PO-1393); parata sul pullman con piedi sul tetto, rosa e bambini (giro 1163, PO-1389) e primo piano più vicino (giro 1168, PO-1394); scheda Coppe in una schermata (giro 1167). */ /* [7.999.486] Highlights più credibili: parata comoda = presa, rigore parato comodo, riquadro senza «Grande parata», rimessa del compagno con pallone fra le mani (giro 1165, PO-1391). */ /* [7.999.485] Lo spogliatoio: ogni vittoria con la chimica alta fa crescere il legame con i compagni (giro 1162, PO-1388). */ /* [7.999.484] Le coppe della premiazione in campo sono a scala vera, più piccole (giro 1161, PO-1387). */ /* [7.999.483] Parata in pullman: il piede della coppa non scende più sotto la sommità della testa (giro 1159, PO-1385). */ /* [7.999.482] Le scene 3D fuori partita chiuse non restano appese alle texture condivise: niente più una tela intera trattenuta a ogni scena (giro 1157, PO-1383). */ /* [7.999.481] Le scene 3D fuori partita spengono il contesto WebGL a fine scena (giro 1155, PO-1381). */ /* [7.999.480] Palleggio dello spot e della scuola calcio senza il pallone dentro la gamba (giro 1154, PO-1380). */ /* [7.999.479] Punizione del compagno: il battitore arriva sul pallone a fine rincorsa anche con un fotogramma lungo (giro 1153, PO-1379). */ /* [7.999.478] Il testo del tiro fuori corrisponde al 3D: «a lato del palo» e non «sopra la traversa» (giro 1152, PO-1378). */ /* [7.999.477] Pavimento del galà senza la banda bianca dei flash (giro 1151, PO-1377). */ /* [7.999.476] In Rosa un giocatore con due o più segni ha il nome su due righe (giro 1149, PO-1375); dita del mister in ufficio (giro 1150, PO-1376). */ /* [7.999.475] Braccia a riposo anche del medico in infermeria (giro 1147, PO-1373); il cognome «Ha» del vivaio coreano non sembra più il verbo (giro 1148, PO-1374). */ /* [7.999.474] Testo grande: sottotitolo Home che va a capo e «%» del possesso che non copre «Poss.» (giro 1146, PO-1372). */ /* [7.999.473] Soffitto vero nello spogliatoio (giro 1144, PO-1370) e braccia a riposo del mister in piedi (giro 1145, PO-1371). */ /* [7.999.472] L'abbraccio dopo il gol negli highlight (giro 1143, PO-1369). */ /* [7.999.471] Il bimbo porta divisa e calzettoni (giro 1109b); scene-spogliatoio giudica la quota della finestra (giro 1141, PO-1367). */ /* [7.999.470] Le mascotte dell'ingresso in campo sono bambini veri (giro 1109, PO-1339). */ /* [7.999.469] La rete del centro sportivo nella scena del mister è una recinzione vera (giro 1140, PO-1366). */ /* [7.999.468] Il procuratore non resta più bloccato dietro intervista e verifica del mister (giro 1139, PO-1365). */ /* [7.999.467] I traguardi in Nazionale (PO-441, chiude PO-635). */ /* [7.999.466] Mappe dei capelli senza colore sul mento (1107), bambino vero in reparto e scuola calcio (1108), il Mondiale come cammino con qualificazioni su due stagioni (PO-440). */ /* [7.999.465] compagni con un'eta e ritiri (PO-437), ultimo contratto dai 32 anni e «Il dopo» (PO-438), la stagione fisica dai 30 anni (PO-439), la salvezza (PO-394), la fascia da capitano (PO-434). */ /* [7.999.464] il piano del mister come sfida (PO-381), lo studio dell avversario (PO-392). */ /* [7.999.463] «Le tue leggende» (PO-382), «Bentornato» con cartolina (PO-383), apertura di stagione Veloce o Completa (PO-425). */ /* [7.999.462] il filo del paese (PO-395), eventi rari e settimane da trentenne (PO-436); testimone di collaudo spot-266 (giro 1128). */ /* [7.999.461] sfide a meta carriera (PO-390), traguardi fino a 500 gol (PO-435), «Dieci anni di te» (PO-447); sonde e guardiani sistemati (giri 1127, 1133). */ /* [7.999.460] premi speciali al galà (PO-388), passaggio filtrante nel voto (PO-415), testi delle scelte (PO-389), gerarchia di chi batte rigori e punizioni anche nella lotteria (PO-416). */ /* [7.999.459] «Festeggia con la squadra» mostra davvero la festa nello spogliatoio (PO-387); un tiro fuori da lontano esce oltre la linea di fondo (giro 1126). */ /* [7.999.458] Primavera: giri 1134-1136 (PO-386, 422, 424). */ /* [7.999.457] premiazione della Nazionale: l eroe applaude il capitano finche la coppa non e sua, la base della coppa non copre il viso, la salita sul podio e una camminata vera (giro 1137, PO-1364). */ /* [7.999.456] polsini delle maniche lunghe dritti e sfumati (giro 1105 rifatto sopra le mani del giro 1087); guardiano polsini-1105. */ /* [7.999.455] tasto «Scegli» degli highlight nel colore della squadra per cui giochi: in Nazionale era il colore del club (giro 1123, rosso __CPM_NO_G1123) *//* [7.999.454] zoom a due dita e doppio tocco bloccati in tutto il gioco, non solo in partita (giro 1122, Antonio 21/12 «Togli ingrandimento»; rosso __CPM_NO_G1122) *//* [7.999.453] tasto «Ingresso in campo» nel colore della squadra per cui giochi: in Nazionale era rosso del club (giro 1121, rosso __CPM_NO_G1121; verde blu Italia, rosso rosso club) *//* [7.999.452] bambini credibili e statura vera dei corpi fuori partita (giri 1095, 1096); righe della tuta del mister senza scalini (1106); volti dello staff senza riflesso (1099); parate piu in tuffo e meno centrali (1120/1351, scelta di Antonio). */ /* [7.999.451] il tiro murato negli highlight 3D parte dal pallone vero e non vola piu all indietro (giro 1118); guardiano tiro-murato-1349. */ /* [7.999.450] prima partita e riapertura piu rapide: avvio diviso, scene senza ricerche inutili, tifosi della parata fermi, misuratore ?misura=1 (giri 1070-1076); aereo moderno (1117b); pre-partita Nazionale come il club (1120); salto di «Vai al prossimo momento» (1100). */ /* [7.999.449] tifosi di nuovo sugli spalti e serata con sagome (giri 1082, 1083); pullman con finestrini (1085); la trasferta europea arriva in aereo (1117); guardiani folla-1312, presentazione-1313, pullman-1315, aereo-1348, ingresso-285 e tiri-367 riparati. */ /* [7.999.448] passo della corsa piu rapido e attese ridotte (giro 1071); viso del mister nell ufficio (giro 1081, PO-1311); guardiani passo-1071, attese-1071, ufficio-1311 */ /* [7.999.447] avvio dell app piu rapido: pagina in due file lib-/app- con cache, service worker aggiornato (giro 1070, PO-1300; guardiano avvio-1070) */ /* [7.999.446] lo sponsor di maglia scaduto si rinnova con DUE offerte (sicuro o ricco), scelta dal tab Club; senza scelta entra il sicuro (giro 1091, PO-1321; guardiano sponsor-offerte-1091, rosso __CPM_NO_G1091) */ /* [7.999.445] il post per i seguaci dopo la partita importante si scrive anche dalla Home, sotto la Prossima partita; l'avviso dice dove (giro 1080, PO-1310; guardiano post-home-1310, rosso __CPM_NO_G1310) */ /* [7.999.444] anche i portieri portano il marchio dello sponsor del loro club (giro 1090, PO-1320); sponsor-1090 pretende tutte le maglie */ /* [7.999.443] lo sponsor di maglia del club si vede sul petto delle maglie 3D (giro 1090, PO-1320); guardiano sponsor-1090, rosso __CPM_NO_G1090 */ /* [7.999.442] Vai al prossimo momento fa tutto da solo: niente stop per gol e presenze, impulsi e interviste scelti in automatico (giro 1060, PO-1262) */ /* [7.999.441] le partite chiave sono solo quelle decisive (giro 1060, PO-1262) */ /* [7.999.440] Vai al prossimo momento si ferma meno: niente più stop per impulsi senza scelta (giro 1060, PO-1262) */ /* [7.999.439] ombra sotto il mento delle teste in partita di giorno (giro 1056, PO-1259) */ /* [7.999.438] saluto ai tifosi quando lasci una squadra (giro 1059, PO-1252) */ /* [7.999.437] giro 1055 PO-1258: tunnel: portale ad arco nella parete della tribuna */ /* [7.999.436] giro 1051 famiglia 2: il battitore resta sul punto del pallone nella fase di movimento */ /* [7.999.435] giro 1053 PO-1256: volti in partita di giorno e al tramonto senza macchie chiare */ /* [7.999.434] giro 1050 PO-1253: dopo il fallo il pallone non rotola più e l eroe non gira a gambe ferme */ /* [7.999.433] giro 1048 PO-1250 parte 2: pensilina del borgo e tubo di vetro dell arena ridisegnati */ /* [7.999.432] giro 1051 PO-1254 famiglia 1: l esito del rigore del compagno si vede, la scena dell eroe aspetta la fine della visione */ /* [7.999.431] giro 1052 PO-1255: nomi dei compagni allineati al primo caricamento, Coppa delle Nazioni senza svincolato */ /* [7.999.430] giro 1048 PO-1250: il tunnel dell ingresso in campo più bello */ /* [7.999.429] giro 1047 PO-1249: guance dei volti al tramonto senza chiazza grigia */ /* [7.999.428] giro 1049 PO-1251: tuta dei corpi senza difetti (gambe, scarpe, pelle sotto la manica, fascia dei calzoncini): l infermiera non luccica */ /* [7.999.427] giro 1046 PO-1248: volti all ingresso in campo più fedeli al ritratto */ /* [7.999.426] giro 1040 famiglia D: gancio di prova per la festa, guardiani ritarati */ /* [7.999.425] giro 1040 famiglia B: strumenti di prova per i guardiani di rigore e maxischermo */ /* [7.999.424] giro 1043 PO-1245: volti più naturali negli impegni e negli autografi */ /* [7.999.423] giro 1029 pezzo 26: capelli a 1024 anche in spogliatoio e presentazione */ /* [7.999.422] giro 1040 famiglia A: tifosi della parata, pelle e calcio di punizione corretti */ /* [7.999.421] giro 1039 PO-1236: ritratto delle teste 3D letto senza attese della scheda grafica */ /* [7.999.420] giro 1029 pezzo 25: parata con capelli a 1024, meno memoria grafica */ /* [7.999.419] giro 1029 pezzo 24: bimbi dell ospedale senza barba, viso da bambino */ /* [7.999.418] giro 1029 pezzo 23: nell ospedale pediatrico i bambini sono bimbi, più piccoli e in pigiama */ /* [7.999.417] giro 1029 pezzo 22: l eroe non muove più le gambe a vuoto negli highlight */ /* [7.999.416] giro 1037 PO-1233: in Home le storie che chiedono una scelta stanno in alto */ /* [7.999.415] giro 1035 PO-1229: mappe testa e capelli a 1024, meno memoria negli autografi */ /* [7.999.414] giro 1029 pezzo 21: volti pronti alla festa e pelle dell eroe in infermeria */ /* [7.999.413] giro 1036 PO-1232: il Mentore dello spogliatoio è un titolare anziano */ /* [7.999.412] giro 1035 PO-1227/1228 parte 1: teste 3D senza letture sincrone dalla scheda grafica */ /* [7.999.411] giro 1029 pezzi 19-20: scene 3D solo a volti pronti, uno scheletro per corpo anche in partita */ /* [7.999.410] giro 1030 lotto 8: colonna della carriera a 680 px da PC */ /* [7.999.409] giro 1029 pezzo 18: uno scheletro condiviso dalle maglie dei corpi, scene fuori partita più leggere */ /* [7.999.408] giro 1030 lotto 6: cursori del volume in Opzioni più leggibili */ /* [7.999.407] giro 1030 lotto 5: cifre di Come si inizia a tinta unita, più leggibili */ /* [7.999.406] giro 1029 pezzo 17: alberi del bordocampo con chioma morbida */ /* [7.999.405] giro 1029 pezzo 16: fumogeni della parata rotondi e sfumati */ /* [7.999.404] giro 1029 pezzo 15: ombre morbide sotto spot, autografi e ritiro */ /* [7.999.403] giro 1029 pezzo 14: transenne del pullman in una sola istanza */ /* [7.999.402] giro 1029 pezzo 13: tifosi della parata più leggeri in memoria */ /* [7.999.401] giro 1022 pezzo 8b: sul fallo dell eroe il pallone resta vicino a chi lo subisce */ /* [7.999.400] parata: ombre della squadra sul tetto del pullman; ritiro: alberi a chioma morbida con verdi non slavati (PO-1219, giro 1029 pezzi 11 e 12); guardiani ombre-1029 esteso e ritiro-1029 */ /* [7.999.399] scambio di maglia rifatto: maglia di stoffa, gesti nuovi, piedi fermi, abbraccio piu naturale e scambio piu raro (PO-1221, giro 1031); guardiano scambio-1031 */ /* [7.999.398] highlights piu realistici, pezzo 8: sul fallo chi aveva il pallone cade al contatto e si rialza, non riparte palla al piede sotto la scritta FALLO (PO-1211, giro 1022); guardiano fallo-1022 */ /* [7.999.397] guanti del portiere: niente piu schegge e polsino a zig-zag, il guanto tiene texture e ritaglio della mano (PO-1211, giro 1022 pezzo 7); guardiano guanti-1022 */ /* [7.999.396] ombre di contatto sotto i corpi anche nella serata, nell ufficio, in infermeria, nella firma e a bordo campo (PO-1219, giro 1029 pezzo 10); guardiano ombre-1029 */ /* [7.999.395] highlights piu realistici, pezzo 6: dopo un cross sull occasione la consegna va al compagno che attacca, il portiere non para piu un pallone che nessuno ha toccato (PO-1211, giro 1022); guardiano consegna-1022 */ /* [7.999.394] gala piu curato: parete LED dietro al trofeo, filo d oro sul podio, tappeto di velluto, ombre di contatto sotto i corpi (PO-1219, giro 1029 pezzo 9); guardiano gala-1029 */ /* [7.999.393] parata: le dita dell eroe non finiscono piu dentro il palmo (falangi da 145 a 109 gradi al massimo) (PO-1224, giro 1029 pezzo 8); guardiano dita-1029 */ /* [7.999.392] pullman della parata piu moderno: scocca arrotondata, parabrezza inclinato, vetrata continua, livrea con vela (PO-1223, giro 1029 pezzo 7); guardiano pullman-1029 */ /* [7.999.391] infermeria 3D piu curata: piastrelle a meta parete, battiscopa, vinile scuro, controsoffitto con plafoniere (PO-1219, giro 1029 pezzo 6); guardiano infermeria-1029 */ /* [7.999.390] grafica schermate: riquadri dello Staff privato nell Ufficio piu curati (PO-1220, giro 1030 lotto 4); guardiano anteprima-1030 esteso */ /* [7.999.389] bordocampo piu leggero: alberi a tre ciuffi irregolari in due istanze invece di 28 mesh (PO-1219, giro 1029 pezzo 5); guardiano bordocampo-1029 */ /* [7.999.388] highlights piu realistici, pezzo 5: pressing, chiamata e conduzione a radice ferma tengono i piedi piantati, la presa non si scioglie a scatti (PO-1211, giro 1022); guardiano piedi-1022 esteso */ /* [7.999.387] scena della firma: primo piano con la camera piu lontana dalla mano e penna tenuta fra pollice e indice (PO-1219, giro 1029 pezzo 4); guardiano firma-1029 */ /* [7.999.386] scena parata piu leggera: i tifosi fuori quadro non aggiornano mixer e spalle, chiamate di disegno da 314 a 239 (PO-1219, giro 1029 pezzo 3); guardiano parata-1029 */ /* [7.999.385] scene 3D piu leggere e credibili: una mappa dei capelli per colore (autografi da 9 mappe a 3) e niente passi sul posto nell idle dei giocatori in scelta (PO-1219, giro 1029); guardiani capelli-1029, passi-1029 */ /* [7.999.384] highlights piu realistici, pezzo 4: i gesti da fermo dell eroe (disperazione dopo il tiro sbagliato) tengono i piedi piantati (PO-1211, giro 1022); guardiano piedi-1022 */ /* [7.999.383] grafica schermate: riquadri piu curati nello stato vuoto «Nessuna coppa in corso» e simili (PO-1220, giro 1030 lotto 3); guardiano anteprima-1030 */ /* [7.999.382] tolto un commento di codice che compariva in cima a ogni schermata di carriera (bug del giro 1019; PO-1220, giro 1030 lotto 1); guardiano commento-1030 */ /* [7.999.381] dopo un trasferimento accettato le scene vanno in ordine: firma, visite mediche, presentazione, mai due insieme (PO-1208 e PO-1207, giro 1019) */ /* [7.999.380] sorteggio delle coppe: tabellone 3D con gli stemmi che si abbinano, tasto «Guarda il sorteggio» (PO-1210, giro 1021); guardiano sorteggio-1021 */ /* [7.999.379] firma del contratto nell ufficio del presidente: scena 3D dopo il trasferimento accettato e i rinnovi (PO-1208, giro 1019); guardiano firma-1019 */ /* [7.999.378] pullman: insegna dello stadio intera nel quadro su due righe, niente lampioni davanti all ingresso (PO-1209, giro 1020 b) */ /* [7.999.377] infermeria 3D: visita medica dopo un trasferimento e fisioterapia nella prima settimana d infortunio (PO-1206 ora PO-1207, giro 1018); guardiano infermeria-1018 */ /* [7.999.376] il pullman della squadra arriva allo stadio (scena 3D da fuori, circa 9 s, Salta) prima delle trasferte importanti e di Coppa Europa (PO-1209 ora PO-1210 viaggio, giro 1020); guardiano pullman-1020 */ /* [7.999.375] dopo «Torna alla home» il secondo «Gioca» funziona di nuovo (bug del giro 1006; PO-1216, giro 1027); playing-mdref riparato */ /* [7.999.374] sponsor dello scarpino: da un certo livello 3 offerte di marchi inventati, premio gol nell economia settimanale (PO-1204 ex PO-1205, giro 1016); guardiano scarpino-1016 */ /* [7.999.373] il mister viene esonerato: nuovo mister con stile vero e diverso dal cacciato, presentazione nell ufficio con tre risposte, il cacciato resta nello storico (PO-1203, giro 1014); guardiano esonero-1014 */ /* [7.999.372] nei Crediti compare anche la musica dell inno (PO-1169, giro 956 gruppo 1: crediti-254, chip-269) */ /* [7.999.371] highlights piu realistici, pezzo 3: sul colpo di testa murato il difensore va incontro al pallone e lo prende di testa, in piedi (PO-1211, giro 1022); guardiano testa-1022 */ /* [7.999.370] spogliatoio: chi parla e chi e seduto sta fermo con le gambe; ufficio del mister: mani appoggiate al tavolo senza attraversarlo (PO-1215 e PO-1217, giro 1026); guardiano spogliatoio-1026 */ /* [7.999.369] la pre-partita non si salta piu: scegli tu ogni volta come giocare (PO-1216, giro 1027); guardiano prepartita-1027 */ /* [7.999.368] scambio della maglia piu fluido e curato: abbraccio nuovo, niente mani sul viso ne corpi compenetrati (PO-1214, giro 1025); guardiano scambio-1025 */ /* [7.999.367] highlights piu realistici, pezzo 1: sul cross parato in presa il portiere esce e tiene il pallone fra le mani (PO-1211, giro 1022); guardiano presa-1022 */ /* [7.999.366] giornalista: niente domande su ultime partite e classifica a campionato non iniziato (PO-1213, giro 1024); guardiano nessun-passato-1024 */ /* [7.999.365] «Vai al prossimo momento» racconta cosa succede mentre scorre, tasto VAI piu chiaro e riepilogo finale piu corto (PO-1202, giro 1013); guardiano salto-1013 */ /* [7.999.364] scena autografi rifatta: capannello di 8 tifosi adulti con sciarpe e telefoni, niente fila ne bambini (PO-1212, giro 1023); guardiano autografi-1023 */ /* [7.999.363] giocatore del mese: a fine mese 3 candidati, voto dei tifosi, card e un po' di popolarita se vinci (PO-1204, giro 1015); guardiano giocatore-mese-1015 */ /* [7.999.362] ritorno da ex club: contro un club in cui sei stato avviso pre-partita, fischi/applausi in cronaca e scelta se esultare (PO-1206, giro 1017); guardiano ex-club-1017 */ /* [7.999.361] l'inno a centrocampo ha la sua musica, CC0 «A Legend Will Rise» (PO-476, giro 1010); guardiano inno-1010 */ /* [7.999.360] niente piu finestra pre-partita «Cambia»: si va dritti alla partita (PO-1160, giro 1006); guardiano partita-1006 */ /* [7.999.359] il rapporto col presidente conta su rinnovi, offerte/cessioni e promesse (PO-1091, giro 1008); guardiano presidente-1008 */ /* [7.999.358] nella card Prossima della Home il cammino: ultime 5 V/P/S colorate e record della stagione (PO-555, giro 1009); guardiano prossima-1009 */ /* [7.999.357] nel tuffo sul tiro del compagno il portiere resta sulla linea (PO-1200, giro 1001); guardiano portiere-1200 */ /* [7.999.356] l'agente propone «Voglio giocare le coppe europee» e «Tornare a casa» dai 30 anni (PO-1165, giro 1007); guardiano agente-1007 */ /* [7.999.355] strumento di prova delle punizioni, solo con ?cpmtest=1: nel gioco non cambia niente (PO-1129, giro 1005); guardiano punizione-1129 */ /* [7.999.354] nella festa il mister si gira col corpo verso il marcatore e la camera lo segue (PO-1198, giro 1003); guardiano gira-1003 */ /* [7.999.353] la parata del compagno si vede da vicino: inquadratura piu vicina alla porta per qualche istante (PO-948, giro 996); guardiano parata-948 */ /* [7.999.352] la presa del vincitore non sposta piu il pallone di scatto: niente salto a 36 u/s (PO-1193, giro 998); guardiano presa-998 */
/* [7.999.351] il cambio di stagione azzera le giornate giocate in memoria come al caricamento (PO-1195, giro 999); guardiano playedmd-stagione-999 */
/* [7.999.350] gesto di chi parla per il mister dell ufficio e sguardo verso chi ascolta in ufficio, bordo campo, festa (PO-1094 e PO-1105, giro 992); guardiano gesti-sguardi-992 */
/* [7.999.349] foto di squadra del ritiro senza compagni infortunati (PO-1119, giro 997); guardiano scene-919 */
/* [7.999.348] popolarita' oltre 65 piu' lenta: gradini 0,30/0,15/0,06, niente +1 d'obbligo sopra 65, obiettivi/premio di fine stagione e amichevoli passano dal freno; 100 diventa raro (PO-841, giro 993); guardiano popolarita-993, rosso __CPM_NO_G993 *//* [7.999.345] nelle partite Primavera simulate l eroe segna e fa assist come atteso (PO-1190, giro 989); guardiano primavera-989 */
/* [7.999.347] la coppa della parata del titolo e oro e non color crema (PO-941, giro 990); guardiano coppa-oro-941 */
/* [7.999.346] scena della fila degli autografi riparata: bambini non come una squadra, eroe a misura (PO-1191, giro 991); guardiano autografi-991 */
/* [7.999.345] nelle partite Primavera simulate l eroe segna e fa assist come atteso (PO-1190, giro 989); guardiano primavera-989 */
/* [7.999.344] «Ferma il salto» ridisegnato (PO-1189, giro 988 seconda mano) */
/* [7.999.343] a settimana 22 un avviso ricorda di aprire il riquadro della cessione del senatore, che altrimenti salta (PO-1098, giro 985); guardiano avviso-985, rosso CPM_NO_G985 */
/* [7.999.342] tasto fisso «Ferma il salto» sopra le scene per fermare «Vai al prossimo momento» (PO-1189, giro 988); guardiano ferma-salto */
/* [7.999.341] cartellone sponsor non piu doppio sopra il tabellino in sala stampa (PO-1143, giro 987); guardiano cartellone-987 */
/* [7.999.340] le saghe «La fascia» e «Il contratto» tornano dopo 2 stagioni (PO-1106, giro 986) */
/* [7.999.339] le scene del procuratore passano davanti a impulsi e verifica trimestrale (PO-1035, giro 984); guardiano procuratore-984 */
/* [7.999.338] stranieri nelle rose della Primavera: 1-2 per rosa (PO-1101, giro 983); guardiano stranieri-886 */
/* [7.999.337] la festa dopo una coppa ai rigori nomina chi ha segnato l ultimo rigore (PO-1188, giro 982); guardiano festa-rigori-982 */
/* [7.999.336] i livelli dell accademia contano a meta nel patrimonio netto come i beni (PO-1068, giro 981); guardiano accademia-981 */
/* [7.999.335] la festa nello spogliatoio parte anche per una coppa vinta ai rigori (PO-1095, giro 980); guardiano festa-rigori-980 */
/* [7.999.334] la tab Classifica mostra la classifica riallineata dopo la firma a gennaio (PO-1126, giro 977); guardiano classifica-977; caduta dell eroe con velocita d avvio stabile (PO-849, giro 972, caduta-972); testo «In classifica» del prepartita con ordinaClassifica259 (PO-1186, giro 978) */
/* [7.999.333] tasto «Salva una copia» in Home (PO-1183, giro 974); guardiano copia-331 */
/* [7.999.332] folla della parata del titolo piena anche da vicino (PO-940, giro 969); guardiano parata-969 */
/* [7.999.331] volti dei tifosi del ritiro diversi, cotti dalle figurine (PO-933, giro 968); guardiano ritiro-968 */
/* [7.999.330] stretching vero nella scena del ritiro (PO-932, giro 971) e letture di matchPlayersRef misurate (PO-927, giro 962); guardiani ritiro-971, lettori-962 */
/* [7.999.329] compito settimanale del mister verificato a fine partita di campionato: fiducia +4 se rispettato, -1 se mancato (PO-1168, giro 965); guardiano compito-965, rosso __CPM_NO_G965. *//* [7.999.328] Home: stadio di notte e tasto Nuova carriera piu' deciso (richiesta di Antonio 15/12 «Brutta la home»); rosso __CPM_NO_HOME_STADIO. *//* [7.999.327] testo delle offerte dopo i provini piu' chiaro (richiesta di Antonio 15/12 «Spiegazione troppo incasinata»). *//* [7.999.326] tuta del mister senza ali sui fianchi e niente puntini di pelle sul numero dei calzoncini nello spot (PO-1163, PO-1164); tuta-876 e impegni-863 con un braccio in piu'. *//* [7.999.325] «Vai al prossimo momento» si mette in pausa mentre c'è una scena 3D e riprende quando finisce (richiesta di Antonio 15/12); guardiano scena-pausa, rosso __CPM_NO_GSCENA. *//* [7.999.324] la fila degli autografi al centro sportivo (PO-1010/PO-1170): bambini con la tua maglia, versione piccola decisa da Antonio 08/12; guardiano autografi-883. *//* [7.999.323] Coppa Nazionale e cammino europeo restano al club vecchio dopo un trasferimento (scelte di Antonio 14/12: PO-963, PO-969); guardiano cammini-950. *//* [7.999.322] capo curva diverso per ogni club, col soprannome nello stile della sua citta' e del suo paese (252 nomi inventati, stabili); guardiano capo-curva-873c, rosso __CPM_NO_G873C. *//* [7.999.321] saghe «La fascia» e «Il ragazzo» a circa il 20% (scelta di Antonio 14/12). *//* [7.999.320] spalle dei presentatori del gala e dei bambini dell'ingresso in campo. *//* [7.999.319] spalle in tutte le scene 3D: la regola delle spalle passa anche su guardalinee e tifosi della parata. *//* [7.999.318] scene dello spogliatoio che cambiano: gavettone piu' lungo, festa cerchio e selfie, prepartita cerchio e capitano, frasi del mister alternate. *//* [7.999.317] vestito dell'eroe negli impegni: calzoncini che seguono la coscia nello spot, tuta al posto dell'abito sul palco. *//* [7.999.316] scambio di maglia vero: si tolgono la maglia, se la passano, la indossano; ombra del pallone spenta; scena 9,4 s. *//* [7.999.315] rigori: pallone sul dischetto disegnato (37,6, era 35) e l'eroe calcia il rigore che la serie gli assegna; rosso __CPM_NO_GRIG. *//* [7.999.314] Nazionale dai club: i convocati sono i giocatori veri dei club con quella bandiera. *//* [7.999.313] Chiedi al procuratore: squadra del cuore ed esperienza all'estero (valutazione, contatto vero, pista); guardiano agente-cuore. *//* [7.999.312] mister seduto alla scrivania nei colloqui dell'ufficio (mani sul piano, fermo, tuta). *//* [7.999.311] festa composta in premiazione: compagni fermi o braccia al cielo, coppa passata di mano. *//* [7.999.310] promessa ai tifosi: finestra d'esito con ricompensa/prezzo; capo curva «il Generale» al posto di «Zio Sciarpa». *//* [7.999.309] presentatori del gala con capelli e pelle della loro figurina. *//* [7.999.308] parete delle maglie in una fila che scorre in orizzontale (412 px). *//* [7.999.307] il legame con i compagni sopravvive al rollover di stagione (+7 a stagione insieme), salvataggi vecchi riallineati. *//* [7.999.306] riquadro KCC prestigioso a fine stagione (fondo scuro, «Campione» leggibile, tasto Inizia stagione che sfuma sull'ultima card). *//* [7.999.305] telefonata «ex compagno»: il nome viene dai compagni visti allora nello spogliatoio (mates della storia di stagione), non dalla rosa intera; guardiano ex-compagni-veri, rosso __CPM_NO_GEXC. *//* [7.999.302] Premi della stagione: i badge «Stagione straordinaria» e «Leggendaria» avevano il fondo chiaro cablato con testo da tema scuro (azzurro su azzurro, ~1,5:1); ora usano i token bgBlue/bdBlue/txBlue e bgAmber/bdAmber/txAmber (>8:1). */ /* [7.999.303] «I tuoi seguaci sui social» (giri 853+859, PO-956): contatore, post Umile/Carico/Polemico dopo le partite importanti, sponsor che guardano i seguaci; i due giri erano stati tolti dalla 281 con seguaci-853 rosso sul clic Polemico/Umile, ora verdi sulla base 301 (verde + rosso __CPM_NO_G853/__CPM_NO_G859). [7.999.301] tuta del mister: chiuse le due fessure sotto la vita ai lati del cavallo (Antonio 14/12 «Vedo ancora un buco sotto la vita»): fascia dei pantaloni fino a 0,78 e cavallo largo 0,09; tuta-876 braccio rosso __CPM_NO_G876B. *//* [7.999.300] conferenza stampa: niente domande di classifica a ultima giornata o titolo vinto (guardiano classifica-chiusa, rosso __CPM_NO_GCLC) */
/* [7.999.299] mister in tuta: fascia dei fianchi e cavallo nel colore dei pantaloni (era quasi nera, «si vedono le mutande», foto di Antonio 14/12) e mister fermo mentre parla a bordo campo e in ufficio (posa d'attesa 0,6 -> 0,02: mani 22 -> 0,2 cm in 3 s); guardiano tuta-876, rossi __CPM_NO_G876V/__CPM_NO_G876F. *//* [7.999.298] lista del CT: a inizio stagione, senza gare giocate, la riga dice «gol: stagione al via» invece di «0 gol» su tutti (foto di Antonio 10/12); ct-595 caso C, rosso __CPM_NO_G945. */ /* [7.999.297] serata di presentazione: nella prima battuta lo stemma del club (72 px) e il nome dello stadio (32 px, era 19) in grande, cosi' si riconosce lo stadio del club. Solo grafica. Rosso __CPM_NO_G_STAD. */
/* [7.999.298] lista del CT: a inizio stagione, senza gare giocate, la riga dice «gol: stagione al via» invece di «0 gol» su tutti (foto di Antonio 10/12); ct-595 caso C, rosso __CPM_NO_G945. */ /* [7.999.297] serata di presentazione: nella prima battuta lo stemma del club (72 px) e il nome dello stadio (32 px, era 19) in grande, cosi' si riconosce lo stadio del club. Solo grafica. Rosso __CPM_NO_G_STAD. */
/* [7.999.296] albo delle coppe europee: i vincitori derivati non fanno piu' strisce della stessa nazione (indice mescolato con _mix32; prima UEL stagioni 2-7 tutte francesi). Misura: serie max 5/7/6 -> 3/3/3 su 40 stagioni. Guardiano npm run albo-mix, rosso __CPM_NO_G_ALBOMIX. *//* [7.999.295] il filetto sotto GOOOOL!/ASSIST! prende il colore della squadra per cui gioca l'eroe (in Nazionale quello della nazionale, prima sempre quello del club, rosso nella foto di Antonio); sui colori molto scuri un bordo chiaro sottile. Solo grafica. *//* [7.999.294] «Vai al prossimo momento» da infortunato: con una gara della Nazionale da giocare il tasto era spento («prima la Nazionale») e l'eroe fuori gioco restava fermo; ora la corsa simula la gara (come il Simula della Home) e prosegue. Rosso __CPM_NO_GINFNAZ. */ /* [7.999.292] maglie dei giocatori a 256 invece di 512 (scelta di Antonio 13/12): tele alla 3a partita a regime 45,7 -> 35,3 Mpx, heap invariato; memoria-938/maglie-numero/strisce-corpo verdi su GitHub. Rosso __CPM_NO_KIT292. *//* [7.999.291] il «Simula» della Home con una gara della Nazionale da giocare la simula (era spento con «prima la Nazionale»): parola di Antonio 13/12 «Il pulsante simula e' bloccato». Guardiano simula-home-940, rosso __CPM_NO_GSIMHOME. */ /* [7.999.290] giro 939: il campo 2D si ridisegna a ~30 al secondo invece che a ogni fotogramma (CPU del disegno -43% sul banco: 10,8 -> 6,2 ms/s); stesso aspetto e stessa velocita' (dt accumulato). Guardiano campo2d-939, rosso __CPM_NO_G939. Non girati: memoria-938, gate, catena. *//* [7.999.289] «Simula» anche nelle gare della Nazionale (convocazione + pre-partita), come il club: parola di Antonio 13/12 («devono essere simulabili come le altre») che supera PO-916/giro 707. Guardiani avvio-707 e nazionale-ko-793, rosso __CPM_NO_GSIMNAZ. */ /* [7.999.288] spogliatoio e festa dopo la partita: il punteggio e' gia' dal lato dell'eroe (homeScore=miei gol), isHome non lo scambia piu': 5-1 in trasferta non apre piu' «SPOGLIATOIO · SCONFITTA 1-5»; guardiano punteggio-940, rosso __CPM_NO_G940. */
/* [7.999.287] esiti azione su una riga a 412 px: titoli degli assist non finalizzati accorciati («Assist perfetto · parato»), nome della giocata accodato solo se sta in una riga, assist non finalizzato in ARANCIONE (ok parziale). Guardiano assist-298. [7.999.286] teste 3D piu' rapide a volti identici bit per bit (celle dei ricci ricordate, sfocature per righe, margine della trama senza liste per texel e a fette piu' corte): cottura -11 %, lettura -5 % sul banco; rosso __CPM_NO_G937, sonda teste-rapide-misura.mjs (impronte), memoria-275 verde */ /* [7.999.285] /* [7.999.285] mister in tuta del club in tutte le scene (panchina, premiazione, spogliatoio, ufficio: decisione PO 09/12), mani nude fino al polso (zona della pelle dalle ossa della mano), niente mappe del busto a 1024 in partita (2a partita 319 -> 287 MB); guardiano mister-tuta, rossi __CPM_NO_GTUTA/__CPM_NO_GMANI. [7.999.284] giri 935 (PO-1132: file 3D dei corpi liberati dopo il caricamento, rumore delle teste preparato piu' in fretta) e 936 (PO-1133: tornando dal background nella stessa scheda il gioco resta sulla schermata e allo scorrimento di prima). [7.999.283] giro 934 (PO-1131): la cache delle maglie si svuota a fine partita e le figurine cotte non tengono piu' la foto letta; heap alla 3a partita 430 -> 365 MB, memoria-275 verde; cache teste resta a 48 (PO 12/12) · [7.999.282] giro 933 (PO-1130): la scena 3D della partita finita si libera (ascoltatori del contesto grafico tolti allo smontaggio), memoria-275 verde e rosso · [7.999.281] giri 837, 854-932 senza 853, 859 e 881 (spogliatoio, ufficio del mister, notte di mercato, saghe, gavettone, Primavera e prima squadra, calendario, punizioni) · [7.999.280] Partita: compagno in fila, reazioni ai beni, parate con folla, saluti e bandiere, corpo e allungo al contatto, inciampo al tocco, gol vissuta. Carriera: festa della convocazione, prestigio nei KO del Mondiale, la tua estate, figlio d'arte col padre in tribuna, popolarità misurata, forma del prossimo avversario. Controlli: censimenti, lettori morti, runner, stacco-807, bordo-752 (giri 824-860). */ /* [7.999.279] Carriera: un verdetto già scritto non è più «partita chiave» (819); Trofeo d'Oro coi trofei veri dei rivali e gol che pesano di più (821); l'ex compagno che telefona era davvero nel tuo spogliatoio (822); accademia dell'Ufficio a tre livelli (816); scheda Giovane dell'anno leggibile (820). Partita: deviazione decisa dal motore e visibile in campo (796, 804); stacchi che non si perdono e non si accorciano (807, 811); lati di piazzati e costruzione e punto del compagno seminati (802, 805, 810); 25 lettori sulle posizioni del motore (813); falli di squadra nel tabellino (818); mani e gomiti all'alzata del trofeo sul pullman (823). Controlli: 790, 803, 806, 808, 809, 812, 814, 815, 817. */ /* [7.999.278] La camera aspetta il nero vero dello stacco (792, 797: PO-1021, PO-1040); la scena del 29' parte dal pallone del motore (784, PO-1000); bersaglio del passaggio, punto del compagno e lato dei tiri seminati (795, 798, 801: PO-1037, 1042, 1043); controlli: Nazionale KO dal vivo (793), apriPartita780 in otto controlli (794), quick-gate sul rigore (799), pad-743 e tocco-213 (785), memoria del runner (800). */ /* [7.999.277] Nome corto in striscia senza lettere sovrapposte a 375 px (783, PO-1016); controlli: censimento dei salti con la patch 711 (765), agent-lifecycle riparato (774), calendario-nazionale caso A alla W.39 (786), D4 rosso di assist-nome-98 (787), audio-161 controllo 7 (788), tratto 3 di passaggio-476 (789), gesture-window passaggio corto (791). */ /* [7.999.276] giri 775-782: le punizioni si guadagnano come i rigori, nella Rosa «PU» e riquadro «Tiratori» (782, richiesta PO 08/12); impulsi di pioggia solo con pioggia vera e compagno che rientra dall'infortunio vero, annunciato dal vice-capitano (775, decisione PO 08/12); controlli: tuffo-719 rosso (779), piede-598 verde607 (781). */ /* [7.999.275] giri 768-780: il procuratore legge la scadenza vera del contratto (772) e le sue spinte usano «ultima stagione», un biennale appena firmato non e' piu' un motivo (773); controlli: Nazionale giocata in estate (768), tocco-670 rosso (771), teste-470 senza scipy (776), filtro del treno su lavoro/ (777), pass-forward (778), memoria delle pagine del banco (780). */ /* [7.999.274] giri 757-770: gli impulsi hanno una logica: il gioco ricorda per 12 settimane le tue scelte, il procuratore forza solo con un motivo, sosta e compleanno nelle settimane giuste (769, richiesta PO 08/12); sul fallo niente piu' scivolata tackle-3 sopra le gambe (763, decisione PO 07/12); deviazione-628 corretta (757); acquisti in Ufficio a 3 livelli piu' 5 beni nuovi, prezzi fissi a scalini, ultimo acquisto verso i 31-32 anni (759, decisioni PO 08/12); la scena si riposiziona solo a nero pieno (758); controlli: double-tap di career-critical stabile (762), passi per minuto indipendenti dall'ordine dei battiti (764), bracci rossi di npd-699 e angolo-653 (766, 767), fixture-727 nella MAPPA (770). */ /* [7.999.273] giri 731-760: sorteggi seminati di giornalista, indiscrezione e fatica (745); npd letto dalle posizioni del motore e di nuovo nel confronto dei guardiani (756); controlli: seconda corsa coi guardiani rimandati del trenino (731, decisione PO 08/12 07:44), portiere-525 nei tempi sul banco (754), calendario-nazionale riparato (760). */ /* [7.999.272] giri 746-755: sul rigore fuori il pallone non fa piu' la finta respinta (746); bordo del momentum non ridisegnato a ogni fotogramma (752, lentezza su PC); controlli: tiri-367 sotto carico (750), respiro-534 col minimo (755), trenino-317 senza ultimo rilascio e sui cloni corti (751, 753), consegne del varco 478 (748), sonde dei testi dei tasti (747). */ /* [7.999.271] sul tiro murato del compagno il portiere non finisce un tuffo partito prima (735); sul fuori niente tuffo e sul palo il tuffo verso il palo colpito (740); il pallone arriva davvero sul palo (741); via il codice del vecchio replay 3D, nessun replay per i giocatori (739, decisione PO 08/12); controlli più stabili: piede-598 (736), clic del provino (737), rigore fuori senza 393 (738), pad di tocco-213 (743), cella dei rilievi del treno (744) */ /* 7.999.270 */ /* [7.999.270] portiere piazzato sull'incornata da cross e controllo replay riparato sotto carico (715); risposta immediata al tocco su formazioni e «Ingresso in campo» (720); tiri del compagno fuori, sul palo o murati visibili in 3D (726); Coppa Nazionale fuori dalle soste, turno infrasettimanale (728); sonda del passaggio in avanti riparata (732); festa del big match giocata (733); scivolate-381 più corto (734) */ /* 7.999.269 */ /* [7.999.269] tornei della Nazionale in estate dopo il campionato, qualificazioni nelle soste, coppa saltata simulata (723); trofei vinti in prestito nel palmarès ma non al club (721); niente «campioni in carica» dopo un trofeo della sola Nazionale (724); posto europeo del club nuovo dopo un trasferimento d'estate e di gennaio (722, 725); tuffo dal lato giusto (719); salvataggio di prova ripulito (727); figurine rigenerabili senza scipy (729); trenino e secondo push (730) */ /* [7.999.268] parate più evidenti sugli assist (710), niente salti del pallone a fine arco (711), il tasto sulle formazioni risponde mentre si prepara la partita (714), la ripresa aspetta la scena successiva (716), Europa legata al club madre dopo il prestito (717), recupero della gara di coppa saltata (718) */ /* [7.999.267] l'eroe corre senza braccia alzate (704), il portiere si tuffa in tempo (702), parata del titolo con eroe e coppa sul tetto e tifosi veri (705), ritiro senza tifosi pupazzi né saltelli (701), attesa all'avvio più corta con le curiosità (703), Mondiale ogni 4 anni ed Europeo sfalsato, Coppa delle Nazioni negli anni dispari (706), Mondiale a 32 nazioni con 22 avversarie nuove (713), partita della Nazionale in 3 tocchi e senza «Simula» (707), matrimonio d'estate prima della prima di campionato (708), chi chiama l'eroe è qualcuno che conosci (709), la sorgente dell'arco vicino al pallone (700), controlli e sonde riparati (674, 675, 676, 677, 686, 698, 699, 712) */ /* 7.999.266 */ /* [7.999.266] l'eroe non scivola più a mezz'aria con le clip di scivolata (682), festa-537 gioca il big match dal salvataggio (684), banco con le posizioni ferme dopo la prima scena (683), tiri-367 stabile sotto carico (680), pulsante-477 col braccio verde riparato (687), pizzetti chiari più marcati (685), il portiere non si sposta più col tempo di lettura e «Rivedi» riparte dal centro porta (688), sonde senza attese fisse (689), quattro controlli giudicabili sulla macchina lenta (690), salti del pallone attribuiti (691), sonde di allargati-423/ingresso-294/ritiro riparate (692, 694, 693), via il ripiego 338 (695), nomi degli scrittori del pallone nel taccuino (696), base del trenino (697) */ /* 7.999.265 */ /* [7.999.265] controlli giudicati da GitHub al push (671), sonde in tempo di scena per angolo/fallo/deviazione/scatto (672), il procuratore riparte dal valore del giorno della firma (673), scivolata tackle-3 col tocco giusto (670), voci della partita in colonna (678), esiti «success» nelle sonde (679), teste chiare (681) */ /* 7.999.264 */ /* [7.999.264] l'eroe resta a terra dopo il fallo (664), su gi30 il difensore chiude (665), vincitore della coppa nel riquadro europeo (666), tiro che non passa dentro l'eroe addosso al tiratore (668), pizzetto fino al mento (667), piede-598 in tempo di scena (663), gara europea 23 verificata (669) */ /* 7.999.263 *//* [7.999.263] corpi separati nel fallo da dietro e nel velo (657), incongruenze della carriera (659), Vai al prossimo momento si ferma solo sulle cose importanti (660), Coppa Nazionale e posto in Coppa Europa (662) */ /* 7.999.262 *//* [7.999.262] interventi dell'eroe mai da tergo (650), angolo anche dopo Continua (653), l'eroe che cade si ferma (654), fine esultanza in dissolvenza e compagno mai davanti (656), pulsantini della barra centrati (658), posti europei a fine stagione per lega (661), scatto-638 riallineato (655) */ /* 7.999.261 *//* [7.999.261] deviazione in angolo (642), calendario coppe (647), recupero (645), allargati media (648), falli 631 e 652, inquadratura esultanza (651), predestinato (649) */ /* 7.999.260 *//* [7.999.260] giro 643 (PO-822): pelle-606 dentro pelle-240 · giro 640 (PO-807): dopo l'intercetto il pallone resta al difensore (piede-598 verde640/rosso640) · giro 646 (PO-811): obiettivo personale a ritmo solo col nuovo club (obiettivo-646) · giro 644 (PO-828): sul gol subito il tiro non passa dentro l'eroe (tiro-eroe-644) · giro 638 (PO-808): niente scatto indietro nella seconda scivolata (scatto-638) · pulizia del backlog */ /* 7.999.259 *//* [7.999.259] giro 628 (PO-777): la scivolata arriva sul tiro e puo' deviarlo (deviazione-628) · giro 629 (PO-791): sul gol subito l'eroe si allunga verso il pallone e lo manca (allungo-629) · giro 641 (PO-515): difficolta-156 ritarato su PO-360, gioco invariato · giro 639 (PO-823): numeri di maglia personalizzati per ogni rosa (maglie-639) · giro 632 (PO-785): ball-jump-census vede tutte e 26 le scene */ /* 7.999.258 *//* [7.999.258] giro 635 (PO-810): a mercato chiuso l'offerta scade (mercato-635) · giro 636 (PO-804): il fischio dopo l'ultimo highlight aspetta il debito delle scene (tempo-138 verde) · giro 630 (PO-782): pelle-240 confronta le teste cotte col ritratto · giro 637 (PO-820): esultanze lunghe e corali nei gol decisivi (esultanze-637) · giro 633 (PO-806): il riquadro dell'offerta e la firma dicono la classifica vera della lega (offerta-633) */ /* 7.999.257 *//* [7.999.257] Rilascio a mano (PO 04/12 «rilasci senza sosta»): con una scheda di scelta a schermo le righe di cronaca rifiutate aspettano la chiusura invece di perdersi (giro 618, PO-784, guardiano righe-cronaca-618); lo staff ha la sua statura, il mister non prende piu' quella da giocatore (giro 622, PO-796, guardiano mister-622). Solo controlli: cinque strumenti del treno riparati e i 25 rossi di stanotte spiegati (giro 612, PO-787). Sulle barbe piene la basetta e' meno scura, scarto da 24,6 a 17,6 punti (giro 620, PO-773, guardiano basetta-620); caschetti e capelli lunghi coprono l'orecchio e i volti femminili non sembrano maschili (giro 624, PO-776, guardiano teste-624).  · giro 625 (PO-800): 7 guardiani su 9 riallineati alle partite nuove col vivaio di nomi · giro 627 (PO-783): guance senza chiazze scure al tramonto (guance-627) · giro 623 (PO-798): tacco e rabona anche in partita normale per chi ha dribbling 78+ (gesti-motore-068) · giro 626 (PO-789): sul pallonetto l'intercetto si chiude sul piede del difensore (piede-598, rosso626) · giro 634 (bug ovunque): miglior livello, capolista, gradino delle ultime 5 e importi corretti (bug-ovunque) *//* [7.999.236] rilascio manuale (PO 04/12 «rilasci senza sosta»): nella rassegna di fine partita «Assist serviti a» e «Gol su assist di» stanno affiancate quando ci sono entrambe, la scheda 2 torna nel tetto (1,35 → 1,27 schermi a 375x667); finale-202 non e' piu' cieco (giro 536 = porto del giro 386, PO-516; rosso __CPM_NO_G386). *//* [7.999.235] rilascio manuale (PO 04/12 «rilasci senza sosta»): la zona Europa ha una regola sola (colori della classifica, ambizione e qualificazione vera: primi 2 nelle leghe senza serie B), dove la zona non esiste conta la distanza dall'obiettivo del club (decisione PO 04/12) e il confronto progetto/posizione parte dall'8a giornata (giro 530, PO-726 + PO-741; guardiano europa-530, rosso __CPM_NO_G530). *//* [7.999.234] rilascio manuale (PO 04/12 «rilasci senza sosta»): negli acquisti e investimenti i tasti COMPRA/FONDA sono spenti quando sul conto mancano i soldi (giro 528, PO-721; guardiano acquisti-528); la finestra del confronto col procuratore sta in una schermata del telefono e le figurine hanno un contorno che stacca (giro 531, PO-728; guardiano confronto-531); la cronaca in partita col testo grande non perde la fine della frase (giro 533, PO-732; guardiano cronaca-testo-533). *//* [7.999.233] rilascio manuale (PO 04/12 «rilasci senza sosta»): all'ingresso dal tunnel niente piu' parete nera dietro la bocca negli stadi senza copertura, il pannello LED col nome dello stadio non si disegna piu' sul lato del tunnel (giro 529, PO-722 b; guardiano tunnel-529, rosso __CPM_NO_G529). *//* [7.999.232] rilascio manuale (PO 04/12 «rilasci senza sosta»): la banda del trofeo non ripete piu' il titolo («CAMPIONI! · CAMPIONI!»), la promozione dice «PROMOSSI!» e una finale vinta ai rigori prende nome e tipo del trofeo in palio (giro 527, PO-704; guardiano titoli-527, rosso __CPM_NO_G527). *//* [7.999.231] rilascio manuale (PO 03/12 23:13): nelle scene il portiere avversario non si tuffa piu' prima del tiro, la parata la suona solo il canale di reazione (giro 525, PO-676; guardiano portiere-525, rosso __CPM_NO_G525); fascia bianca fra capelli e fronte misurata sulle teste nuove, non riprodotta (giro 526, PO-678, solo banco; guardiano capelli-526). *//* [7.999.230] rilascio manuale (PO 03/12 «unisci e rilascia i giri finiti»): il compagno che incorna il cross sale con la clip di testa, non con quella di corsa (giro 523 = porto della parte PO-664 del 380; guardiano testa-380); maxischermo delle curve misurato su tutte le 14 tipologie di stadio, difetto PO-593 non riprodotto (giro 521, solo banco; guardiano tabellone-521). *//* [7.999.229] rilascio manuale (PO 03/12 «non fermiamoci mai»): con «Simula» la presentazione al club nuovo apre la sala stampa prima di simulare (giro 522, PO-659; guardiano presentazione-522); il fallo cercato dall'eroe dà rigore in area e punizione fuori, per noi (giro 524 = porto del 389, PO-671; guardiano fallo-389). *//* [7.999.228] rilascio manuale su decisione del PO (03/12): difesa sui volti neri (giro 520: chiome con attributi propri, autodifesa su trame e tele perse, testimone TESTE520 nella nota del taccuino, interruttori da indirizzo ?no508= ?teste=0 ?no520=1; guardiano volti-difesa-520) + custode della notte che fissa la notte all'avvio (giro 519; guardiano notte-519). *//* [7.999.227] rilascio manuale su decisione del PO (03/12 «Rilascio a mano + giro sul custode», «514+516+517+518»): treno più veloce (giro 514: 18 macchine, parti da 35 min, completo 206→158 min); presentatori del galà di nuovo interi (giro 516: sviluppoColore178 sui GLB interfogliati del giro 403); testi delle card chiare leggibili (giro 517, contrasto ≥4,5:1); ritiro con una scena 3D diversa per pagina, cartelloni, spettatori, gazebo e niente scorrimento (giro 518); guardiano volti-neri-515. *//* [7.999.226] rilascio manuale su decisione del PO (02/12 «Rilascia subito»): vagone lavoro/209 — serata di presentazione (PO-715), torri e folla 3D (PO-716), tasti in partita (PO-717), giri 495-501/503/505; riparazioni del giro 508 (memoria delle teste, clone lento, registro GLB) unite alle teste 224/225 (giro 511); giro 513: l'eroe nel tiro caricato avanza dove guarda il corpo (niente piede che pattina). Trenino 46928740000: 399/448 verdi, rossi residui dichiarati dal PO. *//* [7.999.225] rilascio manuale su decisione del PO (01/12 «più deciso, poi rilascio»): prepartita (PO-724) — tasto «Gioca solo i momenti salienti» quasi pieno nel colore del club con bordo a riflesso, fulmine grande e lampo ogni 4,8 s (spento con riduci animazioni), testo chiaro/scuro scelto per contrasto ≥4,5:1 (giro 510); schermata compattata, «Torna alla home» nello schermo su 412x838/375x762/360x780 (giro 509). Guardiano prepartita-509, rossi __CPM_NO_G509/__CPM_NO_G510. *//* [7.999.224] rilascio manuale su decisione del PO (01/12 «rilascia così i volti»): teste pronte prima del fischio (giro 502: pre-cottura nel prepartita, memoria su disco, capelli lisci) + nasi meno sporgenti, attaccatura dei capelli come la figurina, ciuffo senza punte (giro 507). Guardiani volti-507, teste-502. *//* [7.999.223] rilascio manuale su decisione del PO (30/11 «Rilascio a mano senza treno»): teste nuove dei giocatori ACCESE di default (giri 488→491→493→496: volti dalla figurina, forma del volto, capelli corti, chiazze, cottura a fette senza blocchi; ritirata __CPM_NO_TESTE496 o localStorage cpm-teste496=0). */
/* [giro 63 PO-072 DT-01] Le note di versione 7.4xx-7.999.x che stavano qui (433 righe di soli commenti, 799 KB) sono in docs/archivio/note-versione-src07.md. */
const SAVE_VERSION=9;// v9 [7.6.0 FASE 2]: clubEvo (evoluzione pluriennale del club: fanbase/stadiumTier/budget/seasonsTop-Low) — migration retro-compatibile. v8 [5.81.0 BIL-3b]: bankBalance (stipendio accumulato, €) + perkTrainer/perkNutrition (staff personale) — migration retro-compatibile. v7: player.foot
/* [giro 545 PO-573, porto del giro 399] SALVATAGGIO DI UNA VERSIONE PIU' NUOVA. Prima veniva aperto e ritimbrato
   alla versione di questo gioco (migrazione, src/17) e l'autosalvataggio lo riscriveva: i campi che questa versione
   non conosce si perdevano. Ora si RIFIUTA (src/19: Continua, auto-ripresa, importazione, backup) e su disco non si
   tocca niente: chi torna alla versione nuova lo ritrova. La versione e' la piu' alta fra busta e giocatore.
   Rosso __CPM_NO_G399 = comportamento di prima. Guardiano npm run save-compat (caso 6, verde + rosso). */
const versioneSalvataggio399=d=>Math.max(+(d&&d.saveVersion)||0,+(d&&d.player&&d.player.saveVersion)||0);
const troppoNuovo399=d=>!(typeof window!=='undefined'&&window.__CPM_NO_G399)&&versioneSalvataggio399(d)>SAVE_VERSION;
// 5.67.0 — TABELLONE realistico del torneo per NAZIONALI (Europeo/Mondiale): dopo il girone la fase a
//   eliminazione segue Ottavi → Quarti → Semifinale → Finale (prima saltava dritta alla semifinale).
//   Ordine + etichette condivisi tra il gestore d'esito e la UI così round/label restano coerenti.
const EM_KO_ORDER=["r16","quarti","semi","final"];
const EM_KO_LABEL={r16:"Ottavi",quarti:"Quarti",semi:"Semifinale",final:"Finale"};
// 5.71.0 — COERENZA DATASET: mappa canonica evento(diary/worldMemory type)→CONTESTO. Sorgente unica di verità.
//   Ogni schermata SPECIFICA di un contesto (Nazionale, ecc.) filtra per scope invece di elencare i type a mano
//   → niente contaminazione (es. la Coppa Nazionale, evento di CLUB, non compare più tra i momenti in Nazionale)
//   e default sicuro: un nuovo type non mappato NON finisce mai in una schermata di contesto sbagliato.
//   Le viste "carriera intera" (diario completo, hall of fame) restano volutamente senza filtro.
const EVENT_SCOPE={
  // CLUB / LEGA / COPPA NAZIONALE / derby — dominio del CLUB (mai nella schermata Nazionale)
  first_goal:"club", hattrick:"club", milestone:"club", mvp_mese:"club", cup_trophy:"club",
  record_club:"club", derby_win:"club", ex_club:"club",
  league_top_scorer:"league", league_mvp:"league", team_of_year:"league", record:"league",
  pallone_oro:"award", scarpa_oro:"award",
  // NAZIONALE / INTERNAZIONALE — SOLO questi nella schermata Nazionale
  first_national:"national", first_national_goal:"national", national_debut:"national", national_goal:"national",
  euro_mondiale:"international", euro_mondiale_trophy:"international", nations_cup:"international",
  /* [giro 1869 · PO-2096] il girone di qualificazione e l'uscita dal torneo sono della Nazionale: senza scope la scheda «Momenti in
     Nazionale» non li vedeva e ripiegava sulla memoria grezza («🏆 nations_cup · S.3»). Rosso window.__CPM_NO_G1869. */
  ...((typeof window!=="undefined"&&window.__CPM_NO_G1869)?{}:{cammino440:"international", euro_mondiale_out:"international"}),
  career_moment:"generic",
};
const _NATIONAL_SCOPES=new Set(["national","international"]);
function isNationalEvent(type){return _NATIONAL_SCOPES.has(EVENT_SCOPE[type]);}// true solo per eventi di NAZIONALE/torneo internazionale
// Roadmap Play Store 1.6b — DONAZIONE ESTERNA PURA: link a un provider esterno (Ko-fi/PayPal/Buy Me a Coffee),
//   aperto nel browser di sistema. NESSUNA ricompensa in-app → resta fuori da Google Play Billing (regola Play) e
//   il Data Safety resta "nessun dato". Imposta l'URL del tuo provider; se VUOTO il bottone NON appare (ship-safe).
const DONATION_URL="https://paypal.me/elevoraCPM";// link donazione esterna (PayPal); "" per nasconderlo
const PRIVACY_URL="https://korward-elite.pages.dev/privacy.html";/* [giro 1573] il sito e'  korward-elite.pages.dev (il vecchio github.io non e' piu' quello pubblicato) *//* [giro 118 PO-322] informativa privacy: Google la chiede raggiungibile anche DENTRO l'app (Opzioni). Si apre fuori dall'app, come la donazione. Rosso __CPM_NO_G118P */
const openPrivacy=()=>{try{window.open(PRIVACY_URL,"_blank","noopener,noreferrer");}catch(e){}};
/* [giro 134 PO-334 «Dentro l'app»] il testo dell'informativa per il pannello in Opzioni (Privacy134, src/19): NON si scrive a mano, si genera da privacy.html (fonte unica) con tools/privacy-testo.mjs; check-src.mjs blocca se diverge. La mail e' il segnaposto ["m"], ricomposto da _feedbackTo(). Rosso __CPM_NO_G134P: si torna al link fuori dall'app. */
/*PRIVACY134-INIZIO: generato da tools/privacy-testo.mjs da privacy.html — NON modificare a mano*/const PRIVACY134=[["h1","Informativa sulla privacy"],["data","Ultimo aggiornamento: 23 dicembre 2026"],["tldr",["Versione breve: l'app non raccoglie, non invia e non condivide alcun dato personale. Tutto resta sul tuo dispositivo."]],["p",["Korward Elite (\"l'app\", \"il gioco\") è un simulatore di carriera calcistica gratuito. Questa informativa spiega quali dati l'app tratta."]],["h2","1. Dati raccolti"],["p",[["b","Nessuno."]," Korward Elite non raccoglie dati personali, non richiede registrazione né account, non usa identificatori pubblicitari e non include SDK di analisi o tracciamento di terze parti."]],["h2","2. Salvataggi di gioco"],["p",["I progressi della tua carriera (giocatore, statistiche, calendario, classifiche, diario) sono salvati ",["b","esclusivamente in locale"]," sul tuo dispositivo (archiviazione locale del browser, ",["c","localStorage"],", che l'app usa per aprire il gioco: l'app dello store è una Trusted Web Activity di Chrome). Questi dati:"]],["ul",[["non lasciano mai il dispositivo;"],["non sono accessibili a noi né a terzi;"],["possono essere esportati e reimportati da te tramite la funzione \"Esporta salvataggio\" (un file JSON che gestisci tu);"],["vengono rimossi disinstallando l'app o cancellando i dati dell'app dalle impostazioni di sistema."]]],["h2","3. Permessi"],["p",["L'app non richiede permessi sensibili (niente posizione, contatti, fotocamera, microfono, archiviazione esterna). Non usa l'Advertising ID."]],["h2","4. Donazioni (facoltative)"],["p",["Se l'app mostra un pulsante \"Sostieni lo sviluppo\", questo si limita ad ",["b","aprire un link esterno"]," (es. Ko-fi / PayPal / Buy Me a Coffee) nel browser di sistema. L'eventuale donazione avviene interamente sulla piattaforma del provider esterno, secondo la sua privacy policy: ",["b","l'app non gestisce e non riceve alcun dato di pagamento"]," e non concede alcuno sblocco o vantaggio in cambio."]],["h2","5. Segnalazioni e idee (facoltative)"],["p",["Dal gioco puoi segnalare un problema o proporre un'idea. Il gioco ti ",["b","mostra prima il testo"],": versione del gioco, tipo di dispositivo (sistema operativo e browser, senza modello né identificativi), misure dello schermo e punto del gioco (stagione, settimana, scheda). Non contiene il tuo nome né i tuoi contatti e ",["b","non viene inviato automaticamente"],": lo copi e lo mandi tu dove preferisci, oppure lo apri come mail nella tua app di posta. In quel caso riceviamo la mail come qualsiasi messaggio, col tuo indirizzo, e la usiamo solo per rispondere e migliorare il gioco."]],["h2","6. Funzione AI (disattivata nella versione store)"],["p",["Il codice del gioco include una funzione opzionale di analisi tattica basata su AI. ",["b","Nella versione pubblicata sullo store questa funzione è disattivata"],": non viene effettuata alcuna chiamata di rete verso servizi esterni. (Nella versione web del gioco la funzione è attivabile solo dall'utente inserendo una propria chiave API; in quel caso il testo della richiesta viene inviato al fornitore AI scelto dall'utente. Questo non riguarda l'app dello store.)"]],["h2","7. Minori"],["p",["L'app è adatta a tutte le età, non raccoglie dati e non contiene pubblicità. Non vengono trattati dati di minori perché non viene trattato alcun dato personale."]],["h2","8. Modifiche"],["p",["Eventuali aggiornamenti a questa informativa saranno pubblicati a questo stesso indirizzo, con la data di aggiornamento in alto."]],["h2","9. Contatti"],["p",["Per domande sulla privacy: ",["m"]]],["piede","Korward Elite — tutti i nomi di club, leghe, competizioni e giocatori sono di fantasia."]];/*PRIVACY134-FINE*/
const privacy134On=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G134P);
/* [giro 260 · decisione PO 17/11 B «Toglierlo nell'app store»] il «Sostieni il progetto» NON compare dentro l'app (TWA com.korward.elite) e
   resta sul sito. Criterio unico, quello del giro 120 in src/00-head.html: window.__CPM_APP_TWA, acceso se l'indirizzo porta ?app=twa
   (start_url del manifest TWA e urlAvvio del progetto Android) oppure il referrer comincia con android-app://com.korward.elite; il segno
   resta per la sessione della scheda (sessionStorage «cpm-app-twa»). display-mode standalone NON basta: e' vero anche per la PWA
   installata dal sito, che non passa dallo store. Rosso: window.__CPM_NO_G260 (il pulsante torna anche nell'app). */
/* [giro 370 · decisione PO 26/11 01:30 «Mostralo subito, come PLINTO»] la decisione del 17/11 e' ANNULLATA: il «Sostieni il progetto»
   torna anche dentro l'app (TWA), con la stessa disposizione del sito (filo a sinistra di «Idee e feedback»). Il criterio del giro 120
   (window.__CPM_APP_TWA) resta per le altre differenze sito/app, che non cambiano. __CPM_NO_G260 non ha piu' effetto. Rosso:
   window.__CPM_NO_G370 rinasconde il pulsante nell'app (comportamento del giro 260). */
/* [giro 3300 · Antonio 27/12 22:34 «ok non rischiamo»] SUPERA la decisione del 26/11 (giro 370): nell'app Play (TWA) il «Sostieni il progetto» e ogni
   altro punto che porta a PayPal NON compaiono: la regola Google sui pagamenti (support.google.com/googleplay/android-developer/answer/9858738)
   vieta di portare a un metodo di pagamento esterno e non si puo' confermare che una donazione personale sia ammessa. Nel browser resta com'e'.
   Criterio unico __CPM_APP_TWA (src/00-head.html: ?app=twa, referrer android-app://, oppure il segno di sessione «cpm-app-twa» che sopravvive
   alla ricarica senza parametro). Tutti i punti (Servizi del filo, striscia, fine stagione) passano da questa funzione e da openDonation.
   Rosso: window.__CPM_NO_G3300 rimette il pulsante anche nell'app. Guardiano: tests/visual store-236 (S9). */
/* [giro 3302 · Antonio 28/12 01:55, scheda «Subito, come Plinto»] SUPERA il giro 3300: «Sostieni il progetto» torna anche nell'app Play (TWA), come sul sito.
   Rischio dichiarato ad Antonio: la regola Google sui pagamenti (answer/9858738) potrebbe essere contestata. Rosso: window.__CPM_NO_G3301 lo rinasconde nell'app
   (comportamento del giro 3300). Ritirata a mano: tornare alla riga col solo __CPM_APP_TWA. */
const donazioneVisibile260=()=>!!DONATION_URL&&!(typeof window!=="undefined"&&window.__CPM_APP_TWA&&window.__CPM_NO_G3301);
const openDonation=()=>{try{if(!donazioneVisibile260())return;window.open(DONATION_URL,"_blank","noopener,noreferrer");}catch(e){}};
// #6: indirizzo feedback OFFUSCATO (non in chiaro nel sorgente) — ricomposto a runtime dai char-code → niente scraping banale
const _feedbackTo=()=>String.fromCharCode(107,111,114,119,97,114,100,46,100,101,118,116,101,97,109,64,103,109,97,105,108,46,99,111,109);/* [21/09 · direttiva PO: «la mail delle idee non deve essere inviata piu' alla mia mail, ma a korward.devteam@gmail.com»] La casella personale del PO esce dal gioco. Resta l'offuscamento in codici di carattere: e' li' perche' un indirizzo scritto in chiaro dentro una pagina pubblica viene raccolto dai raccoglitori di spam, e la casella nuova merita la stessa protezione della vecchia. */
const openFeedback=()=>{try{const to=_feedbackTo();const s=encodeURIComponent("💡 Idee & Feedback — Korward Elite");
  const b=encodeURIComponent("Ciao! Ecco la mia idea / il mio feedback per Korward Elite:\n\n\n— (scrivi qui) —\n\nGrazie!");
  window.open("mailto:"+to+"?subject="+s+"&body="+b,"_blank");}catch(e){}};
/* [giro 1573 · PO-1800, incarico del coordinatore 23/12 per i tester nuovi dei social: «un modo semplice per segnalare un problema
   (versione, telefono, cosa stava facendo)», scelta del coordinatore A+B] «Idee e feedback» apriva una mail con solo «scrivi qui»: chi
   segnalava non diceva versione, telefono e punto del gioco, e chi arriva da WhatsApp/Facebook/Instagram spesso la mail sul telefono non
   la usa. Ora apre la finestra Segnala1573 (src/19): mostra il testo PRIMA di mandarlo, con soli dati del gioco e del dispositivo (versione,
   app o sito, sistema e browser dal browser stesso, misure dello schermo, stagione/settimana/scheda); nessun nome, nessun contatto, nessun
   modello esatto del telefono, niente che parta da solo. Due strade: «Copia il testo» (lo incolli dove vuoi) e «Scrivi una mail» (la stessa
   mail di prima, col testo gia' scritto). Il contesto lo scrive CareerApp in window.__CPM_CTX1573. Rosso __CPM_NO_G1573 = mail vuota di prima. */
const _g1573=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G1573);
const _SCHEDE1573={dashboard:"Home",season:"Stagione",stagione:"Stagione",club:"Club",career:"Carriera",carriera:"Carriera",agent:"Agente",agente:"Agente",office:"Ufficio",ufficio:"Ufficio",profile:"Profilo",training:"Allenamento",calendar:"Calendario",standings:"Classifica"};
function datiSegnala1573(){const r=[];try{
  r.push("Versione: "+GAME_VERSION);
  const app=(typeof window!=='undefined'&&window.__CPM_APP_TWA)?"app (Play Store)":((typeof matchMedia!=='undefined'&&matchMedia("(display-mode: standalone)").matches)?"sito installato":"sito");
  const ua=(typeof navigator!=='undefined'&&navigator.userAgent)||"";let so="altro";let m;
  if((m=ua.match(/Android\s([\d.]+)/)))so="Android "+m[1].split(".")[0];else if((m=ua.match(/(iPhone|iPad).*?OS\s(\d+)/)))so="iOS "+m[2];else if(/Windows/.test(ua))so="Windows";else if(/Mac OS X/.test(ua))so="Mac";else if(/Linux/.test(ua))so="Linux";
  let br="";if((m=ua.match(/(SamsungBrowser|Firefox|Edg|OPR|Chrome|Version)\/(\d+)/)))br=" · "+({SamsungBrowser:"Samsung Internet",Edg:"Edge",OPR:"Opera",Version:"Safari"}[m[1]]||m[1])+" "+m[2];
  r.push("Dove: "+app+" · "+so+br);
  const w=Math.round(window.innerWidth||0),h=Math.round(window.innerHeight||0),d=Math.round((window.devicePixelRatio||1)*10)/10;
  r.push("Schermo: "+w+"×"+h+(d!==1?" (×"+String(d).replace(".",",")+")":"")+((typeof screen!=='undefined'&&screen.orientation&&/landscape/.test(screen.orientation.type||""))?" · orizzontale":""));
  const c=(typeof window!=='undefined'&&window.__CPM_CTX1573)||null;
  if(c&&c.s)r.push("Nel gioco: stagione "+c.s+", settimana "+(c.w||1)+(c.tab?" · "+(_SCHEDE1573[c.tab]||c.tab):"")+(c.pro==="u18"?" · Primavera":""));else r.push("Nel gioco: fuori dalla carriera");
}catch(_e){}return r;}
const testoSegnala1573=(tipo)=>(tipo==="idea"?"La mia idea:\n\n":"Cosa è successo (e cosa stavi facendo):\n\n")+"— Dati per gli sviluppatori —\n"+datiSegnala1573().join("\n");
const mailSegnala1573=(tipo)=>{try{const s=encodeURIComponent(tipo==="idea"?"💡 Idea — Korward Elite":"🛠️ Problema — Korward Elite");window.open("mailto:"+_feedbackTo()+"?subject="+s+"&body="+encodeURIComponent(testoSegnala1573(tipo)),"_blank");}catch(e){}};
const apriSegnala1573=()=>{if(!_g1573())return openFeedback();try{window.dispatchEvent(new CustomEvent("cpm-segnala1573"));}catch(_e){openFeedback();}};
// Sprint ENV — ambiente rilevato automaticamente dal runtime (non gestito manualmente).
// PRODUCTION = deploy GitHub Pages (*.github.io). Tutto il resto (staging githack, locale, localhost) = TEST.
const APP_ENV=(()=>{try{const h=(location.hostname||"").toLowerCase();if(h.endsWith("github.io"))return"PRODUCTION";return"TEST";}catch(e){return"TEST";}})();
// Sprint 15 — Interview system with consequences (200+ questions)
// [7.8.11 collaudo tester] UNICA sorgente per le etichette del tono di risposta: prima il BOTTONE (Sprint 120)
//   mappava umile→"🎯 Critico" mentre il FEEDBACK post-scelta mappava umile→"🙏 Umile" (stesso tono, due nomi
//   diversi → «scelgo "critico" ma mi scrive "umile"»). Un solo dizionario usato da entrambi i punti di render.
const IV_TONE_LBL={diplomatico:"🤝 Diplomatico",diretto:"🔥 Ambizioso",umile:"🙏 Umile"};
const IV_TONE_TINTA={diplomatico:"#60a5fa",diretto:"#e8b44a",umile:"#4ade80"};/* [PO-302 tappa 2b] i toni sul fondo notte (V2Intervista): blu, oro, verde della palette V2 */
/* [7.994.0 INTERVISTA «scarna» - scelte PO: contesto partita, conseguenze visibili, sala viva, domanda di rilancio]
   IL RILANCIO: il giornalista incalza sulla risposta appena data. Una sola domanda in piu', scelta dal TONO della
   prima risposta (incalza chi e' stato ambizioso, apre chi e' stato umile, stana chi e' stato diplomatico), in modo
   deterministico dal testo della prima domanda: stessa intervista, stesso rilancio. Effetti piu' piccoli della
   prima risposta (e' un seguito, non una seconda intervista). «No comment» esiste e costa: popolarita' -2, il
   giornalista se lo ricorda (fiducia -3), il mister apprezza la riservatezza (+1).
   LA PRIMA PAGINA: dopo la seconda risposta, il titolo di domani della testata del giornalista. Il titolo dipende
   dal tono della PRIMA risposta e dal risultato; gli effetti si mostrano solo ORA, a scelta fatta (direttiva PO
   6.5.4: l'esito non deve condizionare la risposta). */
IV_TONE_LBL.nocomment="🤐 No comment";
const IV_NOCOMMENT24={tone:"nocomment",txt:"Su questo preferisco non rispondere.",ef:{p:-2,t:1}};
const RILANCIO24={
  diretto:[
    {q:"Parli chiaro, e non da ora. C'è qualcuno a cui non piace?",n2888:1,a:[
      {tone:"diretto",txt:"Se qualcuno si offende per la verità, il problema non è la verità.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Forse sì, ma preferisco essere chiaro: è così che si lavora meglio.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Magari a qualcuno non piace, ma io lo faccio per la squadra, non per me.",ef:{m:1,p:0,t:2}}]},
    {q:"Se potessi cambiare una cosa di questa squadra con una bacchetta magica, quale sarebbe?",n2888:1,a:[
      {tone:"diretto",txt:"La cattiveria nei momenti decisivi. Il talento c'è, serve fame.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"La continuità: quando la troviamo, siamo difficili da battere per tutti.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Prima di cambiare gli altri, comincerei da me: c'è sempre da migliorare.",ef:{m:1,p:0,t:2}}]},
    {q:"Non hai paura di esporti. Il tuo allenatore apprezza questa franchezza?",a:[
      {tone:"diretto",txt:"Me l'ha chiesto lui: vuole giocatori che ci mettono la faccia.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Ne parliamo spesso. Il rapporto è sincero, in tutte e due le direzioni.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Spero di sì. Se esagero, sarà lui il primo a dirmelo.",ef:{m:1,p:0,t:2}}]},
    {fuori222:1,q:"Detto così sembra una sfida ai prossimi avversari. È un messaggio per loro?",a:[
      {tone:"diretto",txt:"È un messaggio per tutti: noi ci siamo.",ef:{m:2,p:3,t:-1}},
      {tone:"diplomatico",txt:"Nessun messaggio: rispetto per tutti, paura di nessuno.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"No, è un messaggio per me stesso. Devo alzare il livello.",ef:{m:1,p:1,t:1}}]},
    {q:"Se dovessi dare un voto alla tua partita di oggi, quale sarebbe?",a:[
      {tone:"diretto",txt:"Più alto di quello che mi darete voi, come sempre.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Il voto lo lascio a voi. Io guardo cosa migliorare.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Sufficiente, niente di più. Posso fare meglio.",ef:{m:1,p:0,t:2}}]},
    {q:"Parole forti. Se la prossima va male, te ne assumi la responsabilità?",a:[
      {tone:"diretto",txt:"Sì. Chi parla poi risponde in campo, e io ci sono.",ef:{m:2,p:3,t:-1}},
      {tone:"diplomatico",txt:"La responsabilità è del gruppo, e io ne faccio parte.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Ho detto quello che penso. Ma adesso conta il lavoro, non le parole.",ef:{m:1,p:1,t:1}}]},
    {q:"Qualcuno nello spogliatoio potrebbe leggerla come una frecciata. Lo era?",a:[
      {tone:"diretto",txt:"Era uno stimolo. Chi vuole vincere lo prende così.",ef:{m:1,p:2,t:-2}},
      {tone:"diplomatico",txt:"No, parlavo di me prima che degli altri.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Se qualcuno l'ha presa male, glielo chiarisco di persona.",ef:{m:1,p:1,t:2}}]},
    {q:"Sei sempre così schietto, anche nello spogliatoio?",n1984:1,a:[
      {tone:"diretto",txt:"Sì. Se una cosa va detta, la dico in faccia.",ef:{m:1,p:2,t:-1}},
      {tone:"diplomatico",txt:"Dipende dal momento: a volte serve, a volte no.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Ci provo, ma prima ascolto chi ha più esperienza.",ef:{m:1,p:0,t:2}}]},
    {q:"Cosa ti aspetti da te stesso nelle prossime settimane?",n1984:1,a:[
      {tone:"diretto",txt:"Di fare la differenza, non solo di esserci.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Continuità: è quella che fa crescere.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Di migliorare ogni giorno un dettaglio.",ef:{m:1,p:0,t:2}}]},
    {q:"Quanto conta per te il giudizio dei tifosi?",n1984:1,a:[
      {tone:"diretto",txt:"Conta, ma il giudizio vero lo dà il campo.",ef:{m:1,p:2,t:0}},
      {tone:"diplomatico",txt:"Molto: giochiamo anche per loro.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Tanto. Voglio meritarmi il loro affetto.",ef:{m:1,p:1,t:1}}]}],/* [giro 1984 · PO-2211, coordinatore 24/12 «ripetizioni»] domande di rilancio in piu', nello stesso tono e con effetti nella stessa banda: con 5 per tono il rilancio tornava ogni 11-17 settimane */
  umile:[
    {q:"Fai sempre un passo indietro. Quando ti prendi un po' di merito?",n2888:1,a:[
      {tone:"diretto",txt:"Quando lo merito davvero, e ve ne accorgerete: non ho paura di dirlo.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Il merito è sempre condiviso. Ma ogni tanto lo riconosco anch'io, in silenzio.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Quando smetto di lavorare: cioè mai. Il merito arriva dopo, non prima.",ef:{m:1,p:0,t:2}}]},
    {q:"Cosa vorresti dire al ragazzo che eri quando hai cominciato?",n2888:1,a:[
      {tone:"diretto",txt:"Di non mollare mai, anche quando sembra impossibile: serve solo più testa.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Che la strada è lunga e ogni tappa conta. Che ci sono passati in tanti prima di lui.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Grazie. E di continuare ad avere paura di sbagliare, perché ti fa lavorare di più.",ef:{m:1,p:0,t:2}}]},
    {q:"Parli sempre del gruppo. Ma tu, singolarmente, dove vuoi arrivare?",a:[
      {tone:"diretto",txt:"In alto. Molto in alto. Ma un passo alla volta.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Dove mi porta il lavoro di ogni giorno.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Voglio diventare un giocatore su cui i compagni possono contare sempre.",ef:{m:1,p:1,t:2}}]},
    {q:"I tifosi però ti considerano già un leader. Come vivi questa responsabilità?",a:[
      {tone:"diretto",txt:"Bene. Mi piace averla, e mi piace portarla.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Con serenità: la squadra ha tanti leader.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Con gratitudine. E con la voglia di non deluderli.",ef:{m:1,p:1,t:1}}]},
    {q:"C'è un compagno che ti sta aiutando più degli altri in questo periodo?",a:[
      {tone:"diretto",txt:"Più di uno, ma i nomi li tengo per lo spogliatoio.",ef:{m:1,p:1,t:1}},
      {tone:"diplomatico",txt:"Tutti, davvero. Il gruppo è la nostra forza.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"I più esperti: ascoltarli mi fa crescere ogni settimana.",ef:{m:1,p:0,t:2}}]},
    {q:"Sei sempre molto misurato. C'è qualcosa che ti fa arrabbiare davvero?",a:[
      {tone:"diretto",txt:"Perdere. Lo odio, e si vede in allenamento.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Le cose che non dipendono da me le lascio fuori dal campo.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Più che altro me la prendo con me stesso quando sbaglio.",ef:{m:1,p:1,t:1}}]},
    {q:"Tanta modestia: non temi che ti considerino poco ambizioso?",a:[
      {tone:"diretto",txt:"Le ambizioni le tengo per me, poi le faccio vedere.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Ambizione e rispetto possono stare insieme.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Preferisco che parlino i fatti, anche se ci mettono di più.",ef:{m:1,p:0,t:2}}]},
    {q:"Ti senti già parte del gruppo o ti manca ancora qualcosa?",n1984:1,a:[
      {tone:"diretto",txt:"Mi sento a casa. Adesso voglio pesare di più.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Il gruppo mi ha accolto bene, e lo ringrazio.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Mi manca sempre qualcosa: è questo che mi spinge.",ef:{m:1,p:0,t:2}}]},
    {q:"Chi ti ha insegnato a restare con i piedi per terra?",n1984:1,a:[
      {tone:"diretto",txt:"La fatica. Nessuno ti regala niente.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"La mia famiglia, e i primi allenatori.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Gli errori: ognuno mi ha insegnato qualcosa.",ef:{m:1,p:0,t:2}}]}],
  diplomatico:[
    {q:"Dici sempre cose giuste. Non ti viene mai voglia di dire quello che pensi davvero?",n2888:1,a:[
      {tone:"diretto",txt:"Quello che penso davvero lo dico, solo nel posto giusto: lo spogliatoio.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Mi viene, certo. Ma ogni parola pesa e preferisco scegliere con cura.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Non sono bravo con le polemiche: preferisco rispondere sul campo.",ef:{m:1,p:0,t:2}}]},
    {q:"Qual è il compagno con cui ti trovi meglio, e perché?",n2888:1,a:[
      {tone:"diretto",txt:"Quello che mi dà sempre l'appoggio giusto. Non faccio nomi: sono tutti importanti.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Con più d'uno: il bello di questo gruppo è che ci si capisce senza parlare.",ef:{m:1,p:1,t:2}},
      {tone:"umile",txt:"Con chi mi aiuta quando sbaglio. Non è questione di nomi, ma di fiducia.",ef:{m:1,p:0,t:2}}]},
    {q:"Sei molto prudente con le parole. Cosa ti ha insegnato questa prudenza?",a:[
      {tone:"diretto",txt:"Che i fatti fanno più rumore delle frasi fatte.",ef:{m:1,p:2,t:0}},
      {tone:"diplomatico",txt:"A pensare prima di parlare, come in campo prima di passare.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Ad ascoltare. Chi ascolta impara più in fretta.",ef:{m:1,p:0,t:2}}]},
    {q:"Una risposta più personale: cosa ti è piaciuto di te oggi?",a:[
      {tone:"diretto",txt:"La personalità. Ho chiesto la palla anche nei momenti difficili.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"La continuità: ho fatto le cose semplici per novanta minuti.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"L'impegno. Il resto va ancora migliorato.",ef:{m:1,p:0,t:2}}]},
    {q:"E la classifica? Ci pensi, o davvero guardi solo alla prossima partita?",a:[
      {tone:"diretto",txt:"Ci penso eccome: siamo qui per vincere qualcosa.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"La guardo, ma la classifica si fa una partita alla volta.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Poco. Se penso troppo avanti, sbaglio la prossima.",ef:{m:1,p:0,t:2}}]},
    {q:"Risposta da manuale. Ma tu, personalmente, cosa ne pensi?",a:[
      {tone:"diretto",txt:"Personalmente? Che possiamo fare molto di più.",ef:{m:1,p:2,t:-1}},
      {tone:"diplomatico",txt:"Penso esattamente quello che ho detto.",ef:{m:0,p:0,t:1}},
      {tone:"umile",txt:"Che io per primo devo dare di più.",ef:{m:1,p:1,t:1}}]},
    {q:"Allora te lo chiedo diversamente: cosa cambieresti da domani?",a:[
      {tone:"diretto",txt:"L'intensità. Nelle ultime partite ce n'è stata poca.",ef:{m:1,p:2,t:-1}},
      {tone:"diplomatico",txt:"Poco: la strada è giusta, serve continuità.",ef:{m:1,p:0,t:1}},
      {tone:"umile",txt:"Il mio contributo in fase di non possesso.",ef:{m:1,p:1,t:2}}]},
    {q:"Risposta equilibrata. Ma c'è qualcosa che ti preoccupa?",n1984:1,a:[
      {tone:"diretto",txt:"Solo non essere al massimo quando conta.",ef:{m:1,p:2,t:0}},
      {tone:"diplomatico",txt:"Niente che non si possa risolvere lavorando.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Preoccupare no, ma so che devo crescere.",ef:{m:1,p:0,t:2}}]},
    {q:"Ti capita mai di dire quello che pensi senza filtri?",n1984:1,a:[
      {tone:"diretto",txt:"Sì, ma in privato. Qui conta la squadra.",ef:{m:1,p:2,t:-1}},
      {tone:"diplomatico",txt:"Le parole pesano: preferisco sceglierle.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Raramente. Preferisco che parli il campo.",ef:{m:1,p:0,t:2}}]}]};
function hashIv24(s){let h=0;s=String(s||"");for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
/* [giro 222 · PO-479 — rosso __CPM_NO_G222] IL RILANCIO E' COERENTE COL RISULTATO. Misurato (interviste-211, casi del giro): dopo
   un'eliminazione europea il giornalista poteva rilanciare «E la classifica? Ci pensi?», perche' il rilancio sceglieva solo per tono.
   Ora, quando l'intervista porta l'esito del turno (esitoTurno211), il rilancio scarta le domande che non gli sono coerenti: fuori dal
   campionato niente punti e classifica (la stessa regola _LEGA211 delle domande del dopo-partita, su domanda e risposte) e, dopo
   un'eliminazione o una finale persa, niente domande che presuppongono un turno ancora da giocare (fuori222). Senza esito (intervista
   della settimana, prepartita) il rilancio e' quello di prima; se il filtro svuotasse la lista, resta la lista intera. */
function _no222iv(){return typeof window!=='undefined'&&!!window.__CPM_NO_G222;}
function _no239iv(){return typeof window!=='undefined'&&!!window.__CPM_NO_G239;}
function coerenteRil222(r,es){if(!es)return true;
  if(!es.lega&&_LEGA211.test(String(r.q||"")+" "+(r.a||[]).map(x=>x&&x.txt).join(" ")))return false;
  if(es.chiusa&&_CLCH8.test(String(r.q||"")))return false;/* [giro classifica-chiusa] */
  if(temaChiuso2850(r,es))return false;/* [giro 2850] */
  if(r.fuori222&&(es.turno==="eliminato"||es.turno==="finale_persa"))return false;
  return true;}
/* [giro 239 · PO-497] il rilancio dopo una sconfitta che qualifica: il giornalista incalza sul passaggio arrivato perdendo, non su un
   girone «ancora aperto» ne' sulla classifica. Uno per tono della prima risposta, come RILANCIO24. */
const RILANCIO239={
  diretto:[
    {q:"Hai parlato chiaro. Agli ottavi però una serata così non basterà: cosa deve cambiare?",a:[
      {tone:"diretto",txt:"L'atteggiamento. Agli ottavi si entra in campo per vincere, non per gestire.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Poco, ma quel poco va fatto bene: attenzione per novanta minuti.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Io per primo devo dare di più. Il passaggio non cancella gli errori.",ef:{m:1,p:0,t:2}}]},
    {q:"Passare perdendo: qualcuno dirà che siete stati fortunati. Cosa gli rispondi?",a:[
      {tone:"diretto",txt:"Che il passaggio ce lo siamo guadagnati nelle partite prima.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Il girone si giudica intero, non da una sera.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Che ha un po' ragione: stasera non abbiamo meritato. Rimedieremo.",ef:{m:1,p:0,t:2}}]}],
  umile:[
    {q:"Ti prendi le colpe, ma la squadra è passata. Che cosa vi dite nello spogliatoio?",a:[
      {tone:"diretto",txt:"Che siamo passati, ma che così il prossimo turno non si gioca.",ef:{m:2,p:2,t:0}},
      {tone:"diplomatico",txt:"Ci diciamo le cose in faccia, e poi pensiamo al sorteggio.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Poche parole. Testa bassa e si lavora per la prossima.",ef:{m:1,p:0,t:2}}]},
    {q:"Il passaggio del girone ti basta per stasera, o resta l'amaro in bocca?",a:[
      {tone:"diretto",txt:"Resta l'amaro: perdere non mi va mai giù.",ef:{m:1,p:2,t:0}},
      {tone:"diplomatico",txt:"Tutte e due le cose: contenti del passaggio, arrabbiati per la partita.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"L'amaro. Ma è un amaro che serve per crescere.",ef:{m:1,p:0,t:2}}]}],
  diplomatico:[
    {q:"Risposta equilibrata. Ma stasera, onestamente, avete rischiato di non passare il turno?",a:[
      {tone:"diretto",txt:"No: il passaggio l'avevamo costruito nelle partite prima.",ef:{m:1,p:2,t:-1}},
      {tone:"diplomatico",txt:"Il calcio è fatto anche di serate storte. L'importante è esserci.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Un po' sì. È un campanello d'allarme da ascoltare.",ef:{m:1,p:0,t:2}}]},
    {q:"Si passa, ma con una sconfitta. Che segnale arriva al prossimo avversario?",a:[
      {tone:"diretto",txt:"Che siamo ancora qui. E che la prossima sarà un'altra partita.",ef:{m:2,p:2,t:-1}},
      {tone:"diplomatico",txt:"Nessun segnale: agli ottavi si riparte da zero, per tutti.",ef:{m:1,p:1,t:1}},
      {tone:"umile",txt:"Forse che siamo battibili. Tocca a noi dimostrare il contrario.",ef:{m:1,p:0,t:2}}]}]};
/* [giro 1024 · PO-1213 — Antonio 15/12 «Domanda fuori luogo, ancora deve iniziare il campionato» · rosso __CPM_NO_G1024] LE DOMANDE SEGUONO LA
   SITUAZIONE REALE. Foto: intervista della settimana a campionato non iniziato, rilancio «Cosa cambieresti da domani?» con la risposta
   «Nelle ultime partite ce n'è stata poca». Causa: il rilancio scelto per tono non guardava se esistesse un passato (l'esito `es` c'e'
   solo dopo una partita) e la domanda della settimana nemmeno. Ora `campionatoNonIniziato1024(p)` (nessuna gara di campionato giocata
   e nessuna partita registrata in questa stagione) toglie, da rilancio e da domande della settimana, quelle che parlano di ultime
   partite, classifica, punti, partita di oggi o stagione «finora». Se il filtro svuotasse la lista resta la lista intera. */
function _noG1024(){return typeof window!=='undefined'&&!!window.__CPM_NO_G1024;}
function campionatoNonIniziato1024(p){try{if(_noG1024()||!p)return false;
  if((p.calendar||[]).some(m=>m&&(!m.type||m.type==="league")&&m.played))return false;
  const sn=p.season||1;if((p.matchHistory||[]).some(m=>m&&(m.season||1)===sn))return false;
  return true;}catch(e){return false;}}
const _PASSATO1024=/(?:ultim[eio] (?:\w+ )?(?:partit|gare|giornat)|ultima|classifica|punti|finora|periodo recente|partita di oggi|\boggi\b|stasera|di fila|in campionato|zona europea|zona calda|retroced)/i;
function senzaPassato1024(r){return !_PASSATO1024.test(String(r.q||"")+" "+(r.a||[]).map(x=>x&&x.txt).join(" "));}
/* [giro 1555 · rosso __CPM_NO_G1555] IL RILANCIO DELL'INTERVISTA DELLA SETTIMANA NON PARLA DELLA «PARTITA DI OGGI». Misurato (sonda
   misura-fine-1555): intervista settimanale sui social, il giornalista incalza «Una risposta piu' personale: cosa ti e' piaciuto di te
   oggi?» con le risposte «ho fatto le cose semplici per novanta minuti», in una settimana senza partita quel giorno. Nell'intervista
   della settimana (quarto argomento) si tolgono i rilanci che presuppongono una gara appena giocata; lista vuota = lista intera. */
const _OGGI1555=/\boggi\b|stasera|partita di oggi|novanta minuti|in campo oggi|questa partita/i;
function _no1555iv(){return typeof window!=='undefined'&&!!window.__CPM_NO_G1555;}
/* [giro 2888 · PO-3115, collaudo di due stagioni] IL RILANCIO NON SI RIPETE. Misurato: «Risposta da manuale. Ma tu, personalmente…» 3 volte e «E la classifica?
   Ci pensi…» 2 volte in due stagioni. Cause: (1) la protezione del giro 1982 (risposte ancora nel diario) valeva solo nel ramo generale: i rami
   dell'intervista della settimana (sett1555) e del girone «qualificato» sceglievano senza controllo; (2) il diario recente (poche righe) non copre due
   stagioni, e con sette voci per tono la stessa riesce di nuovo. Ora OGNI ramo passa da scegli2888: toglie le voci con risposta nel diario recente
   (1982) e quelle uscite nei rilanci recenti (player.rilMem2888, gli ultimi 12 testi, qualunque tono e stagione); se tutte sono uscite di recente esce la meno recente. Il chiamante registra il testo scelto (h2888). Voci nuove per tono (n2888) coerenti con ogni fatto. Rosso __CPM_NO_G2888. */
function _noG2888(){return typeof window!=='undefined'&&!!window.__CPM_NO_G2888;}
function scegli2888(L,seed,recenti1982,mem,ramoGenerale){
  let F=L;
  if((ramoGenerale||!_noG2888())&&Array.isArray(recenti1982)&&recenti1982.length&&!(typeof window!=='undefined'&&window.__CPM_NO_G1982)){const F2=F.filter(r=>!(r.a||[]).some(x=>x&&x.txt&&recenti1982.some(l=>typeof l==='string'&&l.indexOf(String(x.txt).slice(0,40))>=0)));if(F2.length)F=F2;}/* [giro 1982 · PO-2209] il rilancio non torna su una domanda che il giocatore ha gia' avuto e la cui risposta e' ancora nel diario recente. Rosso __CPM_NO_G1982. */
  if(!_noG2888()&&Array.isArray(mem)&&mem.length){const ix=r=>mem.lastIndexOf(hashStr(String(r.q))),mn=Math.min(...F.map(ix));F=F.filter(r=>ix(r)===mn);}/* mai usciti prima; se tutti sono usciti, il meno recente (pozzi piccoli come il rilancio del girone) */
  const r=F[hashIv24(seed)%F.length];return {q:r.q,a:[...r.a,IV_NOCOMMENT24],h2888:hashStr(String(r.q))};}
function rilancio24(tone,seed,es,sett1555,recenti1982,mem2888){const nuove=r=>!(_noG2888()&&r.n2888);
  if(sett1555&&!es&&!_no1555iv()){const L0=(RILANCIO24[tone]||RILANCIO24.diplomatico).filter(r=>nuove(r)&&!_OGGI1555.test(String(r.q||"")+" "+(r.a||[]).map(x=>x&&x.txt).join(" ")));if(L0.length)return scegli2888(L0,seed,recenti1982,mem2888);}
  if(es&&es.turno==="qualificato"&&!_no239iv()){return scegli2888(RILANCIO239[tone]||RILANCIO239.diplomatico,seed,recenti1982,mem2888);}
  let L=(RILANCIO24[tone]||RILANCIO24.diplomatico).filter(nuove);if(typeof window!=='undefined'&&window.__CPM_NO_G1984)L=L.filter(r=>!r.n1984);/* [giro 1984] rosso: i rilanci di prima */if(es&&es.nonIniziato&&!_noG1024()){const F0=L.filter(senzaPassato1024);if(F0.length)L=F0;}else if(es&&!_no222iv()){const F=L.filter(r=>coerenteRil222(r,es));if(F.length)L=F;}
  return scegli2888(L,seed,recenti1982,mem2888,true);}
const PRIMA24={
  win:{diretto:"{nome}: «Non ci fermiamo qui»",diplomatico:"{nome} divide i meriti: «Vittoria di tutti»",umile:"{nome} vola basso dopo il successo sul {opp}"},
  loss:{diretto:"{nome} non ci sta: «Serve di più da tutti»",diplomatico:"{nome}: «Si riparte insieme»",umile:"{nome} si prende le colpe del ko col {opp}"},
  draw:{diretto:"{nome}: «Un pari che non ci basta»",diplomatico:"{nome}: «Un punto da non buttare»",umile:"{nome}: «Dobbiamo crescere ancora»"},
  altro:{diretto:"{nome} alza la voce",diplomatico:"{nome} misura le parole",umile:"{nome}: «Testa bassa e lavorare»"},
  /* [7.999.135 PO-214] la prima pagina della presentazione al club nuovo */
  presentazione:{diretto:"{nome} si presenta: «Sono qui per vincere»",diplomatico:"{nome}: «Ripagherò la fiducia, un passo alla volta»",umile:"{nome} si presenta in punta di piedi"}};
/* [7.999.135 PO-214] il rilancio della presentazione: domande da primo giorno, non da dopo-partita */
const RIL_PRES214=[
  {q:"Il mister ti ha già detto dove ti vede in campo?",a:[
    {tone:"diretto",txt:"Dove serve, ma sono venuto per giocare titolare.",ef:{m:1,p:1,t:-1}},
    {tone:"diplomatico",txt:"Decide lui: io mi faccio trovare pronto.",ef:{m:1,p:0,t:1}},
    {tone:"umile",txt:"Ovunque: l'importante è dare una mano.",ef:{m:1,p:0,t:2}}]},
  {q:"Cosa dici ai tifosi che ti vedranno per la prima volta domenica?",a:[
    {tone:"diretto",txt:"Di venire allo stadio: ci divertiremo.",ef:{m:1,p:2,t:0}},
    {tone:"diplomatico",txt:"Di sostenerci anche nei momenti difficili.",ef:{m:1,p:1,t:1}},
    {tone:"umile",txt:"Che darò tutto, ogni minuto in campo.",ef:{m:1,p:1,t:1}}]}];
function rilPres214(tone,seed){const r=RIL_PRES214[hashIv24(seed)%RIL_PRES214.length];return {q:r.q,a:[...r.a,IV_NOCOMMENT24]};}
function primaPagina24(tone1,tone2,ctx,nome,opp){const G=PRIMA24[ctx]||PRIMA24.altro;const cog=String(nome||"").trim().split(/\s+/).pop()||"Il campione";
  const t=(G[tone1]||G.diplomatico).replace(/\{nome\}/g,cog).replace(/\{opp\}/g,opp||"l'avversario");
  const sotto=tone2==="nocomment"?"E sul resto, bocca cucita: «Preferisco non rispondere».":tone2==="diretto"?"Poi rilancia: nessun passo indietro.":tone2==="umile"?"E chiude con un messaggio allo spogliatoio.":"Parole pesate, nessuna polemica.";
  return {titolo:t,sotto};}

/* [7.999.77 collaudo PO «Assolutamente falso, non e' la prima vittoria casalinga» — 3-0 IN TRASFERTA]
   «Prima vittoria stagionale casalinga» (pack 3) non aveva condizione e usciva su qualunque vittoria;
   la gemella «Prima vittoria in casa stagionale» ce l'aveva ma leggeva matchHistory, che il luogo NON
   lo registra (nessuna delle sei scritture porta isHome) → «prima» sempre vera. Regola unica: partita
   in CASA e nessun'altra gara di questa stagione giocata in casa e vinta, letta dal CALENDARIO (che il
   luogo e il risultato li ha). Rosso: __CPM_NO_CASA77. */
const _primaCasa77=(p,i)=>{if(!(i&&i.isHome===true))return false;
  if(typeof window!=="undefined"&&window.__CPM_NO_CASA77)return true;
  try{const wk=p.week||1,sn=p.season||1;
    if((p.calendar||[]).some(m=>m&&m.played&&m.isHome&&m.result&&m.result.won&&(m.week||0)!==wk))return false;
    if((p.matchHistory||[]).some(m=>m&&m.isHome===true&&m.won&&(m.season||1)===sn&&(m.week||0)!==wk))return false;
    return true;}catch(e){return false;}};

/* [giro 1352 · PO-1579, coordinatore 22/12 su richiesta ripetuta del PO «le domande devono seguire la situazione reale»]
   domande che davano per vero un fatto dell'eroe senza guardarlo: «la transizione dal giovanile al professionismo» a un
   professionista di dieci stagioni, «il calcio italiano» a chi gioca in Inghilterra, «sei gia' titolare» a una riserva,
   «una delle promesse piu' seguite» con 20 di popolarita', «un grande club» a una piccola, «giovani come te» a 30 anni,
   «un palcoscenico piu' grande» a chi gioca gia' nel club piu' forte. La condizione legge il fatto (primiAnni352 = prime due
   stagioni da professionista, la nazione del club, calcSquadRole, popolarita', prestigio del club, eta').
   Rosso: window.__CPM_NO_G1352 = domande senza condizione, come prima. */
const _no1352=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1352;}catch(_e){return false;}};
function ok1352(p,k){if(_no1352())return true;try{
  if(k==="primi")return primiAnni352(p);
  if(k==="italia")return !!(p.club&&p.club.nat==="🇮🇹");
  if(k==="giovane")return (p.age||18)<=23;
  if(k==="titolare"){const r=(typeof calcSquadRole==="function")?calcSquadRole(p):(p.squadRole||"");return r==="titolare"||r==="leader";}
  if(k==="seguito")return (p.popularity||0)>=50;
  if(k==="grande")return ((p.club&&p.club.p)||0)>=80;
  if(k==="salto")return ((p.club&&p.club.p)||0)<85;
  return true;}catch(_e){return false;}}
const INTERVIEW_QS=[
// === POST VITTORIA ===
{ctx:["win"],q:"Grande prestazione oggi! Come descrivi la tua partita?",a:[
  {tone:"diplomatico",txt:"Ho fatto il mio lavoro. Ma il merito è di tutto il gruppo, siamo stati perfetti.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Ero in serata di grazia. Quando sono così, la squadra ne beneficia. Sono in forma.",ef:{m:9,p:8,t:-4}},
  {tone:"umile",txt:"Potevo fare qualcosa di meglio in alcune fasi, ma il risultato è quello che conta.",ef:{m:3,p:3,t:8}},
]},
{ctx:["win"],q:"Tre punti importanti. Come ti senti adesso?",a:[
  {tone:"diplomatico",txt:"Felice per i compagni. Questo successo è di tutti, staff compreso.",ef:{m:6,p:3,t:5}},
  {tone:"diretto",txt:"Fantastico. Sono in un momento eccezionale e voglio continuare così.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"Contento, ma già con la testa alla prossima partita. Non ci fermiamo.",ef:{m:4,p:4,t:9}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1),/* [7.161.0 super-test A1] mai «il suo gol» con 0 gol */q:"Il tuo gol è stato decisivo. Cosa hai pensato al momento del tiro?",a:[
  {tone:"diplomatico",txt:"Ho pensato solo alla squadra. Segnare è bello ma la vittoria è collettiva.",ef:{m:6,p:5,t:5}},
  {tone:"diretto",txt:"Sapevo di segnare. Ho scelto l'angolo e ho eseguito. Tecnica pura.",ef:{m:11,p:9,t:-5}},
  {tone:"umile",txt:"Istinto. Mi fido del lavoro settimanale in allenamento, poi arriva il gol.",ef:{m:4,p:4,t:8}},
]},
{ctx:["win"],q:"Avete dominato {opp}. È stata la vostra miglior prestazione stagionale?",a:[
  {tone:"diplomatico",txt:"Sì, ma preferisco non fasciarsi la testa. Ogni partita è una storia a sé.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Direi di sì. Siamo stati superiori in ogni zona del campo. Io in testa.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"Non so, non mi piace fare classifiche. Abbiamo fatto bene oggi, basta.",ef:{m:4,p:3,t:8}},
]},
{ctx:["win"],q:"La vittoria con {opp} vi avvicina agli obiettivi stagionali?",a:[
  {tone:"diplomatico",txt:"Ogni vittoria conta. Dobbiamo continuare con questo spirito settimana dopo settimana.",ef:{m:5,p:3,t:5}},
  {tone:"diretto",txt:"Assolutamente sì. Con me in forma, i traguardi sono alla portata.",ef:{m:9,p:7,t:-5}},
  {tone:"umile",txt:"Un passo alla volta. Siamo sulla strada giusta, ma c'è ancora molto lavoro.",ef:{m:4,p:3,t:7}},
]},
{ctx:["win"],q:"Cosa diresti ai tifosi dopo questa vittoria?",a:[
  {tone:"diplomatico",txt:"Grazie per il vostro supporto costante. Daremo tutto per voi fino alla fine.",ef:{m:5,p:9,t:4}},
  {tone:"diretto",txt:"Sono qui per vincere e li accontenteremo. Continuate a sostenerci.",ef:{m:8,p:9,t:-2}},
  {tone:"umile",txt:"I tifosi meritano queste gioie. Lavoriamo per loro ogni singolo giorno.",ef:{m:4,p:8,t:5}},
]},
{ctx:["win"],cond:(p,i)=>!!(i&&i.isHome===false),q:"Tre punti in trasferta sono oro. Come avete gestito la pressione?",a:[
  {tone:"diplomatico",txt:"Compatti e concentrati. Il mister ci aveva preparati benissimo per questo.",ef:{m:5,p:4,t:8}},
  {tone:"diretto",txt:"Io non sento la pressione. Anzi, mi carica. Oggi si è visto chiaramente.",ef:{m:10,p:7,t:-3}},
  {tone:"umile",txt:"Abbiamo sofferto ma abbiamo tenuto duro. Ogni vittoria in trasferta è speciale.",ef:{m:4,p:4,t:7}},
]},
{ctx:["win"],q:"Il mister sembra molto soddisfatto di te. Cosa ti ha detto nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"Ha lodato il collettivo. Siamo contenti di aver risposto alle sue aspettative.",ef:{m:5,p:3,t:10}},
  {tone:"diretto",txt:"Mi ha detto che ero il migliore. Ormai è una cosa che sento spesso ultimamente.",ef:{m:9,p:6,t:-6}},
  {tone:"umile",txt:"Ha detto che dobbiamo restare umili. Ha ragione, ovviamente. Seguiamo il mister.",ef:{m:4,p:3,t:10}},
]},
{ctx:["win"],q:"Stai attraversando un gran momento di forma. Come lo spieghi?",a:[/* [7.120.0 audit narrativa] era «terzo man of the match di fila» — striscia MOTM non tracciata → asserzione non garantita, genericizzata */
  {tone:"diplomatico",txt:"Mi sento bene fisicamente e mentalmente. E la squadra mi mette nelle condizioni.",ef:{m:7,p:6,t:5}},
  {tone:"diretto",txt:"Sono entrato in un tunnel di prestazioni. Sono il migliore della rosa, punto.",ef:{m:12,p:10,t:-7}},
  {tone:"umile",txt:"I numeri sono lusinghieri ma conta solo la squadra. È un lavoro di tutti.",ef:{m:5,p:5,t:9}},
]},
{ctx:["win"],q:"Come ti senti quando il pubblico canta il tuo nome?",a:[
  {tone:"diplomatico",txt:"È una sensazione meravigliosa. Ti dà energia pura. Lo dedico a tutto il gruppo.",ef:{m:7,p:9,t:3}},
  {tone:"diretto",txt:"Me lo aspettavo. Quando giochi così, la gente ti ama. È il frutto del lavoro.",ef:{m:10,p:8,t:-3}},
  {tone:"umile",txt:"Emozionante. Ma preferisco che cantino il nome della squadra, non il mio.",ef:{m:5,p:7,t:6}},
]},
{ctx:["win"],q:"Rimontare nel finale è diventata la vostra specialità. Segreto?",a:[
  {tone:"diplomatico",txt:"Carattere e lavoro. Il mister ci ha instillato questa mentalità vincente.",ef:{m:6,p:5,t:7}},
  {tone:"diretto",txt:"Non molliamo perché abbiamo la qualità per ribaltare ogni partita. Io in primis.",ef:{m:9,p:7,t:-4}},
  {tone:"umile",txt:"Non è un segreto, è passione vera. Ci crediamo fino all'ultimo respiro.",ef:{m:5,p:5,t:8}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=2),/* [7.161.0 A1] */q:"Doppietta oggi. È il tuo momento migliore in questa maglia?",a:[
  {tone:"diplomatico",txt:"Ogni gol è speciale ma conta il risultato. Sono felice per come stiamo girando.",ef:{m:7,p:6,t:5}},
  {tone:"diretto",txt:"Sì, sono al top della forma. Quando mi trovano in area è quasi sempre gol.",ef:{m:12,p:10,t:-5}},
  {tone:"umile",txt:"Felice, certo. Ma preferisco parlare della squadra. Senza di loro non segno.",ef:{m:5,p:5,t:9}},
]},
{ctx:["win"],q:"Il tecnico ti ha schierato in una posizione diversa. Come ti sei trovato?",a:[
  {tone:"diplomatico",txt:"Il mister sa cosa fa. Mi ha chiesto di aiutare lì e l'ho fatto con piacere.",ef:{m:4,p:3,t:10}},
  {tone:"diretto",txt:"Sono adattabile ma il mio ruolo naturale è diverso. Preferisco giocare nel mio.",ef:{m:6,p:3,t:-6}},
  {tone:"umile",txt:"Devo migliorare in quella posizione. È una sfida utile per crescere.",ef:{m:3,p:3,t:8}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.awayScore||0)===0),/* [7.161.0 A1] clean sheet VERO (awayScore = gol subiti, lato eroe) */q:"Avete tenuto la porta inviolata. Come giudichi la fase difensiva di squadra?",a:[
  {tone:"diplomatico",txt:"Siamo stati compatti. Difendere tutti insieme è la nostra forza.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Ottima prova difensiva. Io ho contribuito anche in fase di non possesso.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Grande lavoro di tutta la squadra. Il portiere è stato straordinario.",ef:{m:4,p:4,t:8}},
]},
{ctx:["win"],cond:(p,i)=>_primaCasa77(p,i),/* [7.161.0 A1] «prima» solo se è davvero la PRIMA casalinga vinta */q:"Prima vittoria in casa stagionale. Cosa significa per il gruppo?",a:[
  {tone:"diplomatico",txt:"Significa tanto. Il nostro pubblico merita queste emozioni. Andiamo avanti.",ef:{m:6,p:7,t:5}},
  {tone:"diretto",txt:"Era dovuta. Qui dobbiamo vincere sempre. Il nostro campo è un fortino.",ef:{m:9,p:7,t:-3}},
  {tone:"umile",txt:"Un sollievo per tutti. Ci tenevamo molto. I tifosi ci hanno spinto loro.",ef:{m:5,p:6,t:6}},
]},
{ctx:["win"],q:"La squadra ha subito molte critiche questa settimana. È questa la risposta?",a:[
  {tone:"diplomatico",txt:"Rispondiamo sempre in campo. Le critiche fanno parte del calcio, le accettiamo.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Esatto. Chi ha parlato male di noi si ricreda. Il campo non mente mai.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"Non leggo le critiche. Mi concentro sul lavoro. Oggi è andato bene.",ef:{m:5,p:4,t:7}},
]},
{ctx:["win"],cond:p=>{if(LEAGUE_PAIRS.some(([u,l])=>l===p.club?.lg))return false;/* [6.97.0] niente zona europea in 2ª divisione */try{const st=ordinaClassifica259(p.standings||[],(x,y)=>y.pts-x.pts||(y.gd||0)-(x.gd||0));const i=st.findIndex(t=>t.id===(p.club?.id)||t.n===(p.club?.n));return i>=0&&i<=8;}catch(e){return false;}}/* [7.161.0 M5] «vi porta in zona europea» solo se sei DAVVERO a ridosso (top 9 reale) */,q:"Vittoria che vi porta in zona europea. Ci credete davvero?",a:[
  {tone:"diplomatico",txt:"Ci lavoriamo ogni giorno. Sarebbe un risultato enorme per tutto il club.",ef:{m:7,p:5,t:6}},
  {tone:"diretto",txt:"Non ci poniamo limiti. Siamo forti e possiamo arrivare in Europa.",ef:{m:11,p:8,t:-4}},
  {tone:"umile",txt:"È prematuro parlarne. Pensiamo partita per partita. Prima la prossima.",ef:{m:4,p:4,t:8}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.assists||0)>=1),/* [7.161.0 A1] */q:"Il tuo assist è stato di altissima qualità. L'avevi preparato?",a:[
  {tone:"diplomatico",txt:"Lavoro molto sugli assist in allenamento. Sapevo che il compagno era lì.",ef:{m:5,p:5,t:6}},
  {tone:"diretto",txt:"Visione di gioco naturale. Vedo il campo diversamente dagli altri.",ef:{m:9,p:7,t:-4}},
  {tone:"umile",txt:"No, è stato istintivo. Il merito è del compagno che ha finalizzato benissimo.",ef:{m:3,p:4,t:8}},
]},
{ctx:["win"],cond:(p,v)=>{try{const mr=v&&v.matchResult;if(!mr)return false;const oc=CLUBS.find(c=>c.n===mr.opponent);return !!(oc&&typeof isDerby==="function"&&isDerby(p.club?.id,oc.id));}catch(e){return false;}},/* [7.161.0 A1] solo su derby REALE (pattern 7.8.5) */q:"Vittoria in derby! Cosa provi in questo momento?",a:[
  {tone:"diplomatico",txt:"Emozione unica. Il derby è sempre speciale per tutti, per i tifosi soprattutto.",ef:{m:8,p:10,t:5}},
  {tone:"diretto",txt:"È il risultato più bello. I derby li voglio vincere tutti, nessun rispetto per loro.",ef:{m:13,p:10,t:-5}},
  {tone:"umile",txt:"Orgoglioso. Ma già pensiamo alla prossima. Questo va dedicato ai tifosi.",ef:{m:7,p:9,t:6}},
]},
{ctx:["win"],q:"Il tuo percorso di crescita è evidente. Ti senti un giocatore diverso?",a:[
  {tone:"diplomatico",txt:"Lavoro ogni giorno per migliorare. Il club e il mister mi hanno fatto crescere.",ef:{m:6,p:5,t:7}},
  {tone:"diretto",txt:"Sì, sono più completo. Ho capito cosa serve per stare ad alto livello e ce la metto.",ef:{m:9,p:7,t:-3}},
  {tone:"umile",txt:"Spero di essere cresciuto. Ma c'è sempre molto da imparare da chi ha più esperienza.",ef:{m:4,p:4,t:9}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1),/* [7.161.0 A1] il rigore non è tracciato nel risultato → domanda riformulata senza asserire il fatto */q:"Nei momenti che pesano tu ci sei sempre. Come gestisci la pressione, anche dal dischetto?",a:[
  {tone:"diplomatico",txt:"Prendo il pallone, mi concentro e tiro. La squadra mi dà fiducia e io ricambio.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Non sento pressione sui rigori. Ho una tecnica solida e lo so. Segno quasi sempre.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"Ho lavorato molto sui rigori in allenamento. Oggi ho avuto fortuna anche.",ef:{m:4,p:4,t:7}},
]},
{ctx:["win"],q:"Il capitano ha elogiato il tuo atteggiamento. Come accogli queste parole?",a:[
  {tone:"diplomatico",txt:"Mi fa molto piacere. Cerco di dare sempre l'esempio, dentro e fuori dal campo.",ef:{m:6,p:5,t:8}},
  {tone:"diretto",txt:"È la conferma che il mio livello è riconosciuto anche dai leader dello spogliatoio.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Mi rende orgoglioso. Il capitano è un esempio per tutti. Spero di meritarlo.",ef:{m:5,p:4,t:10}},
]},
{ctx:["win"],q:"Come ti prepari mentalmente per le partite importanti?",a:[
  {tone:"diplomatico",txt:"Visualizzo le situazioni di gioco. Arrivo concentrato e pronto con la squadra.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Non ho bisogno di preparativi speciali. Sono sempre pronto. Mentalmente sono forte.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Parlo con il mister, rivedo gli schemi, mi riposo bene. Il lavoro è la chiave.",ef:{m:4,p:4,t:8}},
]},
{ctx:["win"],q:"Vittoria convincente contro {opp}. Il morale nello spogliatoio è alle stelle?",a:[
  {tone:"diplomatico",txt:"C'è grande entusiasmo. Ma rimaniamo coi piedi per terra. Siamo concentrati.",ef:{m:7,p:5,t:6}},
  {tone:"diretto",txt:"Altissimo. Quando vinciamo così bene tutti capiscono il nostro potenziale.",ef:{m:11,p:8,t:-3}},
  {tone:"umile",txt:"Felici ma senza esagerare. Il mister ci chiede di restare focalizzati sul lavoro.",ef:{m:5,p:4,t:9}},
]},
{ctx:["win"],q:"Bella vittoria. Qual è stato il momento chiave della partita?",a:[
  {tone:"diplomatico",txt:"Il gol del vantaggio. Ha cambiato le dinamiche e ci ha dato fiducia collettiva.",ef:{m:5,p:4,t:5}},
  {tone:"diretto",txt:"Quando sono entrato in partita ho cambiato l'inerzia. Era evidente a tutti.",ef:{m:9,p:7,t:-5}},
  {tone:"umile",txt:"La difesa solida nel primo tempo ci ha dato la base per vincere. Merito dei difensori.",ef:{m:4,p:4,t:7}},
]},
// === POST SCONFITTA ===
{ctx:["loss"],q:"Sconfitta pesante oggi. Cosa è andato storto secondo te?",a:[
  {tone:"diplomatico",txt:"Non abbiamo giocato come sappiamo. Dobbiamo lavorare e tornare più forti.",ef:{m:-2,p:1,t:5}},
  {tone:"diretto",txt:"Qualcuno non era all'altezza oggi. Io ho fatto la mia parte, gli altri no.",ef:{m:3,p:-4,t:-9}},
  {tone:"umile",txt:"Ho sbagliato anch'io. È una sconfitta da cui dobbiamo imparare tutti quanti.",ef:{m:-3,p:2,t:7}},
]},
{ctx:["loss"],q:"Come tieni alta la testa dopo una sconfitta del genere?",a:[
  {tone:"diplomatico",txt:"Guardo avanti. Nel calcio si vince e si perde. L'importante è la reazione.",ef:{m:0,p:2,t:5}},
  {tone:"diretto",txt:"Non mi abbatto. Sono abituato a cadere e rialzarmi. Sono mentalmente forte.",ef:{m:4,p:3,t:-3}},
  {tone:"umile",txt:"È difficile. Ma il mister sa come tirarci su. Siamo un gruppo unito.",ef:{m:-1,p:2,t:7}},
]},
{ctx:["loss"],q:"Il mister è visibilmente deluso. Cosa ti aspetti di sentire nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"Parole dirette e oneste. Ne abbiamo bisogno. Lo accetteremo e reagiremo.",ef:{m:-1,p:1,t:8}},
  {tone:"diretto",txt:"Che ci dica cosa non ha funzionato tatticamente. Non è tutta colpa nostra.",ef:{m:2,p:0,t:-7}},
  {tone:"umile",txt:"Meritava di meglio. Siamo dispiaciuti per lui e per i tifosi. Ci scusiamo.",ef:{m:-2,p:2,t:8}},
]},
{ctx:["loss"],q:"Avete sprecato troppe occasioni. Come te lo spieghi?",a:[
  {tone:"diplomatico",txt:"Mancanza di lucidità sotto porta. Ci lavoriamo in allenamento. Succede.",ef:{m:-1,p:1,t:4}},
  {tone:"diretto",txt:"Sì, ho sbagliato un gol facile. Mi dispiace. Ma era una giornata storta per tutti.",ef:{m:-2,p:0,t:3}},
  {tone:"umile",txt:"Dobbiamo essere più concreti. Il mister ci chiede efficacia. Non l'abbiamo avuta.",ef:{m:-2,p:1,t:6}},
]},
{ctx:["loss"],q:"Questa sconfitta complica i vostri piani stagionali?",a:[
  {tone:"diplomatico",txt:"È una battuta d'arresto. Ma la stagione è lunga e possiamo recuperare.",ef:{m:-1,p:1,t:4}},
  {tone:"diretto",txt:"No, non cambia i nostri obiettivi. Abbiamo le qualità per rimontare.",ef:{m:3,p:3,t:-3}},
  {tone:"umile",txt:"Forse sì. Dobbiamo essere onesti con noi stessi e correggere gli errori.",ef:{m:-2,p:1,t:6}},
]},
{ctx:["loss"],q:"Come rispondi a chi dice che la squadra ha un problema mentale?",a:[
  {tone:"diplomatico",txt:"Capisco la frustrazione. Ma siamo un gruppo serio e risponderemo sul campo.",ef:{m:-1,p:2,t:4}},
  {tone:"diretto",txt:"Nonsense. Abbiamo carattere. Chi dice così non conosce il nostro lavoro.",ef:{m:4,p:1,t:-5}},
  {tone:"umile",txt:"Forse c'è qualcosa da migliorare mentalmente. Lo riconosco e ci lavoreremo.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["loss"],q:"Il pubblico ha fischiato. Come ti senti in questo momento?",a:[
  {tone:"diplomatico",txt:"Li capisco. Anche noi siamo delusi. Dobbiamo dare loro ragioni per sostenere.",ef:{m:-3,p:1,t:4}},
  {tone:"diretto",txt:"Fischiate pure. Vi daremo soddisfazione. Questo ci deve fare arrabbiare.",ef:{m:2,p:-3,t:-4}},
  {tone:"umile",txt:"Male. Ma è giusto che si facciano sentire. Dobbiamo meritarli meglio.",ef:{m:-3,p:0,t:5}},
]},
{ctx:["loss"],q:"Come spieghi il calo nel secondo tempo?",a:[
  {tone:"diplomatico",txt:"Abbiamo abbassato l'intensità. Non doveva succedere. Peccato.",ef:{m:-1,p:1,t:4}},
  {tone:"diretto",txt:"Fisicamente eravamo stanchi. Ma anche tatticamente potevamo fare meglio.",ef:{m:1,p:1,t:-2}},
  {tone:"umile",txt:"È un difetto su cui stiamo lavorando. Il mister ce lo dice in settimana.",ef:{m:-1,p:1,t:7}},
]},
{ctx:["loss"],q:"Sconfitta contro {opp}. Ti aspettavi un avversario così in forma?",a:[
  {tone:"diplomatico",txt:"Hanno giocato bene, dobbiamo riconoscerlo. Ma potevamo fare di più.",ef:{m:-1,p:2,t:4}},
  {tone:"diretto",txt:"Hanno avuto fortuna. Se giochiamo cento volte vinciamo noi ottanta.",ef:{m:3,p:-2,t:-5}},
  {tone:"umile",txt:"Erano superiori oggi. Meritavano la vittoria. Noi dobbiamo crescere.",ef:{m:-2,p:2,t:6}},
]},
{ctx:["loss"],cond:(p)=>{try{const h=(p.matchHistory||[]).slice(-2);return h.length>=2&&h.every(m=>m&&m.won===false&&!m.drew);}catch(e){return false;}},/* [7.161.0 A1] questa è la 3ª: le 2 precedenti devono essere sconfitte VERE */q:"Tre sconfitte consecutive. Siete in crisi?",a:[
  {tone:"diplomatico",txt:"Non parlerei di crisi. Striscia negativa sì, ma ci sono le qualità per uscirne.",ef:{m:-2,p:1,t:4}},
  {tone:"diretto",txt:"No, siamo in difficoltà. Ma ho visto squadre peggiori di noi uscirne. Usciremo.",ef:{m:2,p:2,t:-3}},
  {tone:"umile",txt:"È un momento difficile. Dobbiamo restare uniti e lavorare ancora di più.",ef:{m:-3,p:1,t:7}},
]},
{ctx:["loss"],q:"Il tuo errore ha influenzato il risultato. Come la vivi?",a:[
  {tone:"diplomatico",txt:"Sono il primo a fare autocritica. Rimedierò in settimana e nella prossima gara.",ef:{m:-4,p:0,t:7}},
  {tone:"diretto",txt:"Sì, ho sbagliato. Ma la squadra avrebbe potuto coprire. Non era solo colpa mia.",ef:{m:0,p:-2,t:-6}},
  {tone:"umile",txt:"Me ne assumo la responsabilità. Ho deluso i compagni e i tifosi. Mi dispiace.",ef:{m:-5,p:0,t:8}},
]},
{ctx:["loss"],cond:(p,i)=>!!(i&&i.isHome===true),q:"Sconfitta in casa. Come si perde davanti al proprio pubblico?",a:[
  {tone:"diplomatico",txt:"Con la testa bassa e la promessa di fare meglio. Non è accettabile subire così.",ef:{m:-3,p:1,t:5}},
  {tone:"diretto",txt:"Non doveva succedere. Siamo delusi quanto i tifosi. Reagiremo con i fatti.",ef:{m:-1,p:2,t:-2}},
  {tone:"umile",txt:"Male. Dobbiamo chiedere scusa ai tifosi. Loro meritano di più da noi.",ef:{m:-3,p:2,t:6}},
]},
{ctx:["loss"],cond:(p,i)=>!!(i&&i.isHome===false),q:"Sconfitta in trasferta. Cosa è mancato lontano da casa?",a:[/* [7.1.3] variante trasferta speculare (venue-aware) */
  {tone:"diplomatico",txt:"Un campo difficile. Ci è mancata un po' di lucidità nei momenti chiave.",ef:{m:-2,p:1,t:5}},
  {tone:"diretto",txt:"In trasferta serve più cinismo. Oggi non l'abbiamo avuto, punto.",ef:{m:-1,p:2,t:-2}},
  {tone:"umile",txt:"Fuori casa paghiamo ogni errore. Dobbiamo crescere in personalità.",ef:{m:-2,p:1,t:6}},
]},
{ctx:["loss"],q:"Come rialzarsi mentalmente per la prossima partita?",a:[
  {tone:"diplomatico",txt:"Analisi degli errori, lavoro in settimana e ripartire con la giusta mentalità.",ef:{m:1,p:1,t:5}},
  {tone:"diretto",txt:"Non ci vuole molto per me. Sono un professionista. Mi ricarico subito.",ef:{m:3,p:2,t:-2}},
  {tone:"umile",txt:"È difficile ma necessario. Il gruppo deve restare unito. Senza alibi.",ef:{m:0,p:2,t:7}},
]},
{ctx:["loss"],cond:(p,v)=>{try{const mr=v&&v.matchResult;if(!mr)return false;const oc=CLUBS.find(c=>c.n===mr.opponent);return !!(oc&&typeof isDerby==="function"&&isDerby(p.club?.id,oc.id));}catch(e){return false;}},/* [7.161.0 A1] */q:"Sconfitta in derby. Quanto fa male?",a:[
  {tone:"diplomatico",txt:"Moltissimo. Il derby è speciale e perderlo fa soffrire. Ma è calcio.",ef:{m:-5,p:1,t:4}},
  {tone:"diretto",txt:"Una vergogna. Non accettabile. Dobbiamo vendicarla la prossima volta.",ef:{m:-3,p:-2,t:-5}},
  {tone:"umile",txt:"Fa malissimo. I tifosi non meritavano questo. Ce ne assumiamo la responsabilità.",ef:{m:-5,p:1,t:7}},
]},
{ctx:["loss"],q:"Come giudichi la prestazione dei singoli in questa sconfitta?",a:[
  {tone:"diplomatico",txt:"Non è corretto fare nomi. Vinciamo e perdiamo insieme, sempre.",ef:{m:-1,p:2,t:7}},
  {tone:"diretto",txt:"Qualcuno sotto la sufficienza, è evidente. Io ho dato il massimo comunque.",ef:{m:2,p:-2,t:-8}},
  {tone:"umile",txt:"Siamo stati tutti insufficienti, io compreso. Nessuno può dirsi soddisfatto.",ef:{m:-2,p:1,t:7}},
]},
{ctx:["loss"],q:"Il mister ha difeso la squadra in conferenza. Ti senti supportato?",a:[
  {tone:"diplomatico",txt:"Il mister è fantastico. Sa quando difendere e quando criticare. Lo rispettiamo.",ef:{m:3,p:2,t:9}},
  {tone:"diretto",txt:"Fa parte del suo lavoro. Ma la squadra deve dimostrar sul campo, non con le parole.",ef:{m:2,p:2,t:-2}},
  {tone:"umile",txt:"È un gesto enorme. Non meritavamo questa difesa. Dobbiamo ripagarla.",ef:{m:2,p:3,t:9}},
]},
{ctx:["loss"],q:"Ti senti al sicuro nel posto in formazione dopo questa prestazione?",a:[
  {tone:"diplomatico",txt:"Spetta al mister decidere. Mi allenerò al massimo e aspetto le sue scelte.",ef:{m:-1,p:0,t:7}},
  {tone:"diretto",txt:"Sì, mi sento titolare. Una partita non cambia il valore che ho dimostrato.",ef:{m:3,p:2,t:-5}},
  {tone:"umile",txt:"Non lo so. Dipende da me. Devo lavorare più duramente per riconquistare la fiducia.",ef:{m:-2,p:1,t:8}},
]},
{ctx:["loss"],q:"Ci sono tensioni nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"No, siamo un gruppo unito. Discussioni sane ci sono, ma è tutto normale.",ef:{m:1,p:1,t:5}},
  {tone:"diretto",txt:"Alcune cose non funzionano. Meglio risolverle internamente però.",ef:{m:2,p:-3,t:-6}},
  {tone:"umile",txt:"Quando si perde la frustrazione è normale. Ma restiamo uniti, siamo una squadra.",ef:{m:0,p:1,t:6}},
]},
{ctx:["loss"],q:"Il vostro reparto offensivo è stato poco incisivo. Cosa ne pensi?",a:[
  {tone:"diplomatico",txt:"Vero. Dobbiamo essere più efficaci. Ci lavoreremo in allenamento questa settimana.",ef:{m:-1,p:1,t:5}},
  {tone:"diretto",txt:"Non abbiamo avuto i palloni giusti. Il centrocampo ci ha serviti male oggi.",ef:{m:2,p:-2,t:-6}},
  {tone:"umile",txt:"Siamo stati imprecisi. Ho sbagliato anch'io. Dobbiamo fare meglio tutti.",ef:{m:-2,p:1,t:6}},
]},
{ctx:["loss"],q:"Come ti senti rispetto all'inizio della stagione?",a:[
  {tone:"diplomatico",txt:"Deluso rispetto alle aspettative, ma è normale avere momenti difficili. Reagiremo.",ef:{m:-1,p:1,t:4}},
  {tone:"diretto",txt:"Sto bene. Sono in forma. Il problema è altrove. Non è colpa mia se non vinciamo.",ef:{m:3,p:-3,t:-7}},
  {tone:"umile",txt:"Devo migliorare alcune cose. Sto lavorando per essere più utile alla squadra.",ef:{m:-1,p:1,t:7}},
]},
// === PAREGGIO ===
{ctx:["draw"],q:"Un punto guadagnato o due persi? Come vedi questo pareggio?",a:[
  {tone:"diplomatico",txt:"Dipende dall'ottica. Abbiamo lottato e un punto contro {opp} ha un suo valore.",ef:{m:2,p:2,t:4}},
  {tone:"diretto",txt:"Due punti persi, punto. Dovevamo vincere. Avevamo le occasioni per farlo.",ef:{m:3,p:2,t:-3}},
  {tone:"umile",txt:"Senza esagerare in un senso o nell'altro. Potevamo fare meglio nel finale.",ef:{m:1,p:2,t:5}},
]},
{ctx:["draw"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1),/* [7.161.0 A1] «il gol del pari» = un TUO gol in un pareggio */q:"Il gol del pari nel finale ha cambiato l'umore. Come stai?",a:[
  {tone:"diplomatico",txt:"Sollievo misto a rammarico. Avremmo meritato di più ma il punto vale.",ef:{m:1,p:2,t:3}},
  {tone:"diretto",txt:"Male. Abbiamo perso due punti nell'ultimo minuto. Non è accettabile.",ef:{m:-1,p:1,t:-2}},
  {tone:"umile",txt:"Ci sta nel calcio. Dobbiamo migliorare la gestione del vantaggio.",ef:{m:0,p:1,t:5}},
]},
{ctx:["draw"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.homeScore||0)===0&&(v.matchResult.awayScore||0)===0),/* [7.161.0 A1] solo su 0-0 REALE (non ogni pareggio) */q:"0-0 oggi. Come spieghi la mancanza di gol?",a:[
  {tone:"diplomatico",txt:"Loro hanno difeso benissimo. Noi abbiamo creato ma mancava precisione.",ef:{m:0,p:1,t:4}},
  {tone:"diretto",txt:"Siamo stati bloccati. Il loro schema difensivo era difficile da superare.",ef:{m:1,p:1,t:-1}},
  {tone:"umile",txt:"Dovevo essere più pericoloso. Occasioni le ho avute. Ho sbagliato la mira.",ef:{m:-1,p:1,t:6}},
]},
{ctx:["draw"],cond:(p,i)=>!!(i&&i.isHome===true),q:"Pareggio in casa contro {opp}. Risposta alla stampa che vi criticava?",a:[
  {tone:"diplomatico",txt:"Non rispondiamo alla stampa. Lavoriamo e i risultati arriveranno.",ef:{m:2,p:2,t:5}},
  {tone:"diretto",txt:"Non basta. Volevamo vincere. Le critiche si rispondono solo con tre punti.",ef:{m:3,p:2,t:-2}},
  {tone:"umile",txt:"Il punto è giusto forse. Dobbiamo essere più incisivi nelle prossime gare.",ef:{m:1,p:2,t:6}},
]},
{ctx:["draw"],cond:(p,i)=>!!(i&&i.isHome===false),q:"Un punto in trasferta contro {opp}. Lo tieni stretto?",a:[/* [7.1.3] variante trasferta speculare (venue-aware) */
  {tone:"diplomatico",txt:"Fuori casa un punto ha sempre il suo valore. Muoviamo la classifica.",ef:{m:2,p:2,t:5}},
  {tone:"diretto",txt:"Volevamo di più anche qui. Ma in trasferta non si torna mai a mani vuote per caso.",ef:{m:3,p:2,t:-2}},
  {tone:"umile",txt:"Un punto onesto su un campo tosto. Ci teniamo il pari e ripartiamo.",ef:{m:1,p:2,t:6}},
]},
{ctx:["draw"],cond:(p,v)=>!(v&&v.matchResult&&v.matchResult.context&&v.matchResult.context!=="career"),/* [7.164.0 deferito M5] domanda a tema CLASSIFICA: mai dopo una gara di coppa/Europa/nazionale */q:"Pareggio che permette di mantenere la posizione in classifica. Sei soddisfatto?",a:[
  {tone:"diplomatico",txt:"Relativamente sì. Punti preziosi. Ma dobbiamo mirare a vincere ogni gara.",ef:{m:2,p:2,t:4}},
  {tone:"diretto",txt:"No, non sono soddisfatto. Siamo forti per stare lassù con più distacco.",ef:{m:4,p:3,t:-3}},
  {tone:"umile",txt:"Un punto è un punto. Il campionato è lungo. Continuiamo a lavorare.",ef:{m:2,p:2,t:5}},
]},
{ctx:["draw"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1),/* [7.161.0 A1] */q:"Hai segnato ma la squadra non ha vinto. Questo come ti condiziona?",a:[
  {tone:"diplomatico",txt:"Il gol personale conta poco se non vinciamo. Sono deluso per il risultato.",ef:{m:0,p:3,t:4}},
  {tone:"diretto",txt:"Ho fatto la mia parte. Almeno il mio contributo c'è stato. Gli altri dovevano chiuderla.",ef:{m:4,p:2,t:-7}},
  {tone:"umile",txt:"Amarezza. Il gol è niente senza la vittoria. Dobbiamo essere più coesi.",ef:{m:-1,p:2,t:6}},
]},
// === SETTIMANALE / GENERALE ===
{ctx:["weekly"],y:1,q:"Come stanno andando gli allenamenti questa settimana?",a:[
  {tone:"diplomatico",txt:"Molto bene. Il gruppo è motivato e il lavoro si vede sul campo.",ef:{m:3,p:2,t:5}},
  {tone:"diretto",txt:"Io mi sto allenando al massimo. Voglio essere pronto per la prossima gara.",ef:{m:5,p:3,t:-2}},
  {tone:"umile",txt:"Sempre con impegno. Non ho mai la sensazione di fare abbastanza.",ef:{m:2,p:2,t:7}},
]},
{ctx:["weekly"],y:1,q:"Come descrivi il tuo rapporto con i tifosi di {club}?",a:[
  {tone:"diplomatico",txt:"Straordinario. Il loro supporto è fondamentale. Li rispetto enormemente.",ef:{m:3,p:7,t:2}},
  {tone:"diretto",txt:"Ottimo quando gioco bene. E intendo continuare a giocare bene per loro.",ef:{m:5,p:6,t:-1}},
  {tone:"umile",txt:"Mi fanno sentire amato. Spero di non deluderli mai. Darò sempre il massimo.",ef:{m:3,p:8,t:3}},
]},
{ctx:["weekly"],y:1,q:"Qual è il tuo obiettivo personale per questa stagione?",a:[
  {tone:"diplomatico",txt:"Aiutare la squadra a raggiungere i suoi obiettivi. Il collettivo prima di tutto.",ef:{m:4,p:4,t:7}},
  {tone:"diretto",txt:"Raggiungere i miei massimi statistici. Gol, assist, prestazioni. Voglio eccellere.",ef:{m:7,p:6,t:-4}},
  {tone:"umile",txt:"Migliorare rispetto alla scorsa stagione. Ogni anno devo fare un passo avanti.",ef:{m:3,p:4,t:7}},
]},
{ctx:["weekly"],cond:_brandOk453/* [7.454.0] non ci sono voci di mercato su un ragazzo della Primavera */,q:"Ci sono voci di mercato sul tuo conto. Come rispondi?",a:[
  {tone:"diplomatico",txt:"Sono concentrato su {club}. Non mi interessano le voci. Il mercato è lontano.",ef:{m:2,p:3,t:6}},
  {tone:"diretto",txt:"L'interesse mi fa piacere. Significa che sto facendo bene. Ma ora penso a qui.",ef:{m:6,p:7,t:-5}},
  {tone:"umile",txt:"Non ne so nulla. Faccio il mio lavoro e lascio che siano gli altri a decidere.",ef:{m:2,p:3,t:5}},
]},
{ctx:["weekly"],cond:_statusOk453/* [7.454.0] la domanda da' per scontato uno status */,q:"Come gestisci la pressione di essere un giocatore importante?",a:[
  {tone:"diplomatico",txt:"Con preparazione e routine. Cerco di non pensare alla pressione ma al gioco.",ef:{m:4,p:3,t:5}},
  {tone:"diretto",txt:"La pressione mi piace. Mi dà energia. Sono fatto per i momenti importanti.",ef:{m:7,p:5,t:-3}},
  {tone:"umile",txt:"Non sempre è facile. Ma ho buone persone intorno a me che mi aiutano.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],y:1,q:"Chi è stato il tuo idolo calcistico da bambino?",a:[
  {tone:"diplomatico",txt:"Molti campioni mi hanno ispirato. Ma ogni giocatore deve trovare la propria strada.",ef:{m:4,p:5,t:3}},
  {tone:"diretto",txt:"Non avevo idoli. Volevo essere meglio di tutti. Me stesso è il mio unico modello.",ef:{m:6,p:4,t:-4}},
  {tone:"umile",txt:"Ho amato i grandi campioni del passato. Mi ricordano quanto strada c'è ancora da fare.",ef:{m:3,p:5,t:4}},
]},
{ctx:["weekly"],cond:p=>(p.proStatus||"u18")==="pro"&&(p.nationalCaps||0)===0&&(p.ovr||60)>=72&&(p.age||20)<=30,/* [7.199.0 collaudo PO «ci ho già giocato e vinto in Nazionale, a 34 anni: domanda fuori luogo»] la 6.97.0 chiedeva un profilo CREDIBILE ma ammetteva esplicitamente chi ha già le presenze (caps>0): la domanda aspirazionale «è un suo obiettivo?» finiva così a un veterano che la Nazionale l'ha già vinta. È l'opposto: si fa solo a chi NON è ancora mai stato convocato, ha il profilo per esserlo ed è in età da esordio */q:"Pensi mai alla Nazionale? È un tuo obiettivo?",a:[
  {tone:"diplomatico",txt:"Ogni calciatore sogna la Nazionale. Ma ci si arriva solo con le prestazioni in club.",ef:{m:4,p:5,t:4}},
  {tone:"diretto",txt:"Sì, voglio la Nazionale. Ne ho le qualità. Serve solo continuità e visibilità.",ef:{m:7,p:6,t:-3}},
  {tone:"umile",txt:"Sarebbe un onore enorme. Non ci penso troppo: lavoro e vedo cosa arriva.",ef:{m:3,p:5,t:5}},
]},
{ctx:["weekly"],y:1,q:"Come mantieni il fisico durante la stagione?",a:[
  {tone:"diplomatico",txt:"Alimentazione, recupero e lavoro con lo staff medico. È un impegno quotidiano.",ef:{m:3,p:3,t:5}},
  {tone:"diretto",txt:"Sono disciplinato. Il corpo è il mio strumento. Lo curo meglio di qualsiasi cosa.",ef:{m:5,p:4,t:-2}},
  {tone:"umile",txt:"Cerco di ascoltare il corpo e seguire i consigli dello staff. Non sempre facile.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],q:"Qual è la partita più bella che hai giocato in carriera finora?",a:[
  {tone:"diplomatico",txt:"Ogni partita ha la sua storia. Ma quelle con i compagni migliori sono le più belle.",ef:{m:5,p:5,t:4}},
  {tone:"diretto",txt:"Le ho avute diverse. Ma la mia carriera è ancora in costruzione. Il meglio viene.",ef:{m:6,p:5,t:-2}},
  {tone:"umile",txt:"Non so. Forse quella in cui ho capito di poter giocare ad alto livello. È stata speciale.",ef:{m:4,p:5,t:5}},
]},
{ctx:["weekly"],y:1,cond:p=>gradimentoOk409(p)/* [giro 409 PO-675] non a chi e' appena arrivato */,q:"Come ti trovi a {club}? Ti trovi bene ambientalmente?",a:[
  {tone:"diplomatico",txt:"Benissimo. Il club è organizzato, i compagni fantastici. Mi sento a casa.",ef:{m:6,p:6,t:7}},
  {tone:"diretto",txt:"Bene. Mi hanno dato fiducia e io li sto ripagando con le prestazioni.",ef:{m:7,p:5,t:-1}},
  {tone:"umile",txt:"Molto bene. Ogni giorno imparo qualcosa di nuovo. Sono grato di essere qui.",ef:{m:5,p:6,t:7}},
]},
{ctx:["weekly"],y:1,q:"Cosa fai per staccare mentalmente dal calcio?",a:[
  {tone:"diplomatico",txt:"Famiglia, musica, qualche hobby. È importante ricaricarsi per dare il massimo.",ef:{m:5,p:4,t:3}},
  {tone:"diretto",txt:"Il calcio è la mia vita. Non sento il bisogno di staccare. È la mia passione.",ef:{m:6,p:4,t:-2}},
  {tone:"umile",txt:"Leggo, mi rilasso con la famiglia. Il cervello deve riposare come il corpo.",ef:{m:4,p:4,t:4}},
]},
{ctx:["weekly"],q:"Quale campionato consideri il più difficile in Europa?",a:[
  {tone:"diplomatico",txt:"Ogni campionato ha la sua specificità. Quello in cui gioco è sempre il più difficile.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"La Premier Division fisicamente, la Lega A tatticamente. Ma io posso giocare ovunque.",ef:{m:5,p:4,t:-2}},
  {tone:"umile",txt:"Tutti sono difficili ad alto livello. Non mi permetto di fare classifiche.",ef:{m:2,p:3,t:5}},
]},
{ctx:["weekly"],y:1,q:"Come descrivi il tuo stile di gioco ai tifosi che non ti conoscono?",a:[
  {tone:"diplomatico",txt:"Sono un giocatore di squadra che cerca di fare la differenza nei momenti che contano.",ef:{m:4,p:5,t:5}},
  {tone:"diretto",txt:"Tecnica, velocità, gol. Chi mi guarda una volta capisce cosa sono.",ef:{m:7,p:6,t:-3}},
  {tone:"umile",txt:"Un lavoratore. Non il più fantasioso, ma cerco di essere utile in ogni situazione.",ef:{m:3,p:4,t:7}},
]},
{ctx:["weekly"],q:"Cosa pensi delle critiche ricevute dalla stampa questa settimana?",a:[
  {tone:"diplomatico",txt:"Fanno parte del gioco. Prendo quelle costruttive e ignoro il resto. Avanti.",ef:{m:3,p:2,t:4}},
  {tone:"diretto",txt:"La stampa spesso non capisce il calcio. Guardo i risultati, non i giornali.",ef:{m:5,p:-2,t:-3}},
  {tone:"umile",txt:"Alcune critiche erano giuste. Me le porto in campo per migliorare.",ef:{m:1,p:2,t:6}},
]},
{ctx:["weekly"],y:1,q:"Come sta il gruppo dopo il periodo recente?",a:[
  {tone:"diplomatico",txt:"Bene. Siamo uniti e lavoriamo con determinazione. Il morale c'è.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Qualcuno è giù ma io sono carico. Provo a trascinare anche gli altri.",ef:{m:6,p:4,t:-2}},
  {tone:"umile",txt:"Ci sono alti e bassi normali. L'importante è non mollare mai come gruppo.",ef:{m:4,p:3,t:6}},
]},
{ctx:["weekly"],y:1,q:"Hai un rituale pre-partita? Ce lo racconti.",a:[
  {tone:"diplomatico",txt:"Preferisco tenerlo privato. Ogni rituale è personale. Mi aiuta a concentrarmi.",ef:{m:3,p:4,t:3}},
  {tone:"diretto",txt:"Mi carico con la musica e visualizzo i momenti chiave. Arrivo sempre pronto.",ef:{m:5,p:5,t:-1}},
  {tone:"umile",txt:"Prego e penso alla famiglia. Mi dà la pace giusta per entrare in campo.",ef:{m:4,p:5,t:4}},
]},
{ctx:["weekly"],q:"Qual è il giocatore avversario che ti ha impressionato di più quest'anno?",a:[
  {tone:"diplomatico",txt:"Ci sono tanti campioni in questa lega. Ogni settimana affronti qualità altissima.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Nessuno mi ha impressionato al punto da sentirmi inferiore. Sono competitivo.",ef:{m:6,p:3,t:-4}},
  {tone:"umile",txt:"Diversi. Mi piace imparare dagli avversari forti. Ogni sfida è una lezione.",ef:{m:3,p:4,t:5}},
]},
{ctx:["weekly"],q:"Come vedi la tua evoluzione tattica nell'ultimo anno?",a:[
  {tone:"diplomatico",txt:"Migliorata. Il mister e lo staff mi hanno aiutato a capire meglio il gioco.",ef:{m:4,p:3,t:7}},
  {tone:"diretto",txt:"Molto. Sono più completo e versatile. Posso giocare in più ruoli con efficacia.",ef:{m:7,p:5,t:-2}},
  {tone:"umile",txt:"Ci lavoro ogni giorno. C'è ancora molto da imparare ma sento i progressi.",ef:{m:3,p:3,t:8}},
]},
{ctx:["weekly"],q:"Sogni di vincere un trofeo importante con {club}?",a:[
  {tone:"diplomatico",txt:"Certo. Ogni giocatore vuole vincere. Lavoriamo per questo obiettivo insieme.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Non sogno, programmo. Darò tutto per portare un trofeo qui. Lo voglio.",ef:{m:8,p:6,t:-2}},
  {tone:"umile",txt:"Sarebbe bellissimo. Ma ci vuole il contributo di tutti, non solo il mio.",ef:{m:5,p:5,t:7}},
]},
{ctx:["weekly"],q:"Come gestisci le aspettative dei tifosi quando sono molto alte?",a:[
  {tone:"diplomatico",txt:"Con rispetto. Le loro aspettative mi motivano e cerco di non deluderle.",ef:{m:4,p:6,t:4}},
  {tone:"diretto",txt:"Le aspettative alte sono il mio pane. Sono un giocatore che ama le grandi sfide.",ef:{m:7,p:6,t:-3}},
  {tone:"umile",txt:"Cerco di non pensarci troppo. Me ne faccio una responsabilità sana, non un peso.",ef:{m:3,p:5,t:5}},
]},
{ctx:["weekly"],y:1,q:"Cosa significa per te indossare questa maglia?",a:[
  {tone:"diplomatico",txt:"È un onore e una responsabilità. Rappresento il club e i suoi tifosi ogni giorno.",ef:{m:5,p:7,t:6}},
  {tone:"diretto",txt:"Molto. E voglio che questa maglia significhi qualcosa di ancora più grande grazie a me.",ef:{m:7,p:7,t:-2}},
  {tone:"umile",txt:"È un privilegio. Non lo do mai per scontato. Ogni partita potrebbe essere l'ultima.",ef:{m:5,p:7,t:6}},
]},
{ctx:["weekly"],cond:_statusOk453/* [7.454.0] un punto di riferimento lo si diventa */,q:"Parliamo di leadership. Ti senti un punto di riferimento nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"Cerco di esserlo. Con l'esempio prima di tutto. Le parole vengono dopo.",ef:{m:5,p:5,t:7}},
  {tone:"diretto",txt:"Sì. I compagni mi cercano nei momenti difficili. Questo mi inorgoglisce.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Non so. Cerco di fare il mio lavoro bene e sperare che sia d'ispirazione.",ef:{m:4,p:4,t:8}},
]},
{ctx:["weekly"],cond:p=>ok1352(p,"primi"),q:"Il calcio giovanile ti ha preparato bene per il professionismo?",a:[
  {tone:"diplomatico",txt:"Sì, tantissimo. I sacrifici fatti da giovane sono la base di tutto quello che sono.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"In parte. Il salto è enorme. Ma avevo le qualità per farcela e ce l'ho fatta.",ef:{m:6,p:4,t:-2}},
  {tone:"umile",txt:"Mi ha dato le basi. Poi ogni giorno imparo qualcosa di nuovo dai professionisti.",ef:{m:3,p:4,t:7}},
]},
{ctx:["weekly"],y:1,q:"Come definiresti la tua stagione finora in una parola?",a:[
  {tone:"diplomatico",txt:"'Crescita'. Ogni settimana mi sento più parte di questo gruppo fantastico.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"'Dominante'. Quando sono in campo faccio la differenza. I numeri lo provano.",ef:{m:9,p:7,t:-5}},
  {tone:"umile",txt:"'Lavoro'. Non mi accontento mai. C'è sempre un aspetto da migliorare.",ef:{m:3,p:3,t:9}},
]},
{ctx:["weekly"],y:1,q:"Qual è la più grande qualità del vostro allenatore?",a:[
  {tone:"diplomatico",txt:"Sa motivare il gruppo e ha una chiarezza tattica invidiabile. Lo rispettiamo molto.",ef:{m:4,p:3,t:10}},
  {tone:"diretto",txt:"Capisce i giocatori forti e li valorizza. Con me ha fatto un ottimo lavoro.",ef:{m:6,p:4,t:2}},
  {tone:"umile",txt:"La sua pazienza con noi. Sa aspettare i risultati del suo lavoro. È un maestro.",ef:{m:3,p:3,t:10}},
]},
{ctx:["weekly"],y:1,q:"C'è un compagno che ti ha sorpreso positivamente quest'anno?",a:[
  {tone:"diplomatico",txt:"Diversi. Il livello della rosa è più alto di quello che si dice dall'esterno.",ef:{m:4,p:3,t:5}},
  {tone:"diretto",txt:"Qualcuno si è avvicinato al mio livello. È una bella competizione interna.",ef:{m:6,p:3,t:-4}},
  {tone:"umile",txt:"Sì. Ho imparato molto da alcuni compagni. Il calcio è scambio continuo.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],q:"Come descrivi il campionato in cui giochi quest'anno?",a:[
  {tone:"diplomatico",txt:"Molto competitivo. Non ci sono partite facili. Ogni gara richiede il massimo.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Di alto livello. E io sono tra i più forti. I risultati lo confermano.",ef:{m:7,p:5,t:-4}},
  {tone:"umile",txt:"Tosto. Mi ha costretto a crescere più velocemente. È stata una grande scuola.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],q:"Hai un messaggio per i giovani che vogliono diventare calciatori professionisti?",a:[
  {tone:"diplomatico",txt:"Lavorate, siate pazienti e non mollate mai. Il talento da solo non basta.",ef:{m:5,p:7,t:4}},
  {tone:"diretto",txt:"Siate ambiziosi. Sognate in grande e lavorate come nessun altro. Io l'ho fatto.",ef:{m:7,p:8,t:-2}},
  {tone:"umile",txt:"Io ho ancora tanto da imparare: ascoltate chi vi allena e restate umili.",ef:{m:4,p:7,t:5}},
]},
{ctx:["weekly"],q:"Come ti prepari psicologicamente per i momenti ad alta pressione in partita?",a:[
  {tone:"diplomatico",txt:"Con la routine e la fiducia nel lavoro fatto. Quando arrivo lì sono pronto.",ef:{m:4,p:3,t:5}},
  {tone:"diretto",txt:"Non mi preparo: sono già pronto. La pressione mi esalta, non mi blocca.",ef:{m:8,p:5,t:-3}},
  {tone:"umile",txt:"Cerco la calma. Respiro, penso al gesto tecnico. Niente di più.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],q:"Parliamo di social media. Come gestisci la tua presenza online?",a:[
  {tone:"diplomatico",txt:"Con cura. Voglio dare un'immagine professionale. Il campo rimane la mia priorità.",ef:{m:3,p:5,t:3}},
  {tone:"diretto",txt:"Sono diretto anche lì. Mi esprimo liberamente. I miei follower lo apprezzano.",ef:{m:5,p:7,t:-4}},
  {tone:"umile",txt:"Con parsimonia. Preferisco che parlino le mie prestazioni, non i miei post.",ef:{m:2,p:4,t:5}},
]},
// === CONTRATTO ===
{ctx:["contract"],q:"Il tuo contratto scade tra poco. Hai già parlato con il club?",a:[
  {tone:"diplomatico",txt:"Ci sono dialoghi in corso. Sono fiducioso che si troverà un accordo positivo.",ef:{m:3,p:3,t:5,v:0.10}},
  {tone:"diretto",txt:"Voglio restare ma a condizioni adeguate al mio valore. Sono realista.",ef:{m:5,p:4,t:-4,v:0.15}},
  {tone:"umile",txt:"Sono felice qui. Se il club vorrà ancora me, sarò orgoglioso di rinnovare.",ef:{m:3,p:4,t:7,v:0.05}},
]},
{ctx:["contract"],q:"Ci sono offerte da altri club. Come stai gestendo la situazione?",a:[
  {tone:"diplomatico",txt:"La mia priorità è {club}. Le trattative le lascio gestire al mio agente.",ef:{m:2,p:3,t:6,v:0.10}},
  {tone:"diretto",txt:"Le offerte ci sono e sono significative. Valuterò tutto prima di decidere.",ef:{m:5,p:5,t:-6,v:0.20}},
  {tone:"umile",txt:"Non mi distraggo. Penso solo al campo. Il futuro si vedrà a tempo debito.",ef:{m:2,p:3,t:5,v:0.05}},
]},
{ctx:["contract"],q:"Soldi o ambizione? Cosa pesa di più nella scelta del club?",a:[
  {tone:"diplomatico",txt:"L'equilibrio tra i due. Un progetto ambizioso in un ambiente sano. Conta tutto.",ef:{m:4,p:4,t:5,v:0.05}},
  {tone:"diretto",txt:"Voglio entrambi. Merito un ingaggio top E un club che vinca. Non devo scegliere.",ef:{m:6,p:5,t:-4,v:0.15}},
  {tone:"umile",txt:"Il progetto sportivo. I soldi vengono con le prestazioni. Prima la crescita.",ef:{m:4,p:5,t:7,v:0.05}},
]},
{ctx:["contract"],q:"Senti di dover guadagnare di più rispetto ad ora?",a:[
  {tone:"diplomatico",txt:"Il mercato parla da solo. Se le prestazioni lo giustificano, è legittimo.",ef:{m:3,p:2,t:2,v:0.10}},
  {tone:"diretto",txt:"Assolutamente sì. Il mio rendimento merita un contratto ai vertici della rosa.",ef:{m:5,p:3,t:-5,v:0.20}},
  {tone:"umile",txt:"Non è la mia priorità. Voglio solo giocare bene e vincere. Il resto viene da sé.",ef:{m:3,p:3,t:7}},
]},
{ctx:["contract"],q:"Resterai al club anche in caso di retrocessione o cambierai aria?",a:[
  {tone:"diplomatico",txt:"È uno scenario che non voglio considerare. L'obiettivo è restare in alto.",ef:{m:1,p:2,t:4}},
  {tone:"diretto",txt:"Dipende dal progetto. Non posso permettermi di giocare a certi livelli per il mio sviluppo.",ef:{m:3,p:1,t:-5,v:0.10}},
  {tone:"umile",txt:"Sono leale. Se il club crede in me, ci sarò anche nei momenti difficili.",ef:{m:2,p:4,t:9}},
]},
{ctx:["contract"],q:"La fedeltà al club conta ancora nel calcio moderno?",a:[
  {tone:"diplomatico",txt:"Conta eccome. I tifosi apprezzano chi resta nei momenti difficili. È un valore.",ef:{m:4,p:6,t:5}},
  {tone:"diretto",txt:"Il calcio è un lavoro. La fedeltà deve essere reciproca. Non solo del giocatore.",ef:{m:5,p:3,t:-3,v:0.10}},
  {tone:"umile",txt:"Per me conta molto. Ho un debito di riconoscenza con chi mi ha dato fiducia.",ef:{m:4,p:6,t:8}},
]},
// === INIZIO STAGIONE ===
{ctx:["season_start"],q:"Quali sono le tue ambizioni per questa nuova stagione?",a:[
  {tone:"diplomatico",txt:"Contribuire al massimo agli obiettivi della squadra. Ogni anno voglio fare meglio.",ef:{m:6,p:4,t:6,f:3}},
  {tone:"diretto",txt:"Più gol, più assist, più trofei. Ho una fame enorme. Questa sarà la mia stagione.",ef:{m:9,p:7,t:-3,f:4}},
  {tone:"umile",txt:"Crescere come giocatore e aiutare la squadra. Obiettivi ambiziosi ma realistici.",ef:{m:4,p:4,t:8,f:3}},
]},
{ctx:["season_start"],q:"Come ti sei trovato in preparazione? Ti senti pronto?",a:[
  {tone:"diplomatico",txt:"Preparazione intensa e produttiva. Il gruppo ha lavorato benissimo. Siamo pronti.",ef:{m:5,p:3,t:6,f:4}},
  {tone:"diretto",txt:"Fisicamente sono al top. Non vedo l'ora di iniziare. Ho una fame di gol impressionante.",ef:{m:8,p:5,t:-2,f:5}},
  {tone:"umile",txt:"Mi sono impegnato molto. Non so se sono pronto al 100%, ma darò tutto.",ef:{m:3,p:3,t:8,f:3}},
]},
{ctx:["season_start"],q:"Ci sono nuovi arrivi in rosa. Come li accogli?",a:[
  {tone:"diplomatico",txt:"Con grande apertura. Più qualità abbiamo, meglio è per tutti.",ef:{m:4,p:3,t:6}},
  {tone:"diretto",txt:"Concorrenza benvenuta. Sono sicuro di restare tra i migliori. Stimola.",ef:{m:6,p:4,t:-3}},
  {tone:"umile",txt:"Con piacere. Imparare dai nuovi arrivati è sempre un'opportunità.",ef:{m:3,p:3,t:7}},
]},
{ctx:["season_start"],q:"Quali obiettivi collettivi ha la squadra per questa stagione?",a:[
  {tone:"diplomatico",txt:"Il mister è chiaro: lottare per le prime posizioni. E ci crediamo davvero.",ef:{m:5,p:4,t:7}},
  {tone:"diretto",txt:"Vogliamo vincere qualcosa di importante. Abbiamo la rosa per farlo.",ef:{m:8,p:6,t:-2}},
  {tone:"umile",txt:"Migliorare rispetto all'anno scorso e lottare. Poi vedremo dove arriviamo.",ef:{m:4,p:4,t:7}},
]},
// === FINE STAGIONE ===
{ctx:["season_end"],q:"Come valuti la tua stagione in modo onesto?",a:[
  {tone:"diplomatico",txt:"Con luci e ombre come ogni stagione. Ma sono soddisfatto della crescita.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"Ottima personalmente. I miei numeri parlano chiaro. Sono tra i migliori.",ef:{m:8,p:7,t:-4}},
  {tone:"umile",txt:"Ho dato il massimo. Potevo fare meglio in alcuni momenti. C'è ancora da lavorare.",ef:{m:3,p:3,t:8}},
]},
{ctx:["season_end"],q:"Cosa porterai con te di questa stagione?",a:[
  {tone:"diplomatico",txt:"L'esperienza e la crescita. Ogni stagione lascia qualcosa di prezioso.",ef:{m:5,p:4,t:5}},
  {tone:"diretto",txt:"I gol, gli assist e la conferma che sono tra i migliori a questo livello.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Le lezioni apprese. Ogni errore mi ha reso più forte. Non buttare via niente.",ef:{m:4,p:4,t:7}},
]},
{ctx:["season_end"],q:"Che obiettivo ti poni per la prossima stagione?",a:[
  {tone:"diplomatico",txt:"Alzare ulteriormente il livello. Personale e collettivo. Ogni anno +1.",ef:{m:6,p:4,t:6,f:3}},
  {tone:"diretto",txt:"Dominare. Voglio essere il migliore della lega. L'anno prossimo sarà il mio.",ef:{m:10,p:7,t:-4,f:4}},
  {tone:"umile",txt:"Lavorare sulle debolezze emerse quest'anno. Voglio essere più completo.",ef:{m:4,p:4,t:8,f:3}},
]},
{ctx:["season_end"],q:"La stagione finisce. Cosa dirai ai tifosi?",a:[
  {tone:"diplomatico",txt:"Grazie per ogni singolo momento. Senza di voi questo viaggio sarebbe vuoto.",ef:{m:5,p:9,t:5}},
  {tone:"diretto",txt:"Abbiamo dato tutto. La prossima stagione sarà ancora meglio. Restate con noi.",ef:{m:7,p:8,t:-1}},
  {tone:"umile",txt:"Scuse per i momenti negativi e grazie per quelli positivi. Vi siamo grati.",ef:{m:4,p:9,t:5}},
]},
// === GIOVANE ===
{ctx:["youth","u18"],cond:p=>ok1352(p,"titolare"),q:"Sei giovane e già titolare. Come gestisci questa responsabilità?",a:[
  {tone:"diplomatico",txt:"Con umiltà e rispetto. Ascolto i più esperti e cerco di imparare ogni giorno.",ef:{m:4,p:5,t:8}},
  {tone:"diretto",txt:"La gestisco bene perché sono pronto. L'età non conta, contano le prestazioni.",ef:{m:7,p:6,t:-4}},
  {tone:"umile",txt:"Non è facile. Cerco di non sentire il peso e di giocare con la testa libera.",ef:{m:3,p:4,t:8}},
]},
{ctx:["youth","u18"],q:"Cosa ti distingue dai coetanei con cui hai giocato?",a:[
  {tone:"diplomatico",txt:"Forse la dedizione. Ho sempre sacrificato molto per il calcio.",ef:{m:4,p:4,t:6}},
  {tone:"diretto",txt:"La qualità tecnica e la mentalità vincente. Non mi accontento mai.",ef:{m:8,p:6,t:-4}},
  {tone:"umile",txt:"Non lo so. Forse la fortuna di avere le persone giuste intorno.",ef:{m:3,p:4,t:7}},
]},
{ctx:["youth"],cond:p=>ok1352(p,"seguito"),q:"Sei una delle promesse più seguite del campionato. Come ti senti?",a:[
  {tone:"diplomatico",txt:"Onorato ma concentrato. Le etichette non mi interessano, mi interessa giocare bene.",ef:{m:5,p:6,t:5}},
  {tone:"diretto",txt:"È solo l'inizio. Diventerò uno dei migliori del mondo, non solo una promessa.",ef:{m:9,p:7,t:-4}},
  {tone:"umile",txt:"Cerco di non pensarci. Ogni settimana mi alleno come se dovessi guadagnarmi tutto.",ef:{m:4,p:5,t:8}},
]},
{ctx:["youth"],q:"I veterani della squadra ti hanno dato consigli preziosi?",a:[
  {tone:"diplomatico",txt:"Tantissimi. Ho molto da imparare da loro. È un privilegio giocare insieme.",ef:{m:4,p:4,t:8}},
  {tone:"diretto",txt:"Qualcuno sì. Ma ho anche qualcosa da insegnare io. Non sono solo un allievo.",ef:{m:6,p:4,t:-4}},
  {tone:"umile",txt:"Ogni giorno imparo da loro. Cerco di assorbire tutto come una spugna.",ef:{m:3,p:4,t:9}},
]},
// === VETERANO ===
{ctx:["veteran"],cond:p=>(typeof window!=="undefined"&&window.__CPM_NO_G2061)||!(typeof addio1514==="function"&&addio1514(p)),/* [giro 2061 · PO-2288] MISURATO (carriere vere 31→34 e 32→35): nella stagione dell'addio annunciato chiedeva «quanti anni ancora» e «hai mai pensato di allenare… c'è ancora tanto». Nell'addio non escono; esce la domanda sull'ultima stagione. Rosso __CPM_NO_G2061 */q:"Quanti anni ancora ti vedi giocare ad alto livello?",a:[
  {tone:"diplomatico",txt:"Non lo so. Finché il corpo regge e la testa vuole. Non mi pongo limiti.",ef:{m:5,p:5,t:4}},
  {tone:"diretto",txt:"Ancora molti. Mi curo benissimo. Sono più forte di molti giovani che conosco.",ef:{m:8,p:5,t:-3}},
  {tone:"umile",txt:"Anno dopo anno. Non programmo troppo. Ascolto il corpo e il cuore.",ef:{m:4,p:5,t:5}},
]},
{ctx:["veteran"],cond:p=>!(typeof window!=="undefined"&&window.__CPM_NO_G2061)&&typeof addio1514==="function"&&addio1514(p),/* [giro 2061] la domanda della stagione d'addio */q:"È la tua ultima stagione. Come la stai vivendo?",a:[
  {tone:"diplomatico",txt:"Con gratitudine. Ogni allenamento, ogni partita: me li sto godendo tutti, uno per uno.",ef:{m:5,p:5,t:4}},
  {tone:"diretto",txt:"Voglio chiudere in alto. Non sono qui a fare il giro d'onore: voglio ancora vincere.",ef:{m:8,p:5,t:-3}},
  {tone:"umile",txt:"Con un po' di nostalgia. Ma ho deciso con la testa e col cuore, ed è giusto così.",ef:{m:4,p:5,t:5}},
]},
{ctx:["veteran"],q:"Cosa diresti a te stesso di vent'anni fa?",a:[
  {tone:"diplomatico",txt:"Di godersi ogni momento. La carriera passa in fretta. Ogni partita è un dono.",ef:{m:6,p:6,t:4}},
  {tone:"diretto",txt:"Che avevo tutte le qualità per arrivare ancora più in alto. Forse ho fatto meno del potenziale.",ef:{m:4,p:4,t:-1}},
  {tone:"umile",txt:"Di essere ancora più umile e paziente. I frutti del lavoro arrivano sempre.",ef:{m:5,p:6,t:6}},
]},
{ctx:["veteran"],q:"Il calcio è cambiato da quando hai iniziato?",a:[
  {tone:"diplomatico",txt:"Molto. Più veloce, più fisico, più tattico. Ma i fondamentali restano gli stessi.",ef:{m:4,p:5,t:4}},
  {tone:"diretto",txt:"Sì, ma mi sono adattato. I migliori si adattano sempre. Io sono ancora qui.",ef:{m:7,p:5,t:-3}},
  {tone:"umile",txt:"Enormemente. Ogni generazione ha la sua mentalità. Cerco di capire e adattarmi.",ef:{m:4,p:5,t:5}},
]},
{ctx:["veteran"],q:"Come trasmetti la tua esperienza ai più giovani della rosa?",a:[
  {tone:"diplomatico",txt:"Con l'esempio prima di tutto. Le parole contano meno di ciò che fai in campo.",ef:{m:5,p:5,t:7}},
  {tone:"diretto",txt:"Dico loro cosa non fare. Ho fatto molti errori, meglio che non li ripetano.",ef:{m:6,p:5,t:2}},
  {tone:"umile",txt:"Condivido la mia esperienza con chi vuole ascoltare. Non impongo nulla.",ef:{m:4,p:5,t:8}},
]},
// === BUONA FORMA ===
{ctx:["good_form","win"],tutti2063:1,q:"Sei nel momento di forma migliore della stagione. Qual è il segreto?",a:[
  {tone:"diplomatico",txt:"Lavoro, riposo e un ambiente positivo. La squadra mi supporta alla grande.",ef:{m:6,p:5,t:6,f:3}},
  {tone:"diretto",txt:"Finalmente esprimo tutto il mio potenziale. Era solo questione di tempo.",ef:{m:10,p:8,t:-4,f:4}},
  {tone:"umile",txt:"Mi sento bene e cerco di trasformarlo in gioco. Non voglio sprecare questo momento.",ef:{m:5,p:5,t:7,f:3}},
]},
{ctx:["good_form"],q:"Come mantieni questa continuità di rendimento?",a:[
  {tone:"diplomatico",txt:"Routine, concentrazione e umiltà. Ogni partita come se fosse la prima.",ef:{m:5,p:4,t:6,f:2}},
  {tone:"diretto",txt:"Sono un professionista serio. La continuità è il frutto del mio lavoro costante.",ef:{m:8,p:6,t:-3,f:3}},
  {tone:"umile",txt:"Non so quanto durerà. Cerco di non pensarci e di godermi ogni momento.",ef:{m:4,p:4,t:7,f:2}},
]},
{ctx:["good_form"],cond:p=>ok1352(p,"salto"),q:"Con questo rendimento, ti senti pronto per un palcoscenico più grande?",a:[
  {tone:"diplomatico",txt:"Mi concentro su {club}. Se arriva qualcosa di importante, ci penserò a tempo debito.",ef:{m:5,p:5,t:5,v:0.10}},
  {tone:"diretto",txt:"Assolutamente. Sono pronto per qualsiasi sfida. Questo è il mio livello naturale.",ef:{m:9,p:8,t:-5,v:0.20}},
  {tone:"umile",txt:"Ogni giorno sono qui. Non so cosa mi riserva il futuro. Penso a oggi.",ef:{m:3,p:4,t:6,v:0.05}},
]},
// === FORMA BASSA ===
{ctx:["bad_form","loss"],tutti2063:1,q:"Stai attraversando un periodo di forma non brillante. Come spieghi il calo?",a:[
  {tone:"diplomatico",txt:"Ogni giocatore ha momenti difficili. Sto lavorando per ritrovare la condizione.",ef:{m:-1,p:1,t:5}},
  {tone:"diretto",txt:"Non è un calo di forma, è un momento. Tornerò ai miei livelli presto. Ne sono sicuro.",ef:{m:3,p:2,t:-4}},
  {tone:"umile",txt:"Non lo so esattamente. Analizzo insieme al mister. Sto lavorando per migliorare.",ef:{m:-1,p:1,t:7}},
]},
{ctx:["bad_form"],q:"Come stai lavorando per ritrovare il tuo miglior livello?",a:[
  {tone:"diplomatico",txt:"Con il mister e lo staff tecnico. Analizzo gli errori e lavoro sulle lacune.",ef:{m:1,p:2,t:7}},
  {tone:"diretto",txt:"Da solo, intensamente. Non ho bisogno che mi dicano cosa fare. Lo so.",ef:{m:3,p:2,t:-5}},
  {tone:"umile",txt:"Ascoltando il mister e facendo il doppio del lavoro. Non mi arrendere mai.",ef:{m:1,p:2,t:8}},
]},
{ctx:["bad_form"],q:"Le critiche dei media ti aiutano o ti disturbano in questo momento?",a:[
  {tone:"diplomatico",txt:"Cerco di prendere il costruttivo e ignorare il resto. Non è sempre facile.",ef:{m:0,p:1,t:4}},
  {tone:"diretto",txt:"Non leggo i giornali. Le critiche le sento solo dal mister. Gli altri non contano.",ef:{m:3,p:-1,t:-2}},
  {tone:"umile",txt:"Le accetto. Quando non rendo devo aspettarmi le critiche. Fa parte del lavoro.",ef:{m:-1,p:2,t:6}},
]},
// === MORALE BASSO ===
{ctx:["low_morale"],q:"Sembra un periodo difficile per te. Come stai mentalmente?",a:[
  {tone:"diplomatico",txt:"Ho momenti difficili come tutti. Ma il lavoro è la terapia migliore.",ef:{m:2,p:2,t:5}},
  {tone:"diretto",txt:"Non sono al massimo, ma questo mi fa arrabbiare nel senso buono. Reagisco.",ef:{m:4,p:2,t:-3}},
  {tone:"umile",txt:"Non è un periodo semplice. Ma so che passerà. Mi fido del processo.",ef:{m:2,p:2,t:6}},
]},
{ctx:["low_morale"],q:"Come trovi motivazione nei momenti difficili della carriera?",a:[
  {tone:"diplomatico",txt:"Penso alla famiglia, ai tifosi, ai compagni. Non si può mollare quando gli altri contano su di te.",ef:{m:3,p:4,t:5}},
  {tone:"diretto",txt:"La motivazione non mi manca mai. Sono un guerriero. I momenti difficili mi irrobustiscono.",ef:{m:5,p:3,t:-3}},
  {tone:"umile",txt:"Torno alle origini. Perché ho iniziato. Quella passione infantile non finisce mai.",ef:{m:4,p:4,t:6}},
]},
// === ALTA POPOLARITÀ ===
{ctx:["high_popularity"],q:"Sei diventato un idolo per i tifosi. Come vivi questa fama?",a:[
  {tone:"diplomatico",txt:"Con responsabilità. Essere amato dai tifosi è un privilegio, non un diritto.",ef:{m:5,p:8,t:4}},
  {tone:"diretto",txt:"È meritato. Lavoro duro per dare emozioni. Sono contento che lo riconoscano.",ef:{m:7,p:8,t:-3}},
  {tone:"umile",txt:"Mi imbarazza un po'. Cerco di essere degno di questa fiducia ogni partita.",ef:{m:4,p:9,t:5}},
]},
{ctx:["high_popularity"],q:"Ricevi molti messaggi dai tifosi. Cosa ti scrivono più spesso?",a:[
  {tone:"diplomatico",txt:"Parole di supporto e affetto. Mi danno energia straordinaria. Li ringrazierò sempre.",ef:{m:6,p:7,t:3}},
  {tone:"diretto",txt:"Mi ringraziano per le emozioni. È il motivo per cui gioco a calcio.",ef:{m:7,p:7,t:-1}},
  {tone:"umile",txt:"Messaggi bellissimi che mi commuovono. Sono loro l'energia di cui ho bisogno.",ef:{m:5,p:8,t:4}},
]},
// === FIDUCIA ALLENATORE ALTA ===
{ctx:["high_trust"],q:"Il mister si fida ciecamente di te. Come ricambi questa fiducia?",a:[
  {tone:"diplomatico",txt:"Con il lavoro, la dedizione e il rispetto per le sue scelte tattiche.",ef:{m:5,p:4,t:9}},
  {tone:"diretto",txt:"Con le prestazioni. È il miglior modo per ricambiare. E lo faccio ogni domenica.",ef:{m:8,p:5,t:2}},
  {tone:"umile",txt:"Non do mai per scontata la sua fiducia. Ogni giorno cerco di meritarla.",ef:{m:4,p:4,t:10}},
]},
// === FIDUCIA ALLENATORE BASSA ===
{ctx:["low_trust"],q:"Sembra che il mister ti preferisca altri. Come ti senti?",a:[
  {tone:"diplomatico",txt:"Rispetto le sue scelte. Quando gioco devo fare capire che merito il posto.",ef:{m:-2,p:1,t:4}},
  {tone:"diretto",txt:"Non sono d'accordo con le sue scelte. Ho le qualità per giocare titolare sempre.",ef:{m:2,p:-1,t:-8}},
  {tone:"umile",txt:"Devo meritare di più la sua fiducia. Lavoro per conquistarmela partita dopo partita.",ef:{m:-1,p:1,t:7}},
]},
{ctx:["low_trust"],q:"Come gestisci il fatto di non essere sempre titolare?",a:[
  {tone:"diplomatico",txt:"Con professionalità. Mi tengo pronto. Quando entro voglio fare la differenza.",ef:{m:-1,p:2,t:5}},
  {tone:"diretto",txt:"Male, sinceramente. Merito più spazio. Dirò al mister quello che penso.",ef:{m:2,p:-1,t:-7}},
  {tone:"umile",txt:"Con la testa bassa. Lavoro in silenzio e aspetto il mio momento. Arriverà.",ef:{m:-1,p:2,t:8}},
]},
// === TOP SCORER ===
{ctx:["top_scorer","win"],cond:(p,v)=>{try{if(v&&v.matchResult&&v.matchResult.context&&v.matchResult.context!=="career")return false;if(typeof generateLeagueScorers!=="function")return true;const sc=generateLeagueScorers(p);return !!(sc&&sc.length&&sc[0]&&sc[0].isPlayer);}catch(e){return false;}},/* [7.164.0 deferito M5] «capocannoniere AL MOMENTO» solo se sei DAVVERO 1° nella classifica marcatori di lega (e la gara era di campionato) */q:"Capocannoniere del campionato al momento. Ci punti davvero?",a:[
  {tone:"diplomatico",txt:"Non ci penso. Preferisco che la squadra vinca. I gol arrivano di conseguenza.",ef:{m:5,p:5,t:6}},
  {tone:"diretto",txt:"Certo. Voglio essere il migliore realizzatore. È un riconoscimento che merito.",ef:{m:9,p:8,t:-4}},
  {tone:"umile",txt:"Non è una priorità. Se arriva in modo naturale, ben venga. Prima il collettivo.",ef:{m:4,p:5,t:7}},
]},
// === PRO STATUS ===
{ctx:["pro"],cond:p=>ok1352(p,"primi"),q:"Come vivi la transizione dal calcio giovanile al professionismo?",a:[
  {tone:"diplomatico",txt:"È stata la sfida più bella. L'intensità è diversa ma mi sono adattato.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"La aspettavo da sempre. Ero pronto. Il salto è grande ma io sono più grande.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Imparando ogni giorno. Il professionismo ti insegna molto in poco tempo.",ef:{m:3,p:4,t:8}},
]},
// === WIN - extra ===
{ctx:["win","good_form"],cond:p=>!(typeof addio1514==="function"&&addio1514(p))/* [giro 1514c] niente mercato nella stagione d'addio */,q:"Con questa forma smagliante, il mercato estivo si scalda. Ne sei consapevole?",a:[
  {tone:"diplomatico",txt:"Non ne so nulla. Sono concentrato su {club} e sulla stagione. Il resto non esiste.",ef:{m:4,p:5,t:6,v:0.10}},
  {tone:"diretto",txt:"L'interesse è logico quando giochi così. Ma ora sono qui e voglio vincere qualcosa.",ef:{m:7,p:7,t:-4,v:0.20}},
  {tone:"umile",txt:"Penso solo al prossimo allenamento. Il mercato è lontano. Ora c'è solo {club}.",ef:{m:3,p:4,t:7,v:0.05}},
]},
// === LOSS - extra ===
{ctx:["loss","bad_form"],tutti2063:1,q:"Sconfitta e forma calante. È il momento più difficile della tua stagione?",a:[
  {tone:"diplomatico",txt:"Sì, è un momento difficile. Ma sono professionista. Rialzo la testa e lavoro.",ef:{m:-2,p:1,t:5}},
  {tone:"diretto",txt:"Ho passato di peggio. Non si tratta di forma ma di un momento. Tornerò forte.",ef:{m:2,p:2,t:-3}},
  {tone:"umile",txt:"Forse sì. Ma nei momenti difficili si capisce il carattere. Non mi arrendo.",ef:{m:-1,p:2,t:7}},
]},
// === WEEKLY - extra ===
{ctx:["weekly"],y:1,q:"Preferisci giocare a casa o in trasferta?",a:[
  {tone:"diplomatico",txt:"A casa l'energia dei tifosi è speciale. Ma so vincere anche fuori. Dipende.",ef:{m:3,p:4,t:3}},
  {tone:"diretto",txt:"Mi esalto in trasferta. Il silenzio ostile mi motiva ancora di più.",ef:{m:6,p:4,t:-2}},
  {tone:"umile",txt:"Dove gioco, gioco al meglio. L'importante è essere utile in qualsiasi situazione.",ef:{m:3,p:3,t:5}},
]},
{ctx:["weekly"],q:"C'è qualcosa che cambieresti del calcio moderno?",a:[
  {tone:"diplomatico",txt:"Più rispetto per i valori originali del gioco. Ma il calcio evolve e dobbiamo stare al passo.",ef:{m:3,p:4,t:3}},
  {tone:"diretto",txt:"Meno teatranti e più giocatori veri. Il calcio deve tornare ad essere sport.",ef:{m:5,p:5,t:-2}},
  {tone:"umile",txt:"Non mi permetto di giudicare. Sono piccolo davanti alla storia del calcio.",ef:{m:2,p:3,t:5}},
]},
{ctx:["weekly"],cond:p=>ok1352(p,"primi"),q:"Cosa ti ha sorpreso di più del calcio professionistico rispetto al calcio giovanile?",a:[
  {tone:"diplomatico",txt:"La intensità mentale. Non è solo fisico. Ogni giorno è una sfida psicologica.",ef:{m:3,p:3,t:5}},
  {tone:"diretto",txt:"Quanto sia diverso in realtà. Molti non reggono il salto. Io l'ho fatto.",ef:{m:6,p:4,t:-3}},
  {tone:"umile",txt:"La professionalità di tutti. Anche il più piccolo dettaglio conta enormemente.",ef:{m:3,p:3,t:7}},
]},
{ctx:["weekly"],y:1,q:"Che musica ascolti per caricarti prima delle partite?",a:[
  {tone:"diplomatico",txt:"Dipende dall'umore. A volte ritmo, a volte calma. L'importante è entrare nel giusto stato.",ef:{m:4,p:5,t:3}},
  {tone:"diretto",txt:"Roba che pompa l'adrenalina. Entro in campo come una macchina da guerra.",ef:{m:6,p:5,t:-2}},
  {tone:"umile",txt:"Qualcosa che mi riporta alle origini. Mi ricorda perché amo questo sport.",ef:{m:4,p:5,t:4}},
]},
// === EXTRA WIN ===
{ctx:["win"],q:"Vittoria dopo una settimana di polemiche. Come ti senti ora?",a:[
  {tone:"diplomatico",txt:"Il campo è l'unica risposta vera. Felice di aver dimostrato il nostro valore.",ef:{m:7,p:6,t:5}},
  {tone:"diretto",txt:"Esatto. Chi ha detto che non siamo forti può ricredersi. Noi parliamo con i fatti.",ef:{m:10,p:7,t:-4}},
  {tone:"umile",txt:"Sono contento ma non mi sento in debito con nessuno. Si lavora e basta.",ef:{m:5,p:5,t:7}},
]},
{ctx:["win"],q:"Questa vittoria rafforza la tua posizione in squadra?",a:[
  {tone:"diplomatico",txt:"Non penso in questi termini. Lavoro per la squadra, non per me stesso.",ef:{m:4,p:3,t:8}},
  {tone:"diretto",txt:"Dimostro ogni partita chi sono. Chi aveva dubbi adesso ha le risposte.",ef:{m:9,p:6,t:-5}},
  {tone:"umile",txt:"Spero di aver contribuito. Il posto si guadagna ogni giorno, non con una sola gara.",ef:{m:4,p:4,t:9}},
]},
{ctx:["win"],q:"Il vostro mister ha esaltato la tua duttilità tattica. Ti sorprende?",a:[
  {tone:"diplomatico",txt:"Il mister sa esaltare le caratteristiche di ogni giocatore. Lo ringrazio.",ef:{m:5,p:4,t:10}},
  {tone:"diretto",txt:"Sono un giocatore completo. Posso fare più cose bene. Non mi sorprende.",ef:{m:8,p:5,t:-2}},
  {tone:"umile",txt:"Mi impegno a migliorare su tutto. Il mister mi vede lavorare ogni giorno.",ef:{m:4,p:4,t:9}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.assists||0)>=3),/* [7.161.0 A1] numero preciso ⇒ dev'essere vero */q:"Tre assist oggi, il massimo stagionale. È la tua partita migliore?",a:[
  {tone:"diplomatico",txt:"Una buona giornata. Ma ho ancora margini di miglioramento importanti.",ef:{m:6,p:6,t:6}},
  {tone:"diretto",txt:"Forse sì. Ero ovunque. Visione, tecnica, timing. Tutto è andato alla perfezione.",ef:{m:11,p:9,t:-4}},
  {tone:"umile",txt:"I compagni hanno finalizzato benissimo. Il merito è condiviso, non solo mio.",ef:{m:5,p:6,t:8}},
]},
{ctx:["win"],q:"Come descriveresti l'atmosfera nello spogliatoio dopo questa vittoria?",a:[
  {tone:"diplomatico",txt:"Gioiosa e unita. È bello vincere insieme. Questo gruppo ha un'anima forte.",ef:{m:7,p:6,t:6}},
  {tone:"diretto",txt:"Carica. Quando vinciamo così tutti capiscono che possiamo fare grandi cose.",ef:{m:10,p:7,t:-2}},
  {tone:"umile",txt:"Felice e tranquilla. Non esageriamo mai. Il mister ci tiene coi piedi per terra.",ef:{m:5,p:5,t:9}},
]},
{ctx:["win"],q:"Prima della partita eri nervoso o tranquillo?",a:[
  {tone:"diplomatico",txt:"Un po' teso come sempre prima di una partita importante. È normale.",ef:{m:4,p:3,t:4}},
  {tone:"diretto",txt:"Carico e concentrato. Il nervosismo non mi appartiene. Mi preparo e vado.",ef:{m:8,p:5,t:-2}},
  {tone:"umile",txt:"Nervoso sì. Mi aiuta a restare concentrato. Poi il fischio iniziale azzera tutto.",ef:{m:4,p:4,t:5}},
]},
// === EXTRA LOSS ===
{ctx:["loss"],q:"Sconfitta netta. Il tecnico ha detto che ci si aspettava di più. Come rispondi?",a:[
  {tone:"diplomatico",txt:"Ha ragione. Non siamo stati all'altezza. Dobbiamo fare meglio tutti.",ef:{m:-1,p:1,t:7}},
  {tone:"diretto",txt:"Ha ragione sul risultato, ma non sulle cause. Non è così semplice.",ef:{m:2,p:-1,t:-6}},
  {tone:"umile",txt:"Accetto la critica. Ripartirò da zero mentalmente e darò il massimo in settimana.",ef:{m:-2,p:1,t:8}},
]},
{ctx:["loss"],q:"L'avversario ha sfruttato una vostra debolezza nota. Come si risolve?",a:[
  {tone:"diplomatico",txt:"Ci lavoriamo in allenamento. Il mister ha già identificato le soluzioni.",ef:{m:0,p:1,t:7}},
  {tone:"diretto",txt:"Non è solo una debolezza nostra. L'avversario è stato bravo ma anche fortunato.",ef:{m:2,p:-1,t:-4}},
  {tone:"umile",txt:"Lo riconosco. Devo migliorare anch'io in quella fase. Lo chiedo al mister.",ef:{m:-1,p:1,t:8}},
]},
{ctx:["loss"],cond:(p,v)=>{if(!v||!v.matchResult)return false;const _d=((v.matchResult.homeScore||0)-(v.matchResult.awayScore||0))*((v.isHome===false&&typeof window!=='undefined'&&window.__CPM_NO_G940)?-1:1);return _d===-1;},/* [7.178.0 RC-9] «beffa nel recupero» ⇒ almeno sconfitta di MISURA (0-3 nel primo tempo non è una beffa al 93) */q:"Un gol subito nel recupero. Quanto fa male?",a:[
  {tone:"diplomatico",txt:"Moltissimo. Ma fa parte del calcio. Ci consoliamo col lavoro in settimana.",ef:{m:-4,p:1,t:4}},
  {tone:"diretto",txt:"Una beffa enorme. Avevamo meritato almeno il pareggio. Non è giusto.",ef:{m:-2,p:0,t:-3}},
  {tone:"umile",txt:"Fa malissimo. Ma dobbiamo imparare a gestire meglio la pressione finale.",ef:{m:-3,p:1,t:6}},
]},
{ctx:["loss"],cond:(p,v)=>{try{if(v&&v.matchResult&&v.matchResult.context&&v.matchResult.context!=="career")return false;const st=ordinaClassifica259(p.standings||[],(a,b)=>b.pts-a.pts||(b.gd||0)-(a.gd||0));const i=st.findIndex(t=>t.id===(p.club?.id)||t.n===(p.club?.n));return i>=0&&st.length>6&&i>=st.length-6;}catch(e){return false;}},/* [7.161.0 A1] solo se la classifica REALE è nella zona bassa (ultime 6) e la gara era di campionato */q:"La zona retrocessione si avvicina. Preoccupato?",a:[
  {tone:"diplomatico",txt:"Monitoriamo la classifica ma restiamo concentrati sul lavoro. Non siamo in panico.",ef:{m:-1,p:1,t:5}},
  {tone:"diretto",txt:"Non retrocederemo. Abbiamo la qualità per uscirne. Ho fiducia in questo gruppo.",ef:{m:3,p:2,t:-3}},
  {tone:"umile",txt:"È un campanello d'allarme. Dobbiamo prendere la situazione più seriamente.",ef:{m:-2,p:1,t:7}},
]},
{ctx:["loss"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.redCard||v.matchResult.sentOff)),/* [7.161.0 A1] espulsione VERA (redCard/sentOff dal vivo) */q:"Espulsione in partita che ha complicato tutto. Come giudichi l'episodio?",a:[
  {tone:"diplomatico",txt:"Non ho niente da dire sul direttore di gara. Ci penserà il club nelle sedi opportune.",ef:{m:-1,p:1,t:4}},
  {tone:"diretto",txt:"Espulsione assurda. Non era fallo. Il risultato è falsato. Lo dico chiaramente.",ef:{m:2,p:-2,t:-6}},
  {tone:"umile",txt:"Prendo il cartellino e lo squadrone subisce. Devo essere più intelligente in campo.",ef:{m:-3,p:0,t:5}},
]},
{ctx:["loss"],cond:(p,v)=>!!(v&&v.isHome===false&&v.matchResult&&((v.matchResult.awayScore||0)-(v.matchResult.homeScore||0))>=2),/* [7.161.0 A1] trasferta VERA + scarto ≥2 (la classe del collaudo 7.1.3 sfuggita alla bonifica) */q:"Sconfitta pesante fuori casa. Si può parlare di resa?",a:[
  {tone:"diplomatico",txt:"No, mai. Abbiamo lottato fino alla fine. Non ci rassegniamo mai.",ef:{m:1,p:2,t:5}},
  {tone:"diretto",txt:"Assolutamente no. Ho dato tutto. Non può chiamarsi resa il mio atteggiamento.",ef:{m:3,p:2,t:-3}},
  {tone:"umile",txt:"È stata una giornata difficile. Ma non molliamo mai. Reazione immediata.",ef:{m:0,p:2,t:6}},
]},
// === EXTRA DRAW ===
{ctx:["draw"],q:"Pareggio utile o sprecato? Come ti senti?",a:[
  {tone:"diplomatico",txt:"Dipende dal contesto della stagione. Oggi direi utile, ma potevamo fare meglio.",ef:{m:2,p:2,t:4}},
  {tone:"diretto",txt:"Sprecato. Avevamo il vantaggio e lo abbiamo perso. Non è accettabile.",ef:{m:0,p:1,t:-3}},
  {tone:"umile",txt:"Sono deluso ma non abbattuto. Era una partita difficile e abbiamo tenuto.",ef:{m:1,p:2,t:5}},
]},
{ctx:["draw"],cond:(p,v)=>!(v&&v.matchResult&&v.matchResult.context&&v.matchResult.context!=="career"),/* [7.164.0 deferito M5] domanda a tema CLASSIFICA: mai dopo una gara di coppa/Europa/nazionale */q:"Il pareggio in questo momento è un risultato positivo per la classifica?",a:[
  {tone:"diplomatico",txt:"In questo momento della stagione può essere utile. Mantiene la posizione.",ef:{m:2,p:2,t:4}},
  {tone:"diretto",txt:"No. Vogliamo sempre vincere. Un punto non basta per i nostri obiettivi.",ef:{m:3,p:2,t:-3}},
  {tone:"umile",txt:"Un punto è comunque importante. Ma dobbiamo ambire a di più nel lungo periodo.",ef:{m:2,p:2,t:5}},
]},
// === EXTRA SETTIMANALE ===
{ctx:["weekly"],q:"Come gestisci le aspettative dei media sulla tua carriera?",a:[
  {tone:"diplomatico",txt:"Con distacco professionale. Leggo poco e lavoro molto. È la mia strategia.",ef:{m:3,p:2,t:4}},
  {tone:"diretto",txt:"Non me ne occupo. Sono io il giudice del mio lavoro, non i giornalisti.",ef:{m:5,p:-1,t:-3}},
  {tone:"umile",txt:"Cerco di prendere spunto dal feedback. Alcune osservazioni sono utili.",ef:{m:2,p:2,t:5}},
]},
{ctx:["weekly"],q:"Hai mai pensato di giocare in un altro campionato estero?",a:[
  {tone:"diplomatico",txt:"Ogni calciatore ci pensa. Ma ora sono concentrato qui e sto bene.",ef:{m:3,p:4,t:4,v:0.05}},
  {tone:"diretto",txt:"Ci penserei volentieri. Le mie qualità si adattano a qualsiasi campionato.",ef:{m:5,p:5,t:-4,v:0.15}},
  {tone:"umile",txt:"Non lo so. Prima devo dimostrare tutto qui. Il resto è futuro.",ef:{m:2,p:3,t:5}},
]},
{ctx:["weekly"],cond:p=>(p.nationalCaps||0)>0||(((p.ovr||60)>=76)&&!LEAGUE_PAIRS.some(([u,l])=>l===p.club?.lg)),/* [6.97.0] pertinente solo con caps o profilo da nazionale */q:"Cosa pensi del sistema delle convocazioni in Nazionale?",a:[
  {tone:"diplomatico",txt:"Il ct ha la sua visione e la rispetto. Lavoro per convincerlo con le prestazioni.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Merito più spazio. I miei numeri lo dimostrano. Spero vengano notati prima o poi.",ef:{m:5,p:4,t:-4}},
  {tone:"umile",txt:"Non mi permetto di commentare. Il ct sa cosa fa. Resto concentrato sul club.",ef:{m:2,p:3,t:6}},
]},
{ctx:["weekly"],y:1,q:"Qual è la vostra tattica favorita come squadra?",a:[
  {tone:"diplomatico",txt:"Quella che il mister decide. Siamo flessibili e ci adattiamo all'avversario.",ef:{m:3,p:2,t:7}},
  {tone:"diretto",txt:"Giocare in avanti, pressare alto. Quando attacchiamo siamo devastanti.",ef:{m:6,p:4,t:-3}},
  {tone:"umile",txt:"Quella che massimizza le qualità di tutti. Non esiste una tattica perfetta.",ef:{m:3,p:3,t:6}},
]},
{ctx:["weekly"],cond:p=>!p.isCaptain,/* [7.256.0 screenshot PO «il capitano è l'eroe stesso!»] la domanda presuppone un capitano TERZO: con la fascia al braccio (onore 7.5.0) non ha senso — pertinenza 6.97.0 */q:"Come ti rapporti con il capitano della squadra?",a:[
  {tone:"diplomatico",txt:"Ottimamente. È un punto di riferimento per tutti. Rispetto la sua esperienza.",ef:{m:4,p:3,t:7}},
  {tone:"diretto",txt:"Bene. Siamo due leader diversi ma complementari nello spogliatoio.",ef:{m:6,p:4,t:-2}},
  {tone:"umile",txt:"Con grande rispetto. Cerco di imparare da lui ogni giorno. È un esempio.",ef:{m:3,p:3,t:8}},
]},
{ctx:["weekly"],y:1,q:"Qual è stata la vostra settimana di allenamento più dura questa stagione?",a:[
  {tone:"diplomatico",txt:"Ce ne sono state diverse. Il mister alza sempre il livello per prepararci meglio.",ef:{m:3,p:2,t:6}},
  {tone:"diretto",txt:"Quella pre-stagione. Ma io amo i carichi pesanti. Mi forgia mentalmente.",ef:{m:5,p:3,t:-1}},
  {tone:"umile",txt:"Non saprei. Ogni settimana è dura. Cerco di dare il massimo in ogni seduta.",ef:{m:3,p:3,t:7}},
]},
{ctx:["weekly"],q:"Come mantieni l'equilibrio tra vita privata e calcio?",a:[
  {tone:"diplomatico",txt:"Con la famiglia e il riposo. Staccare è fondamentale per ritornare al 100%.",ef:{m:5,p:4,t:3}},
  {tone:"diretto",txt:"Il calcio è al primo posto. La vita privata si adatta. È la mia scelta.",ef:{m:6,p:3,t:-2}},
  {tone:"umile",txt:"Non è sempre facile. Ma ho persone accanto che mi aiutano a stare bene.",ef:{m:4,p:4,t:4}},
]},
{ctx:["weekly"],y:1,q:"Guardi il calcio anche da tifoso o per te è solo lavoro?",a:[
  {tone:"diplomatico",txt:"Sono sempre un tifoso. Amo il calcio come lo amavo da bambino. Non cambia.",ef:{m:5,p:6,t:3}},
  {tone:"diretto",txt:"Guardo soprattutto per studiare gli avversari. Ma l'amore per il calcio c'è.",ef:{m:5,p:4,t:-1}},
  {tone:"umile",txt:"Quando posso mi siedo e guardo come un tifoso vero. Mi ricorda perché gioco.",ef:{m:4,p:6,t:4}},
]},
{ctx:["weekly"],y:1,q:"C'è qualcosa che vorresti migliorare nel vostro gioco collettivo?",a:[
  {tone:"diplomatico",txt:"Sempre qualcosa. Il mister individua le aree e noi lavoriamo per migliorarle.",ef:{m:3,p:2,t:7}},
  {tone:"diretto",txt:"La concretezza sotto porta. Creiamo tanto ma convertiamo poco. Dobbiamo migliorare.",ef:{m:4,p:3,t:-2}},
  {tone:"umile",txt:"Molte cose. La perfezione non esiste nel calcio. Ogni giorno miglioriamo.",ef:{m:3,p:3,t:7}},
]},
{ctx:["weekly"],y:1,q:"Chi è il compagno più importante per il tuo gioco?",a:[
  {tone:"diplomatico",txt:"Tutti lo sono a modo loro. Ogni ruolo del campo è fondamentale per il collettivo.",ef:{m:4,p:4,t:6}},
  {tone:"diretto",txt:"Quelli che capiscono i miei movimenti. Non tutti lo fanno ma ci sono.",ef:{m:6,p:3,t:-4}},
  {tone:"umile",txt:"Chi mi crea gli spazi. Ma è un lavoro collettivo. Non un solo compagno.",ef:{m:3,p:4,t:6}},
]},
{ctx:["weekly"],y:1,q:"Parli spesso con il tecnico durante la settimana?",a:[
  {tone:"diplomatico",txt:"Sì, c'è dialogo costante. È fondamentale per capire cosa si aspetta da me.",ef:{m:4,p:3,t:9}},
  {tone:"diretto",txt:"Quando serve. Non ho bisogno di conferme continue. So cosa devo fare.",ef:{m:6,p:3,t:-3}},
  {tone:"umile",txt:"Cerco di farlo il più possibile. Il suo feedback è prezioso per migliorare.",ef:{m:3,p:3,t:10}},
]},
{ctx:["weekly"],y:1,q:"Cosa significa per te giocare davanti al tuo pubblico?",a:[
  {tone:"diplomatico",txt:"Un'emozione speciale ogni volta. L'energia del pubblico cambia tutto.",ef:{m:5,p:8,t:4}},
  {tone:"diretto",txt:"Mi responsabilizza. Davanti a loro devo dare sempre di più. E lo faccio.",ef:{m:7,p:7,t:-1}},
  {tone:"umile",txt:"Mi emoziono ancora ogni volta. È un privilegio enorme. Non lo do per scontato.",ef:{m:5,p:8,t:4}},
]},
// === EXTRA CONTRACT ===
{ctx:["contract"],q:"Come definiresti il rapporto con il club in questo momento?",a:[
  {tone:"diplomatico",txt:"Professionale e rispettoso. Ci confrontiamo e valutiamo il futuro insieme.",ef:{m:4,p:3,t:7,v:0.05}},
  {tone:"diretto",txt:"Ci sono cose da chiarire. Voglio le garanzie giuste per restare motivato.",ef:{m:4,p:2,t:-4,v:0.10}},
  {tone:"umile",txt:"Buono. Mi hanno dato fiducia. Spero di ripagarla al meglio fino alla fine.",ef:{m:3,p:3,t:8}},
]},
{ctx:["contract"],q:"Se arrivasse un'offerta importante all'estero, cosa faresti?",a:[
  {tone:"diplomatico",txt:"Valuterei insieme al mio entourage. Non si può escludere nulla a priori.",ef:{m:3,p:4,t:3,v:0.10}},
  {tone:"diretto",txt:"La prenderei in seria considerazione. Un giocatore deve pensare anche al proprio sviluppo.",ef:{m:5,p:5,t:-6,v:0.20}},
  {tone:"umile",txt:"Prima di tutto parlerei con il club. La lealtà è importante per me.",ef:{m:3,p:4,t:7,v:0.05}},
]},
// === EXTRA VETERAN ===
{ctx:["veteran"],cond:p=>(typeof window!=="undefined"&&window.__CPM_NO_G2061)||!(typeof addio1514==="function"&&addio1514(p)),/* [giro 2061] */q:"Hai mai pensato di allenare dopo il ritiro?",a:[
  {tone:"diplomatico",txt:"È un'idea che mi stuzzica. Ma prima finisco la carriera da giocatore. C'è ancora tanto.",ef:{m:4,p:4,t:3}},
  {tone:"diretto",txt:"Forse sì. Ma come allenatore voglio il massimo. Solo squadre top.",ef:{m:5,p:4,t:-2}},
  {tone:"umile",txt:"Non lo so ancora. Prima voglio godere di ogni momento che mi resta da giocatore.",ef:{m:4,p:5,t:4}},
]},
{ctx:["veteran"],q:"C'è un giovane della rosa che potrebbe diventare un grande campione?",a:[
  {tone:"diplomatico",txt:"Ho visto talenti enormi in allenamento. Preferisco non fare nomi per non caricarli.",ef:{m:4,p:5,t:5}},
  {tone:"diretto",txt:"Qualcuno sì. Ma il talento da solo non basta. Dipende da loro quanto ci credono.",ef:{m:5,p:4,t:-2}},
  {tone:"umile",txt:"Diversi. Mi piace vedere i giovani crescere. Cerco di aiutarli quando posso.",ef:{m:4,p:5,t:6}},
]},
// === EXTRA YOUTH ===
{ctx:["youth"],cond:p=>ok1352(p,"seguito"),q:"Com'è gestire i social media quando sei così giovane e popolare?",a:[
  {tone:"diplomatico",txt:"Con attenzione e consapevolezza. I social sono una responsabilità importante.",ef:{m:3,p:6,t:3}},
  {tone:"diretto",txt:"Benissimo. Mi piace condividere il mio percorso. Ho tanti fan giovani.",ef:{m:5,p:8,t:-2}},
  {tone:"umile",txt:"Con parsimonia. Preferisco che il campo parli per me. Non sono un influencer.",ef:{m:2,p:5,t:5}},
]},
{ctx:["youth"],q:"Come gestisci la pressione di essere una giovane promessa?",a:[
  {tone:"diplomatico",txt:"Con la routine e il supporto delle persone care. Non mi lascio travolgere.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"Non mi pesa. Sono abituato alle aspettative. Le trasformo in carburante.",ef:{m:7,p:5,t:-3}},
  {tone:"umile",txt:"Non è sempre facile. Ma so che il lavoro e la pazienza pagano sempre.",ef:{m:3,p:4,t:7}},
]},
// === EXTRA FORM/MORALE ===
{ctx:["high_morale","win"],tutti2063:1,q:"Il morale è alle stelle. In che modo si traduce in campo?",a:[
  {tone:"diplomatico",txt:"In sicurezza e coraggio nelle scelte. Il morale alto aiuta il gioco.",ef:{m:7,p:5,t:5,f:3}},
  {tone:"diretto",txt:"Quando sono felice e motivato sono inarrestabile. Lo si vede dai risultati.",ef:{m:10,p:7,t:-3,f:4}},
  {tone:"umile",txt:"Gioco più libero. La leggerezza mentale è sottovalutata nel calcio moderno.",ef:{m:6,p:5,t:6,f:3}},
]},
{ctx:["low_morale","loss"],tutti2063:1,q:"Il periodo è complicato anche a livello personale. Come stai?",a:[
  {tone:"diplomatico",txt:"Ho i miei momenti come tutti. Ma il lavoro mi tiene ancorato alla realtà.",ef:{m:1,p:1,t:5}},
  {tone:"diretto",txt:"Non mi vedrete mai cedere. Le difficoltà mi rendono più forte. Sempre.",ef:{m:3,p:2,t:-2}},
  {tone:"umile",txt:"Non è un periodo facile, lo ammetto. Ma ho un supporto straordinario intorno.",ef:{m:2,p:2,t:6}},
]},
{ctx:["bad_form","loss"],tutti2063:1,q:"Non stai rendendo al tuo solito livello. Hai parlato con il mister?",a:[
  {tone:"diplomatico",txt:"Sì, abbiamo un dialogo aperto. Stiamo lavorando insieme per trovare la soluzione.",ef:{m:1,p:1,t:8}},
  {tone:"diretto",txt:"Non ne ho bisogno. So io come recuperare. È solo una questione di tempo.",ef:{m:3,p:1,t:-6}},
  {tone:"umile",txt:"Sì, e sono grato della sua pazienza. Lo ripagherò con le prestazioni.",ef:{m:1,p:2,t:9}},
]},
// === EXTRA PRO / SEASON ===
{ctx:["pro","season_start"],tutti2063:1,q:"Nuova stagione, nuovi obiettivi. Cosa prometti ai tifosi?",a:[
  {tone:"diplomatico",txt:"Impegno totale, sacrificio e la migliore versione di me stesso in campo.",ef:{m:6,p:8,t:6,f:3}},
  {tone:"diretto",txt:"Prometto gol, vittorie e grandi prestazioni. Questa sarà la mia stagione.",ef:{m:9,p:9,t:-3,f:4}},
  {tone:"umile",txt:"Di dare tutto ogni domenica. Non prometto titoli ma garantisco il massimo impegno.",ef:{m:5,p:8,t:7,f:3}},
]},
{ctx:["season_end","pro"],tutti2063:1,q:"Stagione finita. Hai raggiunto il tuo massimo quest'anno?",a:[
  {tone:"diplomatico",txt:"Mi sono avvicinato. Ma credo di avere ancora margini di crescita importanti.",ef:{m:5,p:5,t:5}},
  {tone:"diretto",txt:"Tra i miei migliori anni, sì. I dati lo confermano. Sono cresciuto tantissimo.",ef:{m:9,p:7,t:-3}},
  {tone:"umile",txt:"Non lo so. Forse no. Mi piace pensare che il meglio deve ancora venire.",ef:{m:4,p:5,t:7}},
]},
{ctx:["weekly"],q:"Come descrivi il tuo percorso da quando sei arrivato in questo club?",a:[
  {tone:"diplomatico",txt:"Un percorso di crescita costante. Il club e i compagni mi hanno aiutato molto.",ef:{m:5,p:5,t:7}},
  {tone:"diretto",txt:"Ho dimostrato il mio valore passo dopo passo. Ora sono un punto di riferimento.",ef:{m:8,p:6,t:-3}},
  {tone:"umile",txt:"Un cammino bellissimo, non sempre facile. Ogni ostacolo mi ha reso più forte.",ef:{m:4,p:5,t:8}},
]},
{ctx:["weekly"],q:"Cosa ti manca ancora per raggiungere la perfezione calcistica?",a:[
  {tone:"diplomatico",txt:"Non esiste la perfezione. Ma lavoro ogni giorno per avvicinarmi il più possibile.",ef:{m:4,p:3,t:6}},
  {tone:"diretto",txt:"Poco. Sono già ad un livello molto alto. La continuità è l'ultimo passo.",ef:{m:9,p:6,t:-4}},
  {tone:"umile",txt:"Molte cose. La mentalità, la tecnica in certi dettagli. Il calcio non finisce mai di insegnare.",ef:{m:3,p:3,t:8}},
]},
{ctx:["win"],cond:p=>ok1352(p,"giovane"),q:"Spesso calciatori giovani come te faticano a gestire i momenti di gloria. Come ci riesci?",a:[
  {tone:"diplomatico",txt:"Con il supporto dello staff e della famiglia. Non sono solo in questo percorso.",ef:{m:5,p:5,t:6}},
  {tone:"diretto",txt:"Non è un problema per me. Sono fatto per stare sotto i riflettori. Mi riesce naturale.",ef:{m:9,p:8,t:-4}},
  {tone:"umile",txt:"Cercando di restare me stesso. Quando smetti di lavorare sodo, perdi tutto.",ef:{m:4,p:5,t:8}},
]},
{ctx:["loss"],q:"Sconfitta che poteva essere evitata. Rimpianti?",a:[
  {tone:"diplomatico",txt:"Sempre qualcuno nei momenti difficili. Ma guardo avanti. Impariamo e andiamo.",ef:{m:-1,p:2,t:5}},
  {tone:"diretto",txt:"Sì, ho sbagliato una chance clamorosa. Me lo porterò dentro tutta la settimana.",ef:{m:-3,p:1,t:2}},
  {tone:"umile",txt:"Tanti. Ma i rimpianti non cambiano il risultato. Lavoriamo per non ripeterli.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["weekly"],cond:p=>ok1352(p,"grande"),q:"Come si affronta il peso delle aspettative in un grande club?",a:[
  {tone:"diplomatico",txt:"Con serietà e umiltà. Le aspettative alte significano che ti considerano forte.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"Bene. Adoro la pressione. Mi dà la spinta per dare il meglio ogni settimana.",ef:{m:7,p:5,t:-3}},
  {tone:"umile",txt:"Non sempre è facile. Ma il lavoro quotidiano è l'unica risposta alle aspettative.",ef:{m:3,p:4,t:7}},
]},
// === EXTRA PACK 3 (34 domande per raggiungere 200+) ===
{ctx:["win"],cond:(p,i)=>_primaCasa77(p,i),q:"Prima vittoria stagionale casalinga. Che sollievo?",a:[
  {tone:"diplomatico",txt:"Un grande sollievo per tutti. Sapevamo che sarebbe arrivata con il lavoro.",ef:{m:6,p:7,t:5}},
  {tone:"diretto",txt:"Ci aspettavamo solo questo. Siamo troppo forti per restare a lungo senza vincere.",ef:{m:9,p:7,t:-3}},
  {tone:"umile",txt:"Importantissima. Ci dà energia per la settimana. Ringrazio i tifosi per il supporto.",ef:{m:5,p:8,t:6}},
]},
{ctx:["win"],q:"Il vostro reparto avanzato è stato devastante oggi. Che feeling in campo?",a:[
  {tone:"diplomatico",txt:"Ci muovevamo in sincronia. Settimane di lavoro tattico che porta i frutti.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Inarrestabili. Quando siamo così in forma non ci ferma nessuno. Semplice.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"Feeling ottimo. Ma dipende da tutto il collettivo, non solo dall'attacco.",ef:{m:5,p:5,t:8}},
]},
{ctx:["win"],q:"Come spieghi la vostra solidità difensiva quest'anno?",a:[
  {tone:"diplomatico",txt:"Lavoro collettivo e schemi ben appresi. Difendiamo tutti, attaccanti compresi.",ef:{m:5,p:4,t:7}},
  {tone:"diretto",txt:"Difensori forti più un pressing alto micidiale. Io contribuisco dalla cima.",ef:{m:7,p:5,t:-2}},
  {tone:"umile",txt:"Il mister ha costruito un sistema difensivo eccellente. I difensori fanno miracoli.",ef:{m:4,p:4,t:8}},
]},
{ctx:["loss"],q:"Avete perso punti pesanti in questa gara. Come te lo spieghi?",a:[/* [7.120.0 audit narrativa] era «seconda volta di fila in casa» — sede+striscia non garantite dal ctx:loss → genericizzata */
  {tone:"diplomatico",txt:"Dobbiamo analizzare bene cosa non va. Non si possono perdere punti così.",ef:{m:-2,p:0,t:5}},
  {tone:"diretto",txt:"Non è solo colpa mia. C'è qualcosa che non funziona nel sistema. Va affrontato.",ef:{m:1,p:-2,t:-6}},
  {tone:"umile",txt:"Errori individuali e collettivi. Ne prendiamo atto e lavoriamo per uscirne.",ef:{m:-2,p:1,t:7}},
]},
{ctx:["loss"],q:"Primo tempo orribile. Come si rientra in campo così diversi nel secondo?",a:[
  {tone:"diplomatico",txt:"Le parole del mister all'intervallo. Sa sempre cosa dire nei momenti difficili.",ef:{m:0,p:2,t:9}},
  {tone:"diretto",txt:"Sono stato io a caricare i compagni. Leader si diventa in questi momenti.",ef:{m:4,p:3,t:-3}},
  {tone:"umile",txt:"Ci siamo parlati onestamente. Il gruppo ha risposto. Purtroppo non è bastato.",ef:{m:-1,p:2,t:6}},
]},
{ctx:["draw"],q:"Il mister sembra deluso del pareggio. Condividi la sua delusione?",a:[
  {tone:"diplomatico",txt:"Lo capisco. Volevamo di più. Ma facciamo fronte comune e guardiamo avanti.",ef:{m:0,p:2,t:7}},
  {tone:"diretto",txt:"Un po' sì. Ma si è battuto contro un avversario ostico. Non era semplice.",ef:{m:2,p:2,t:-2}},
  {tone:"umile",txt:"Completamente. Non era il risultato che volevamo. Avremmo dovuto fare di più.",ef:{m:-1,p:2,t:8}},
]},
{ctx:["weekly"],y:1,q:"Qual è il consiglio più prezioso che ti ha dato il tuo allenatore?",a:[
  {tone:"diplomatico",txt:"Di non smettere mai di imparare, anche dai più giovani. Saggio.",ef:{m:4,p:4,t:8}},
  {tone:"diretto",txt:"Di credere in me stesso senza limiti. Ha visto qualcosa in me che valorizza.",ef:{m:7,p:5,t:2}},
  {tone:"umile",txt:"Di restare umile nei momenti di gloria. Non lo dimentico mai.",ef:{m:4,p:4,t:9}},
]},
{ctx:["weekly"],q:"Come descrivi il rapporto con i tifosi avversari quando giochi fuori casa?",a:[
  {tone:"diplomatico",txt:"Rispetto e concentrazione. Ogni stadio ha la sua atmosfera. Mi adatto.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Mi motivano. Più fischiano, più voglio fare gol. È la benzina migliore.",ef:{m:7,p:4,t:-2}},
  {tone:"umile",txt:"I tifosi fanno parte del gioco. Cerco solo di rispettare il loro stadio.",ef:{m:3,p:3,t:5}},
]},
{ctx:["weekly"],q:"Hai mai visto qualcuno del club come un mentore nella tua carriera?",a:[
  {tone:"diplomatico",txt:"Ho avuto la fortuna di incontrare persone meravigliose. Non le dimenticherò mai.",ef:{m:5,p:5,t:7}},
  {tone:"diretto",txt:"Mi sono costruito da solo. Ma qualcuno ha creduto in me quando era difficile.",ef:{m:6,p:4,t:-1}},
  {tone:"umile",txt:"Sì, diversi. Il calcio è fatto di relazioni. Sono grato a chi mi ha guidato.",ef:{m:4,p:5,t:7}},
]},
{ctx:["weekly"],q:"Come gestisci le critiche dei tifosi sui social dopo una brutta prestazione?",a:[
  {tone:"diplomatico",txt:"Cerco di non leggere. Ma quando lo faccio prendo il costruttivo con spirito aperto.",ef:{m:2,p:2,t:3}},
  {tone:"diretto",txt:"Non le guardo. Chi critica non capisce quanto sia difficile giocare ad alto livello.",ef:{m:4,p:-2,t:-3}},
  {tone:"umile",txt:"Alcune critiche fanno male ma sono utili. Mi ricordano che devo fare meglio.",ef:{m:1,p:1,t:5}},
]},
{ctx:["weekly"],y:1,q:"Qual è la cosa che nessuno sa di te come giocatore?",a:[
  {tone:"diplomatico",txt:"Quanto lavoro fuori dal campo. La gente vede i 90 minuti, non le ore dietro.",ef:{m:5,p:6,t:5}},
  {tone:"diretto",txt:"Quanto studio l'avversario prima di ogni partita. Sono molto più preparato di quanto sembri.",ef:{m:7,p:5,t:-2}},
  {tone:"umile",txt:"Quante volte mi sono sentito inadeguato. La facciata è solo una parte della storia.",ef:{m:4,p:6,t:5}},
]},
{ctx:["season_start"],q:"La rosa è stata rinnovata. Ti senti favorito per un posto da titolare?",a:[
  {tone:"diplomatico",txt:"Sarà il mister a decidere. Mi allenerò al massimo per convincerlo.",ef:{m:4,p:3,t:7}},
  {tone:"diretto",txt:"Assolutamente sì. Ho qualità che pochi altri hanno. Il posto è mio.",ef:{m:8,p:5,t:-5}},
  {tone:"umile",txt:"Non do nulla per scontato. La competizione è sana. Devo guadagnarmelo ogni giorno.",ef:{m:3,p:3,t:8}},
]},
{ctx:["season_start"],q:"Cosa hai imparato dalla stagione scorsa che applicherai quest'anno?",a:[
  {tone:"diplomatico",txt:"Gestire meglio le energie nei momenti chiave. Continuità è la parola d'ordine.",ef:{m:5,p:4,t:6,f:2}},
  {tone:"diretto",txt:"Che posso fare ancora meglio. Non mi sono ancora espresso al 100%. Ora voglio.",ef:{m:8,p:5,t:-2,f:3}},
  {tone:"umile",txt:"A chiedere più aiuto quando ne ho bisogno. La squadra è la mia forza.",ef:{m:4,p:4,t:8,f:2}},
]},
{ctx:["season_end"],q:"Uno sguardo all'indietro: il momento più bello della stagione?",a:[
  {tone:"diplomatico",txt:"Il momento in cui ho visto la squadra combattere unita. Più di qualsiasi gol.",ef:{m:6,p:6,t:6}},
  {tone:"diretto",txt:"Il mio gol migliore. Quello che ha cambiato la partita più importante. Indimenticabile.",ef:{m:9,p:8,t:-3}},
  {tone:"umile",txt:"Quando un compagno mi ha ringraziato per averlo aiutato. Piccolo ma significativo.",ef:{m:5,p:6,t:8}},
]},
{ctx:["season_end"],q:"Il momento più doloroso di questa stagione?",a:[
  {tone:"diplomatico",txt:"Preferirei dimenticarlo. Ma fa parte del percorso. Ogni esperienza insegna.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Una sconfitta pesante che ancora brucio. Ma mi ha reso più forte per il futuro.",ef:{m:4,p:4,t:-2}},
  {tone:"umile",txt:"Quando ho deluso la squadra in un momento cruciale. Non lo dimenticherò.",ef:{m:2,p:3,t:6}},
]},
{ctx:["high_trust","win"],tutti2063:1,q:"Il mister ti schiera sempre. Come mantieni alta la concentrazione?",a:[
  {tone:"diplomatico",txt:"Trattando ogni allenamento come una partita. Non abbassi mai il livello.",ef:{m:5,p:4,t:8}},
  {tone:"diretto",txt:"Sono un professionista serio. La concentrazione è una mia caratteristica base.",ef:{m:8,p:5,t:-2}},
  {tone:"umile",txt:"Non è facile. Ma la fiducia del mister è una responsabilità che prendo seriamente.",ef:{m:4,p:4,t:9}},
]},
{ctx:["low_trust","weekly"],tutti2063:1,q:"Il mister ha detto che si aspetta di più da te. Come rispondi?",a:[
  {tone:"diplomatico",txt:"Accetto la sfida. Lavoro per dargli quello che si aspetta e di più.",ef:{m:1,p:2,t:7}},
  {tone:"diretto",txt:"Ha torto. Sto facendo il massimo possibile con le opportunità che mi dà.",ef:{m:3,p:1,t:-9}},
  {tone:"umile",txt:"Ha ragione. Non sono ancora al mio livello massimo. Me ne assumo la responsabilità.",ef:{m:0,p:2,t:9}},
]},
{ctx:["weekly","pro"],q:"Com'è la vita del calciatore professionista lontana dai riflettori?",a:[
  {tone:"diplomatico",txt:"Fatta di routine, sacrifici e lavoro. Ma è ciò che amo. Non cambierei nulla.",ef:{m:4,p:5,t:4}},
  {tone:"diretto",txt:"Impegnativa ma gratificante. Chi vuole fare questo mestiere deve accettarlo.",ef:{m:5,p:4,t:-1}},
  {tone:"umile",txt:"Molti momenti solitari, di fatica. Ma la passione copre tutto il resto.",ef:{m:4,p:5,t:5}},
]},
{ctx:["win","top_scorer"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1),/* [7.164.0 M5] «un altro gol» ⇒ hai segnato OGGI */q:"Un altro gol per te. Quanto è importante la testa in questi momenti?",a:[
  {tone:"diplomatico",txt:"Fondamentale. Il gol nasce nella mente prima che nei piedi. Ci lavoro.",ef:{m:6,p:6,t:5,f:2}},
  {tone:"diretto",txt:"Quando sono in zona gol non penso. Agisco d'istinto. È il mio superpotere.",ef:{m:10,p:8,t:-4,f:3}},
  {tone:"umile",txt:"La testa è tutto. Sto imparando a gestire la pressione sotto porta. Miglioro.",ef:{m:4,p:5,t:7,f:2}},
]},
{ctx:["weekly"],cond:p=>ok1352(p,"italia"),q:"Come definiresti il calcio italiano rispetto agli altri campionati?",a:[
  {tone:"diplomatico",txt:"Tattico, duro e appassionante. Ha caratteristiche uniche che lo rendono speciale.",ef:{m:3,p:4,t:3}},
  {tone:"diretto",txt:"Il più tattico del mondo. Chi sa giocare qui sa giocare ovunque. Sono pronto.",ef:{m:6,p:5,t:-2}},
  {tone:"umile",txt:"Un campionato che ti forma. Ogni dettaglio conta. Ho imparato moltissimo.",ef:{m:3,p:4,t:5}},
]},
{ctx:["weekly"],q:"Esiste una squadra con cui hai un conto in sospeso da sistemare?",a:[
  {tone:"diplomatico",txt:"Nel calcio ogni partita è una storia a sé. Non porto rancori da una stagione all'altra.",ef:{m:3,p:3,t:4}},
  {tone:"diretto",txt:"Qualcuna sì. Non faccio nomi ma so dove voglio fare bella figura la prossima volta.",ef:{m:6,p:5,t:-3}},
  {tone:"umile",txt:"Non credo nei conti in sospeso. Ogni partita è nuova. Guardo avanti.",ef:{m:3,p:3,t:5}},
]},
{ctx:["weekly"],y:1,q:"Quali aspetti della tua personalità ti aiutano di più in campo?",a:[
  {tone:"diplomatico",txt:"La determinazione e la capacità di adattarmi alle situazioni. Non mi arrendo.",ef:{m:5,p:4,t:5}},
  {tone:"diretto",txt:"Il sangue freddo e la sicurezza nei miei mezzi. Non mi faccio mai intimorire.",ef:{m:8,p:5,t:-3}},
  {tone:"umile",txt:"La pazienza e la voglia di imparare. Non ho mai pensato di sapere già tutto.",ef:{m:4,p:4,t:7}},
]},
{ctx:["win"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.goals||0)>=1&&((v.matchResult.homeScore||0)-(v.matchResult.awayScore||0))*((v.isHome===false&&typeof window!=='undefined'&&window.__CPM_NO_G940)?-1:1)===1),/* [7.178.0 RC-7] «gol del 90» ⇒ hai segnato E vittoria di misura */q:"Hai appena segnato il gol decisivo nel finale. Come ti senti?",a:[
  {tone:"diplomatico",txt:"Incredibile emozione. Momenti come questi rendono tutti i sacrifici degni.",ef:{m:10,p:10,t:6,f:4}},
  {tone:"diretto",txt:"Sapevo che sarebbe venuto. Nei finali di partita sono il più freddo di tutti.",ef:{m:12,p:10,t:-4,f:5}},
  {tone:"umile",txt:"Che bello. È per i tifosi che non mollavano. Dedico questo gol a loro.",ef:{m:8,p:11,t:7,f:4}},
]},
{ctx:["loss"],cond:(p,v)=>!!(v&&v.matchResult&&(v.matchResult.redCard||v.matchResult.sentOff)),/* [7.178.0 RC-8] «in 10» ⇒ espulsione VERA */q:"Avete giocato in 10 per buona parte della partita. Morale comunque?",a:[
  {tone:"diplomatico",txt:"Alto. Abbiamo lottato con il coltello tra i denti. La reazione è stata grande.",ef:{m:2,p:3,t:5}},
  {tone:"diretto",txt:"In 10 non si può vincere contro certi avversari. Ma abbiamo dimostrato carattere.",ef:{m:3,p:3,t:-2}},
  {tone:"umile",txt:"Dobbiamo imparare a non metterci in situazioni così difficili. Disciplina.",ef:{m:0,p:2,t:6}},
]},
{ctx:["weekly"],y:1,q:"Se potessi rinascere, sceglieresti ancora il calcio?",a:[
  {tone:"diplomatico",txt:"Senza dubbio. È la mia vita, la mia passione. Non riesco a immaginarmi altrove.",ef:{m:6,p:6,t:4}},
  {tone:"diretto",txt:"Sì, ma avrei iniziato prima. Il tempo è la risorsa più preziosa per un atleta.",ef:{m:7,p:5,t:-1}},
  {tone:"umile",txt:"Credo di sì. Ma farei alcune scelte diversamente. Il senno di poi è facile.",ef:{m:5,p:5,t:4}},
]},
{ctx:["win"],q:"Cosa provi quando vedi i bambini con la tua maglia sugli spalti?",a:[
  {tone:"diplomatico",txt:"Enorme responsabilità e orgoglio. Sono esempi per loro. Non posso deludere.",ef:{m:6,p:9,t:5}},
  {tone:"diretto",txt:"Un'emozione pura. Significa che il mio lavoro arriva alla prossima generazione.",ef:{m:8,p:9,t:-1}},
  {tone:"umile",txt:"Mi commuove ogni volta. Ricordo quando ero io quel bambino. È un cerchio magico.",ef:{m:6,p:10,t:5}},
]},
{ctx:["loss"],q:"Come parleresti con un giovane compagno che è giù dopo questa sconfitta?",a:[
  {tone:"diplomatico",txt:"Gli direi che fa parte del percorso. Le sconfitte insegnano più delle vittorie.",ef:{m:1,p:3,t:6}},
  {tone:"diretto",txt:"Gli direi di arrabbiarsi, canalizzare quella rabbia e tornare più forte.",ef:{m:3,p:2,t:-1}},
  {tone:"umile",txt:"Che ci sono passato anch'io. E che il carattere si forma in questi momenti.",ef:{m:2,p:3,t:6}},
]},
{ctx:["weekly"],q:"Qual è la dote tecnica che ti distingue dagli altri nel tuo ruolo?",a:[
  {tone:"diplomatico",txt:"La lettura del gioco. Capire prima degli altri dove andrà il pallone.",ef:{m:5,p:5,t:5}},
  {tone:"diretto",txt:"La qualità in zona decisiva. Quando conta, sono affidabile. Sempre.",ef:{m:9,p:7,t:-4}},
  {tone:"umile",txt:"Non saprei. Forse la disponibilità a fare lavoro sporco quando serve.",ef:{m:3,p:4,t:8}},
]},
{ctx:["weekly"],q:"Come ti senti quando il club fa un grande acquisto nel tuo ruolo?",a:[
  {tone:"diplomatico",txt:"La concorrenza è sana. Ogni buon giocatore in rosa eleva il livello di tutti.",ef:{m:2,p:3,t:5}},
  {tone:"diretto",txt:"Mi stimola. Nessuno mi sposta. Sono io il titolare e lo dimostrerò.",ef:{m:7,p:4,t:-5}},
  {tone:"umile",txt:"Mi fa riflettere. Devo migliorare per restare competitivo. Accetto la sfida.",ef:{m:2,p:3,t:7}},
]},
{ctx:["high_popularity","win"],cond:p=>(typeof window!=="undefined"&&window.__CPM_NO_G2061)||(()=>{const g=p.goals||0,h=(p.history||[]).filter(x=>x&&x.season!==(p.season||1));return g>=5&&h.every(x=>(x.goals||0)<=g);})(),/* [giro 2061] MISURATO: a 35 anni, in rotazione, 10 gol (meno di 4 stagioni prima) rispondeva «Sì, è la mia stagione migliore». Ora solo se i gol della stagione sono il meglio della carriera */q:"Il pubblico impazzisce per te. È la tua stagione migliore?",a:[
  {tone:"diplomatico",txt:"Sto dando tutto. Se la gente è felice, sono felice anch'io. Grazie a loro.",ef:{m:7,p:10,t:5}},
  {tone:"diretto",txt:"Sì, è la mia stagione migliore. E posso fare ancora meglio. La vetta è vicina.",ef:{m:11,p:10,t:-4}},
  {tone:"umile",txt:"Spero di sì. Ma ci sono ancora molte partite. Non mi fermo finché c'è da lavorare.",ef:{m:6,p:10,t:6}},
]},
{ctx:["weekly"],y:1,q:"Qual è il ruolo del divertimento nel calcio ad alto livello?",a:[
  {tone:"diplomatico",txt:"Fondamentale. Se non ti diverti non esprimi il meglio. È la base di tutto.",ef:{m:5,p:5,t:4}},
  {tone:"diretto",txt:"Quando vinco mi diverto. La vittoria è il divertimento massimo per me.",ef:{m:7,p:5,t:-2}},
  {tone:"umile",txt:"Cerco di non perderlo mai. Quando il calcio smette di essere gioia, c'è qualcosa che non va.",ef:{m:5,p:5,t:5}},
]},
{ctx:["u18","youth"],q:"Come ti senti a giocare contro giocatori più grandi e fisici di te?",a:[
  {tone:"diplomatico",txt:"È una sfida che mi aiuta a crescere. Il fisico lo costruisco col tempo.",ef:{m:4,p:4,t:6}},
  {tone:"diretto",txt:"La tecnica batte la fisicità. Ho dimostrato che posso reggere con chiunque.",ef:{m:8,p:5,t:-3}},
  {tone:"umile",txt:"Non è sempre facile. Ma mi piace sfidare me stesso in situazioni scomode.",ef:{m:3,p:4,t:7}},
]},
{ctx:["weekly"],q:"C'è qualcosa che cambieresti nel modo in cui i media coprono il calcio?",a:[
  {tone:"diplomatico",txt:"Più rispetto per il lavoro quotidiano che non si vede. Non solo i risultati.",ef:{m:4,p:4,t:3}},
  {tone:"diretto",txt:"Meno gossip e più analisi tecnica. I giocatori non sono personaggi da reality.",ef:{m:5,p:3,t:-2}},
  {tone:"umile",txt:"Non mi permetto. I media fanno il loro lavoro. Spero solo in rispetto reciproco.",ef:{m:3,p:3,t:5}},
]},
{ctx:["win","season_end"],tutti2063:1,q:"Stagione straordinaria per te. Cosa ti rimane di questo percorso?",a:[
  {tone:"diplomatico",txt:"La crescita umana oltre che tecnica. Ho imparato tantissimo da ogni persona incontrata.",ef:{m:7,p:7,t:6}},
  {tone:"diretto",txt:"Numeri, prestazioni e la conferma che sono tra i migliori. È tangibile.",ef:{m:10,p:8,t:-4}},
  {tone:"umile",txt:"L'umiltà di sapere che il meglio deve ancora venire. Non mi accontento.",ef:{m:5,p:6,t:8}},
]},
{ctx:["weekly"],y:1,q:"Qual è la partita dei sogni che ti piacerebbe giocare un giorno?",a:[
  {tone:"diplomatico",txt:"Qualsiasi finale di coppa importante. Il calcio ai massimi livelli, con la squadra.",ef:{m:5,p:6,t:4}},
  {tone:"diretto",txt:"Una finale europea. Da protagonista assoluto. Con gol decisivo. È il mio sogno.",ef:{m:9,p:8,t:-3}},
  {tone:"umile",txt:"Non mi pongo limiti ma neanche aspettative eccessive. Il prossimo match è già il sogno.",ef:{m:4,p:5,t:6}},
]},
// === Sprint D3 — CONFERENZA STAMPA PRE-PARTITA (ctx:["prematch"]) ===
{ctx:["prematch"],q:"Questa è la partita più importante della stagione. Come vi presentate all'appuntamento?",a:[
  {tone:"diplomatico",txt:"Siamo pronti. Rispettiamo l'avversario ma crediamo nei nostri mezzi.",ef:{m:4,t:2,p:2}},
  {tone:"diretto",txt:"Veniamo per vincere. Non ho altro da aggiungere, il resto si fa in campo.",ef:{m:6,t:-2,p:5,f:1}},
  {tone:"umile",txt:"Sarà durissima, ma daremo tutto fino al fischio finale. Conta lo spirito.",ef:{m:3,t:3,p:1}},
]},
{ctx:["prematch"],q:"Il mister ti ha chiesto qualcosa di particolare in vista di questa sfida?",a:[
  {tone:"diplomatico",txt:"Mi ha chiesto equilibrio e concentrazione. Seguirò le sue indicazioni alla lettera.",ef:{m:3,t:4,p:1}},
  {tone:"diretto",txt:"Mi ha dato carta bianca. Sa che nelle partite vere faccio la differenza.",ef:{m:5,t:-3,p:4}},
  {tone:"umile",txt:"Mi ha solo ricordato di restare umile e lavorare per la squadra. Ha ragione.",ef:{m:2,t:5,p:1,f:1}},
]},
{ctx:["prematch"],q:"In che condizione di forma arrivi a questo big match?",a:[
  {tone:"diplomatico",txt:"Sto bene. Mi sento dentro la partita e pronto a dare il mio contributo.",ef:{m:3,t:2,f:2}},
  {tone:"diretto",txt:"Mai stato così in forma. Oggi gli avversari faranno fatica a starmi dietro.",ef:{m:6,t:-2,p:5,f:2}},
  {tone:"umile",txt:"Bene, ma la forma vera la dimostri in campo. Parlo dopo i novanta minuti.",ef:{m:2,t:3,f:1}},
]},
{ctx:["prematch"],q:"Avete studiato a fondo l'avversario? Cosa temete di più di loro?",a:[
  {tone:"diplomatico",txt:"È una squadra forte e organizzata. Li rispettiamo e li abbiamo preparati bene.",ef:{m:3,t:3,p:2}},
  {tone:"diretto",txt:"Non temiamo nessuno. Se giochiamo da squadra, non hanno scampo.",ef:{m:5,t:-2,p:4,f:1}},
  {tone:"umile",txt:"Hanno qualità in ogni reparto. Servirà la partita perfetta per batterli.",ef:{m:2,t:4,p:1}},
]},
{ctx:["prematch"],q:"I tifosi si aspettano molto da questa gara. Senti la loro pressione?",a:[
  {tone:"diplomatico",txt:"È un onore avere il loro sostegno. La pressione è uno stimolo, non un peso.",ef:{m:4,t:2,p:3}},
  {tone:"diretto",txt:"La pressione mi carica. Più ci credono, più mi esalto in campo.",ef:{m:6,t:-1,p:5,f:1}},
  {tone:"umile",txt:"I tifosi meritano rispetto e impegno. Cercheremo di renderli orgogliosi.",ef:{m:3,t:3,p:2}},
]},
{ctx:["prematch"],q:"Una vittoria oggi può cambiare la stagione. Quanto pesa nei vostri obiettivi?",a:[
  {tone:"diplomatico",txt:"Pesa tanto, ma resta una partita. Pensiamo a questi tre punti, poi al resto.",ef:{m:3,t:3,p:1}},
  {tone:"diretto",txt:"È uno snodo decisivo e lo vinceremo. I nostri obiettivi passano da qui.",ef:{m:6,t:-2,p:5,f:1}},
  {tone:"umile",txt:"Un passo importante, niente di più. La stagione è lunga, restiamo coi piedi a terra.",ef:{m:2,t:4,p:1}},
]},
{ctx:["prematch"],cond:(p,c)=>!!(c&&c.derby)&&(p.proStatus||"u18")==="pro"/* [7.999.113 PO-192] solo in un derby vero e tra i professionisti: «bolgia» e «serate» in Primavera non stanno in piedi */,q:"È una sfida sentitissima, quasi un derby. Che atmosfera vi aspettate?",a:[
  {tone:"diplomatico",txt:"Atmosfera da grande calcio. La vivremo con passione e massimo rispetto.",ef:{m:4,t:2,p:3}},
  {tone:"diretto",txt:"Sarà una bolgia e noi adoriamo queste serate. È qui che si diventa grandi.",ef:{m:7,t:-2,p:6,f:2}},
  {tone:"umile",txt:"Sfide così non si spiegano, si giocano. Servirà testa fredda e cuore caldo.",ef:{m:3,t:3,p:2}},
]},
{ctx:["prematch"],q:"Che ruolo ti aspetti di avere oggi nell'economia della partita?",a:[
  {tone:"diplomatico",txt:"Quello che mi chiede il mister. Mi metto al servizio del gruppo, sempre.",ef:{m:3,t:4,p:1}},
  {tone:"diretto",txt:"Da protagonista. In queste partite voglio la palla e voglio decidere io.",ef:{m:6,t:-3,p:5,f:1}},
  {tone:"umile",txt:"Quello dell'umile lavoratore. Se serve correre per i compagni, lo farò.",ef:{m:2,t:5,p:1,f:1}},
]},
];
// Sprint 15 — pick interview question based on player context
const _recentInterviewQs=[];
function pickInterviewByCtx(p,matchResult=null,escludi183=null){/* [giro 183] escludi183 = memoria della stagione (Set di hash): con la memoria non si ripete mai, a catalogo esaurito torna null */
  const ctx=new Set(["weekly"]);
  if(matchResult){ctx.add(matchResult.won?"win":matchResult.drew?"draw":"loss");}
  if((p.form||70)>=75)ctx.add("good_form");
  if((p.form||70)<50)ctx.add("bad_form");
  if((p.morale||70)>=80)ctx.add("high_morale");
  if((p.morale||70)<50)ctx.add("low_morale");
  if((p.contract?.weeksLeft||99)<=8)ctx.add("contract");
  if((p.week||1)<=5)ctx.add("season_start");
  if((p.week||1)>33)ctx.add("season_end");
  if((p.age||18)<21)ctx.add("youth");
  if((p.age||18)>29)ctx.add("veteran");
  if((p.proStatus||"u18")==="u18")ctx.add("u18");
  if((p.proStatus||"u18")==="pro")ctx.add("pro");
  if((p.coachTrust||60)>=80)ctx.add("high_trust");
  if((p.coachTrust||60)<40)ctx.add("low_trust");
  if((p.popularity||20)>=75)ctx.add("high_popularity");
  if(((typeof leagueGoalsOf==="function")?leagueGoalsOf(p):(p.goals||0))>=8)ctx.add("top_scorer");/* [7.161.0 M5] gol di LEGA (non tutte le competizioni) e soglia da vero bomber */
  // [7.1.3 collaudo PO «non era una partita in trasferta! tutto deve avere un senso ed una logica»] alcune domande
  //   presuppongono il LUOGO (casa/trasferta): vanno servite solo quando combacia col match reale. `isHome` arriva
  //   dal risultato (LiveMatch → onMatchEnd.isHome); null nelle interviste settimanali (nessuna partita → le domande
  //   venue-specific hanno ctx post-gara e restano comunque escluse). La cond riceve ora anche l'info di contesto.
  const _venueInfo={isHome:(matchResult&&typeof matchResult.isHome==="boolean")?matchResult.isHome:null,matchResult};
  /* [7.455.0 collaudo PO, quarta segnalazione «un po' presto e fuori luogo la domanda»] LA REGOLA E'
     INVERTITA: non si elenca piu' cosa VIETARE a un ragazzo, si dichiara cosa ha SENSO chiedergli.
     Filtrare domanda per domanda non ha funzionato due volte di fila — «voci di mercato» presa, «un
     mentore nella carriera» sfuggita — perche' delle 65 domande settimanali la maggioranza da' per
     scontato un passato professionistico («la partita piu' bella della sua CARRIERA finora», «cosa
     l'ha sorpresa del calcio professionistico rispetto al giovanile», «il peso delle aspettative in un
     GRANDE CLUB», «com'e' la vita del calciatore professionista»). Ogni setaccio nuovo ne lascia
     passare una. Ora le domande adatte al settore giovanile portano `y:1` e a un u18 si servono SOLO
     quelle: una domanda scritta domani e' esclusa PER DIFETTO finche' qualcuno non la dichiara adatta —
     il caso non previsto cade dalla parte sicura. */
  const _u18Q455=(p.proStatus||"u18")!=="pro";
  /* [giro 2063 · PO-2290] MISURATO (carriera vera da veterano, 4 stagioni): «Nuova stagione, nuovi obiettivi» alla settimana 31 della
     S3. Il contesto di una domanda vale se ne basta UNO (some): ["pro","season_start"] usciva a ogni settimana per un professionista, e cosi'
     «Stagione straordinaria per te» dopo una vittoria qualsiasi, «Il mister ti schiera sempre» a una riserva che vince, «Il mister ha detto
     che si aspetta di piu'» a chiunque. Le domande marcate tutti2063 chiedono TUTTI i loro contesti. Rosso __CPM_NO_G2063. */
  const _tutti2063=!(typeof window!=="undefined"&&window.__CPM_NO_G2063);
  const pool=INTERVIEW_QS.filter(q=>((_tutti2063&&q.tutti2063)?q.ctx.every(c=>ctx.has(c)):q.ctx.some(c=>ctx.has(c)))&&(!_u18Q455||q.y===1)&&(!q.cond||(function(){try{return q.cond(p,_venueInfo);}catch(e){return false;}})()));/* [6.97.0 collaudo PO «eviterei di parlare di Nazionale a un OVR basso in B — tutto deve avere una logica»] le domande possono dichiarare una cond di pertinenza */
  if(!_noG2850()){const P2850=pool.filter(q=>!temaChiusoSett2850(q,p));if(P2850.length&&P2850.length<pool.length){pool.length=0;P2850.forEach(x=>pool.push(x));}}/* [giro 2850] niente storie chiuse dal verdetto di oggi */
  const fresh=pool.filter(q=>!_recentInterviewQs.includes(q.q));
  if(!matchResult&&campionatoNonIniziato1024(p)){const P0=pool.filter(senzaPassato1024);if(P0.length){pool.length=0;P0.forEach(x=>pool.push(x));fresh.length=0;pool.filter(q=>!_recentInterviewQs.includes(q.q)).forEach(x=>fresh.push(x));}}/* [giro 1024] */
  if(escludi183){const f2=nuove4078(pool.filter(q=>!escludi183.has(hIv183(q))),p);if(!f2||!f2.length)return null;/* [giro 4078] prima le mai fatte in carriera */const f3=f2.filter(q=>!_recentInterviewQs.includes(q.q));const ch=(f3.length?f3:f2)[Math.floor(Math.random()*(f3.length||f2.length))];_recentInterviewQs.push(ch.q);if(_recentInterviewQs.length>10)_recentInterviewQs.shift();return{q:ch,paper:NEWSPAPERS[Math.floor(Math.random()*NEWSPAPERS.length)]};}
  const chosen=(fresh.length?fresh:pool.length?pool:INTERVIEW_QS)[Math.floor(Math.random()*((fresh.length||pool.length)||INTERVIEW_QS.length))];
  _recentInterviewQs.push(chosen.q);
  if(_recentInterviewQs.length>10)_recentInterviewQs.shift();
  const paper=NEWSPAPERS[Math.floor(Math.random()*NEWSPAPERS.length)];
  return{q:chosen,paper};
}
/* [giro 183 · PO-375, decisione PO «Meno e più varie»] il PO: «le interviste non pensi che siano troppe? non vorrei che
   annoiassero il player, alla lunga sono sempre le stesse cose da dire». Misurato prima (tests/visual/interviste-183.mjs,
   una stagione di Primavera e una da professionista): intervista dopo OGNI partita, la stessa domanda tornava piu' volte
   nella stessa stagione (il ricordo era di 10 domande e spariva al ricaricamento), e la domanda poteva non parlare
   della partita giocata. Ora tre regole:
   1) l'intervista post partita esce solo dopo una partita CON POSTA (la regola posta165 di src/08: coppe, Nazionale,
      derby, ex club, rivale, classifica, traguardi, rientro…) o dopo una tripletta; le altre partite hanno un'intervista
      «a sorpresa» UNA SU OTTO, seedata su nome+stagione+settimana+avversario (nessun Math.random);
   2) la domanda parla dei FATTI veri: il tuo gol / doppietta / tripletta / assist / espulsione, il voto, la rimonta, il
      derby, il rivale, l'ex club, la classifica, il traguardo, il rientro. Prima si cerca fra le domande dei fatti della
      posta, poi fra quelle della tua partita, solo alla fine fra quelle del risultato;
   3) MAI la stessa domanda nella stessa stagione: la memoria vive nel salvataggio (player.ivMem183 {s:stagione,h:[hash]})
      e vale anche per le interviste della settimana e per la conferenza pre-partita. A catalogo esaurito non si
      ripete: l'intervista salta.
   Rosso __CPM_NO_G183 = il comportamento di prima (sempre, scelta col solo ricordo delle ultime 10). Guardiano
   tests/visual/interviste-183.mjs. Rigori sbagliati ed errori dell'eroe non sono nel risultato registrato della partita:
   non si possono chiedere senza toccare LiveMatch (fuori ambito, nel rapporto). */
const _g183=()=>!(typeof window!=='undefined'&&window.__CPM_NO_G183);
const IV_FATTI183=[
/* --- la posta: derby --- */
{ctx:["f_derby"],r:["win"],y:1,q:"Il derby è vostro. Cosa significa vincere una partita così davanti alla vostra gente?",a:[
  {tone:"diplomatico",txt:"È la vittoria dei tifosi prima che nostra. Questa settimana la città è un po' più nostra.",ef:{m:6,p:6,t:4}},
  {tone:"diretto",txt:"Significa tutto. Queste sono le partite per cui ti alleni da bambino.",ef:{m:9,p:8,t:-2}},
  {tone:"umile",txt:"Una gioia enorme, ma domani si torna a lavorare. Il campionato è lungo.",ef:{m:4,p:3,t:7}},
]},
{ctx:["f_derby"],r:["loss"],y:1,q:"Il derby perso brucia più di ogni altra sconfitta. Cosa dici ai tifosi?",a:[
  {tone:"diplomatico",txt:"Chiediamo scusa. Sappiamo cosa vale per loro, e la prossima volta dovremo dare di più.",ef:{m:-2,p:4,t:5}},
  {tone:"diretto",txt:"Che non doveva succedere. Ci siamo fatti trovare molli e loro ne hanno approfittato.",ef:{m:-4,p:3,t:-3}},
  {tone:"umile",txt:"Che fa male anche a me. Me la porto dietro tutta la settimana, è giusto così.",ef:{m:-3,p:2,t:6}},
]},
{ctx:["f_derby"],r:["draw"],y:1,q:"Derby finito in parità: è un punto che vale qualcosa o un'occasione persa?",a:[
  {tone:"diplomatico",txt:"Nel derby non si perde mai niente se si lotta così. Lo prendiamo e andiamo avanti.",ef:{m:2,p:3,t:5}},
  {tone:"diretto",txt:"Un'occasione persa. Avevamo la partita in mano e non l'abbiamo chiusa.",ef:{m:-1,p:4,t:-2}},
  {tone:"umile",txt:"Un punto sudato. Il derby è sempre una partita a sé, rispettiamo l'avversario.",ef:{m:2,p:2,t:6}},
]},
/* --- la posta: rivale, ex club --- */
{ctx:["f_rivale"],y:1,r211:["win","draw"],q:"Di fronte c'era il tuo rivale di sempre. Quanto conta vincere anche il duello personale?",a:[
  {tone:"diplomatico",txt:"C'è rispetto. Lui spinge me e io spingo lui: è così che si cresce.",ef:{m:4,p:4,t:5}},
  {tone:"diretto",txt:"Conta, inutile negarlo. Oggi volevo dimostrare chi è il più forte.",ef:{m:8,p:7,t:-3}},
  {tone:"umile",txt:"Conta la squadra. I confronti personali li lascio ai giornali, con rispetto.",ef:{m:3,p:2,t:7}},
]},
{ctx:["f_rivale"],r:["loss"],y:1,q:"Il tuo rivale oggi ha avuto la meglio. Ti brucia?",a:[
  {tone:"diplomatico",txt:"Gli faccio i complimenti, oggi è stato più bravo. Ci rivedremo.",ef:{m:-1,p:4,t:5}},
  {tone:"diretto",txt:"Mi brucia, sì. E la prossima volta voglio essere io a sorridere.",ef:{m:-2,p:5,t:-2}},
  {tone:"umile",txt:"Mi insegna qualcosa. Guardo cosa ha fatto meglio e lavoro su quello.",ef:{m:1,p:2,t:7}},
]},
{ctx:["f_ex"],y:1,r211:["win","draw"],q:"Oggi hai ritrovato il tuo ex club. Che effetto fa giocare contro chi ti conosce così bene?",a:[
  {tone:"diplomatico",txt:"Un effetto strano. Ho ancora tanti amici lì, ma in campo ognuno fa il suo.",ef:{m:4,p:5,t:5}},
  {tone:"diretto",txt:"Volevo far vedere cosa si sono persi. E credo di esserci riuscito.",ef:{m:7,p:8,t:-3}},
  {tone:"umile",txt:"Solo gratitudine. Una parte di quello che sono la devo a loro.",ef:{m:3,p:4,t:6}},
]},
{ctx:["f_ex"],c:"f_gol",y:1,q:"Hai segnato al tuo ex club. Perché hai scelto di esultare così?",a:[
  {tone:"diplomatico",txt:"Per rispetto ho esultato poco. Lì sono cresciuto, non lo dimentico.",ef:{m:4,p:6,t:5}},
  {tone:"diretto",txt:"Il gol è gol. Oggi indosso questa maglia e la festeggio come voglio.",ef:{m:7,p:7,t:-3}},
  {tone:"umile",txt:"Mi è venuto così, senza pensarci. Un pensiero ai miei vecchi compagni c'è.",ef:{m:3,p:4,t:5}},
]},
/* --- la posta: classifica --- */
{ctx:["f_vertice"],r:["win"],q:"Vittoria contro una delle prime della classe. Adesso dove può arrivare questa squadra?",a:[
  {tone:"diplomatico",txt:"Partita dopo partita. Oggi abbiamo dimostrato di poter stare lassù.",ef:{m:6,p:5,t:5}},
  {tone:"diretto",txt:"Fino in fondo. Non ci nascondiamo più: vogliamo stare in alto.",ef:{m:9,p:8,t:-3}},
  {tone:"umile",txt:"Non facciamo voli. Tre punti pesanti, ma la classifica si guarda a maggio.",ef:{m:4,p:3,t:8}},
]},
{ctx:["f_vertice"],r:["loss","draw"],q:"Contro le big della classifica non è arrivata la vittoria. Cosa manca per fare il salto?",a:[
  {tone:"diplomatico",txt:"Poco. Siamo vicini, serve un pizzico di cattiveria in più negli ultimi metri.",ef:{m:1,p:3,t:5}},
  {tone:"diretto",txt:"Manca il coraggio di giocarcela fino in fondo. Oggi ci siamo accontentati.",ef:{m:-2,p:4,t:-3}},
  {tone:"umile",txt:"Esperienza. Queste partite ci insegnano dove dobbiamo migliorare.",ef:{m:1,p:2,t:7}},
]},
{ctx:["f_titolo"],q:"Siamo alla volata per il titolo. Si dorme la notte in queste settimane?",a:[
  {tone:"diplomatico",txt:"Si dorme, sì. Siamo concentrati e il gruppo è sereno: è la nostra forza.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Poco, ma va bene così. Questa è la parte della stagione che sogno da agosto.",ef:{m:8,p:7,t:-2}},
  {tone:"umile",txt:"Penso solo alla prossima partita. Guardare troppo avanti non serve a nessuno.",ef:{m:3,p:3,t:8}},
]},
{ctx:["f_titolo_vinto"],t2850:1,y:1,q:"Siete campioni. Cosa si prova in questo momento?",a:[
  {tone:"diplomatico",txt:"Una gioia enorme, di tutti: del gruppo, dello staff, dei tifosi. Questo titolo è di chi ci ha creduto dal primo giorno.",ef:{m:9,p:7,t:6}},
  {tone:"diretto",txt:"È il motivo per cui giochiamo a calcio. Lo abbiamo voluto, e adesso ce lo godiamo tutto.",ef:{m:10,p:9,t:-2}},
  {tone:"umile",txt:"Faccio fatica a crederci. Ringrazio i compagni: senza di loro non sarei qui.",ef:{m:7,p:5,t:9}},
]},
{ctx:["f_titolo_vinto"],t2850:1,y:1,q:"Il titolo è matematico. A chi dedichi questa stagione?",a:[
  {tone:"diplomatico",txt:"Alla società e allo spogliatoio: abbiamo costruito tutto insieme, mattone dopo mattone.",ef:{m:8,p:6,t:6}},
  {tone:"diretto",txt:"A me stesso e a chi diceva che non ce l'avremmo fatta. Oggi risponde il campo.",ef:{m:10,p:9,t:-3}},
  {tone:"umile",txt:"Alla mia famiglia e ai tifosi, che non ci hanno mai lasciati soli.",ef:{m:7,p:5,t:9}},
]},
{ctx:["f_titolo_vinto"],t2850:1,y:1,q:"Stanotte la città è in piazza. Come si festeggia un campionato così?",a:[
  {tone:"diplomatico",txt:"Con calma e con tutti: la festa è dei tifosi quanto nostra. Poi si torna a lavorare.",ef:{m:8,p:6,t:6}},
  {tone:"diretto",txt:"Alla grande! Ce lo siamo meritato: stasera nessuno ci ferma.",ef:{m:10,p:9,t:-3}},
  {tone:"umile",txt:"Insieme a loro, in mezzo alla gente. È il momento più bello e voglio viverlo senza fretta.",ef:{m:7,p:5,t:8}},
]},
{ctx:["f_salvo"],t2850:1,y:1,q:"La salvezza è matematica. Quanto pesa questo traguardo?",a:[
  {tone:"diplomatico",txt:"Pesa molto: ci toglie un peso enorme e ci permette di chiudere la stagione con serenità.",ef:{m:7,p:5,t:6}},
  {tone:"diretto",txt:"Pesa tantissimo. Abbiamo sofferto, ma questa squadra ha dimostrato di meritare la categoria.",ef:{m:8,p:7,t:-1}},
  {tone:"umile",txt:"È il minimo da cui ripartire. Ringrazio tutti: ora costruiamo qualcosa di migliore.",ef:{m:6,p:4,t:8}},
]},
{ctx:["f_retro"],t2850:1,y:1,q:"La retrocessione è matematica. Cosa dici ai tifosi?",a:[
  {tone:"diplomatico",txt:"Che chiediamo scusa e che da qui si riparte uniti. Se resta un solo tifoso con noi, andiamo avanti.",ef:{m:-4,p:2,t:5}},
  {tone:"diretto",txt:"Che è colpa di tutti noi, io compreso. Non cerchiamo scuse: serve un riscatto vero.",ef:{m:-6,p:3,t:-3}},
  {tone:"umile",txt:"Solo scusa. Meritavano di più e non siamo stati all'altezza.",ef:{m:-5,p:1,t:7}},
]},
{ctx:["f_salvezza"],r:["win"],y:1,q:"Tre punti pesantissimi nella lotta per non retrocedere. Liberazione?",a:[
  {tone:"diplomatico",txt:"Respiriamo un po', ma non è finita. Restiamo uniti fino all'ultima giornata.",ef:{m:6,p:4,t:6}},
  {tone:"diretto",txt:"Liberazione, sì. Questa squadra vale molto più della sua classifica.",ef:{m:8,p:6,t:-1}},
  {tone:"umile",txt:"Un passo. Ne servono altri, e ce li dobbiamo sudare tutti.",ef:{m:4,p:3,t:8}},
]},
{ctx:["f_salvezza"],r:["loss","draw"],y:1,q:"La zona calda si avvicina. Hai paura di retrocedere?",a:[
  {tone:"diplomatico",txt:"Paura no, responsabilità sì. Abbiamo le qualità per uscirne.",ef:{m:1,p:3,t:6}},
  {tone:"diretto",txt:"Chi dice di non avere paura mente. Ma la paura va trasformata in rabbia.",ef:{m:-1,p:5,t:-1}},
  {tone:"umile",txt:"Penso solo a lavorare di più. Le chiacchiere non ci tirano fuori.",ef:{m:1,p:2,t:8}},
]},
/* [PO-394] la lotta salvezza in sala stampa: domande tese, tifosi e spogliatoio sotto pressione */
{ctx:["f_salvezza"],r:["loss"],y:1,q:"Fuori dallo stadio c'erano fischi e cori contro la squadra. Cosa dici ai tifosi?",a:[
  {tone:"diplomatico",txt:"Hanno ragione a essere arrabbiati. Chiedo solo di starci vicino: da soli non ne usciamo.",ef:{m:1,p:4,t:6}},
  {tone:"diretto",txt:"Ci meritiamo i fischi. La risposta la diamo in campo, non qui davanti ai microfoni.",ef:{m:-1,p:6,t:0}},
  {tone:"umile",txt:"Chiedo scusa io per primo. Lavoreremo il doppio per rimettere a posto le cose.",ef:{m:2,p:3,t:8}},
]},
{ctx:["f_salvezza"],r:["draw"],y:1,q:"Un punto che muove poco la classifica. Basta per salvarsi?",a:[
  {tone:"diplomatico",txt:"Ogni punto conta, lo vedremo a fine stagione. Intanto non abbiamo perso.",ef:{m:3,p:2,t:6}},
  {tone:"diretto",txt:"No, non basta. Da qui in avanti dobbiamo vincere, e lo sappiamo tutti.",ef:{m:4,p:5,t:-1}},
  {tone:"umile",txt:"Prendiamo quello che c'è. La prossima settimana si riparte da capo.",ef:{m:2,p:2,t:7}},
]},
{ctx:["f_salvezza"],y:1,q:"Si parla di ritiro punitivo e di mister a rischio. Lo spogliatoio regge la pressione?",a:[
  {tone:"diplomatico",txt:"Siamo un gruppo unito e stiamo tutti col mister. Le voci le lasciamo fuori.",ef:{m:2,p:3,t:7}},
  {tone:"diretto",txt:"La pressione c'è ed è giusto così: chi gioca qui sa che deve salvarla, questa maglia.",ef:{m:3,p:5,t:0}},
  {tone:"umile",txt:"Io penso a dare tutto in allenamento. Il resto lo decide la società.",ef:{m:1,p:2,t:6}},
]},
{ctx:["f_salvezza"],r:["win"],y:1,q:"La città ha fatto festa come per un trofeo. È questa la partita della svolta?",a:[
  {tone:"diplomatico",txt:"Lo spero. Vedere la gente così ci dà forza, ma ora serve continuità.",ef:{m:6,p:4,t:5}},
  {tone:"diretto",txt:"Sì. Da oggi gli altri devono guardarsi le spalle, noi non molliamo più.",ef:{m:8,p:6,t:-1}},
  {tone:"umile",txt:"Una vittoria non salva nessuno. Godiamocela stasera, domani si lavora.",ef:{m:4,p:3,t:8}},
]},
{ctx:["f_scontro"],y:1,q:"Era uno scontro diretto in classifica. Quanto pesa questo risultato?",a:[
  {tone:"diplomatico",txt:"Pesa, perché eravamo vicini. Ma la stagione si decide sulla lunga distanza.",ef:{m:3,p:3,t:6}},
  {tone:"diretto",txt:"Questi sono i punti che contano doppio. Lo sapevamo tutti nello spogliatoio.",ef:{m:5,p:5,t:-1}},
  {tone:"umile",txt:"Un risultato tra tanti. Domani si riparte con la stessa fame.",ef:{m:2,p:2,t:7}},
]},
{ctx:["f_finale"],y:1,q:"Ultime giornate della stagione. Che voto dai alla tua annata?",a:[
  {tone:"diplomatico",txt:"Un voto lo lascio a voi e al mister. Io so di aver dato tutto.",ef:{m:3,p:4,t:6}},
  {tone:"diretto",txt:"Un bel voto. Sono cresciuto tanto e si è visto in campo.",ef:{m:7,p:6,t:-2}},
  {tone:"umile",txt:"Sufficiente, ma posso fare molto di più. L'estate serve a questo.",ef:{m:2,p:2,t:8}},
]},
/* --- la posta: traguardi, rientro, contratto --- */
{ctx:["f_presenze"],y:1,q:"Oggi hai tagliato un traguardo di presenze in carriera. Ti ricordi la prima?",a:[
  {tone:"diplomatico",txt:"Come fosse ieri. Ringrazio chi mi ha dato fiducia lungo la strada.",ef:{m:5,p:5,t:6}},
  {tone:"diretto",txt:"Me la ricordo, e voglio arrivare a molte di più. Questo è solo un numero.",ef:{m:7,p:6,t:-1}},
  {tone:"umile",txt:"Mi ricordo le gambe che tremavano. Ogni partita è ancora un regalo.",ef:{m:4,p:4,t:7}},
]},
{ctx:["f_traguardo_gol"],y:1,q:"Con il gol di oggi hai raggiunto un traguardo tondo in carriera. A chi lo dedichi?",a:[
  {tone:"diplomatico",txt:"Alla mia famiglia e ai compagni che mi hanno messo il pallone giusto.",ef:{m:6,p:6,t:5}},
  {tone:"diretto",txt:"A me stesso, per una volta. Ci ho messo anni di sacrifici per arrivarci.",ef:{m:8,p:7,t:-3}},
  {tone:"umile",txt:"A chi mi ha allenato da ragazzo. Senza di loro non sarei qui.",ef:{m:4,p:5,t:7}},
]},
{ctx:["f_rientro"],y:1,q:"Era la tua prima partita dopo l'infortunio. Come ti sei sentito in campo?",a:[
  {tone:"diplomatico",txt:"Bene. Ringrazio lo staff medico, hanno fatto un lavoro enorme.",ef:{m:5,p:3,t:6,f:1}},
  {tone:"diretto",txt:"Come se non mi fossi mai fermato. Sono tornato e voglio recuperare il tempo perso.",ef:{m:7,p:5,t:-1}},
  {tone:"umile",txt:"Un po' di ruggine c'è, è normale. Serve qualche partita per tornare al cento per cento.",ef:{m:3,p:2,t:7}},
]},
{ctx:["f_contratto"],q:"Il tuo contratto è in scadenza e la fiducia del mister non è al massimo. Ti senti sotto esame?",a:[
  {tone:"diplomatico",txt:"Mi sento un giocatore di questa squadra. Del contratto parlano il club e il mio agente.",ef:{m:2,p:3,t:6}},
  {tone:"diretto",txt:"Sotto esame ci sono sempre. Rispondo in campo, non con le parole.",ef:{m:4,p:5,t:-2}},
  {tone:"umile",txt:"Penso solo ad allenarmi bene. Il resto arriverà se lo merito.",ef:{m:2,p:2,t:8}},
]},
/* --- la posta: coppe, Europa, Nazionale --- */
{ctx:["f_coppa"],r:["win"],r211:["win","draw"],e211:["passa"],y:1,q:"Avanti in coppa. Quanto ci tenete ad arrivare fino in fondo?",a:[
  {tone:"diplomatico",txt:"Tantissimo. La coppa è un'occasione per tutti, anche per chi gioca meno.",ef:{m:5,p:4,t:6}},
  {tone:"diretto",txt:"Vogliamo alzarla. Non giochiamo le coppe per fare esperienza.",ef:{m:8,p:7,t:-2}},
  {tone:"umile",txt:"Un turno alla volta. In coppa basta una serata storta per salutare.",ef:{m:3,p:3,t:8}},
]},
{ctx:["f_coppa"],r:["loss","draw"],e211:["eliminato"],y:1,q:"La coppa si è fatta in salita stasera. Cosa non ha funzionato?",a:[
  {tone:"diplomatico",txt:"Ci è mancata lucidità nei momenti chiave. Gli avversari hanno meritato.",ef:{m:-1,p:3,t:5}},
  {tone:"diretto",txt:"L'atteggiamento. In coppa non puoi aspettare che le cose succedano.",ef:{m:-2,p:4,t:-3}},
  {tone:"umile",txt:"Parlo per me: potevo fare di più. Ripartiamo dal campionato.",ef:{m:-1,p:2,t:7}},
]},
{ctx:["f_europa"],r211:["win","draw"],e211:["nessuno","passa","campione"],q:"Serata europea. Che sensazione dà giocare in questo palcoscenico?",a:[
  {tone:"diplomatico",txt:"Un onore per tutto il club. Queste notti ripagano i sacrifici di una stagione.",ef:{m:6,p:6,t:5}},
  {tone:"diretto",txt:"È qui che voglio stare. Sono le partite che fanno la differenza in una carriera.",ef:{m:9,p:8,t:-2}},
  {tone:"umile",txt:"Ti senti piccolo all'inizio, poi l'arbitro fischia ed è sempre calcio.",ef:{m:4,p:4,t:7}},
]},
{ctx:["f_nazionale"],q:"Con la maglia della Nazionale addosso cambia qualcosa nel modo di giocare?",a:[
  {tone:"diplomatico",txt:"Cambia la responsabilità. Rappresenti un intero paese, non solo un club.",ef:{m:6,p:7,t:4}},
  {tone:"diretto",txt:"Mi esalta. Con questa maglia voglio essere decisivo ogni volta.",ef:{m:9,p:9,t:-2}},
  {tone:"umile",txt:"Cambia l'emozione dell'inno. Poi provo solo a fare quello che faccio nel club.",ef:{m:4,p:5,t:6}},
]},
{ctx:["f_nazionale"],c:"f_gol",r211:["win","draw"],e211:["nessuno","passa","campione"],q:"Un gol con la Nazionale. Chi hai cercato con lo sguardo dopo aver segnato?",a:[
  {tone:"diplomatico",txt:"I compagni, e poi la mia famiglia in tribuna. È un gol di tutti.",ef:{m:7,p:8,t:4}},
  {tone:"diretto",txt:"Nessuno: ho solo urlato. Lo sognavo da quando ero bambino.",ef:{m:9,p:9,t:-1}},
  {tone:"umile",txt:"Il ct, per ringraziarlo della fiducia. Senza la sua chiamata non sarei qui.",ef:{m:5,p:6,t:6}},
]},
/* [giro 211 · PO-473] l'ESITO DEL TURNO: eliminazione, passaggio, rigori, finale vinta o persa (g211 = solo a gioco corretto) */
{ctx:["f_europa"],g211:1,r:["loss"],e211:["nessuno"],q:"Serata europea amara. Cosa vi portate a casa da questa sconfitta?",a:[
  {tone:"diplomatico",txt:"Che a questo livello ogni errore si paga. Il girone è ancora aperto, ripartiamo dalla prossima.",ef:{m:-1,p:3,t:5}},
  {tone:"diretto",txt:"Rabbia. Abbiamo fatto la partita a metà e in Europa non basta.",ef:{m:-2,p:4,t:-2}},
  {tone:"umile",txt:"Una lezione. Rivediamo gli errori e torniamo più pronti.",ef:{m:-1,p:2,t:7}},
]},
/* [giro 239 · PO-497] la sconfitta all'ultima giornata del girone che pero' qualifica */
{ctx:["f_europa","f_nazionale"],g211:1,r:["loss"],e211:["qualificato"],q:"Sconfitta, ma siete passati: sollievo o preoccupazione?",a:[
  {tone:"diplomatico",txt:"Tutte e due. Il passaggio l'abbiamo costruito nelle partite prima, stasera ci serve da lezione.",ef:{m:1,p:3,t:5}},
  {tone:"diretto",txt:"Preoccupazione. Al turno dopo una partita così ci manda a casa.",ef:{m:-1,p:4,t:-1}},
  {tone:"umile",txt:"Sollievo, lo ammetto. Ma adesso rivediamo gli errori: il prossimo turno non perdona.",ef:{m:0,p:2,t:6}},
]},
{ctx:["f_europa"],g211:1,e211:["eliminato"],q:"Fuori dall'Europa. Cosa è mancato per passare il turno?",a:[
  {tone:"diplomatico",txt:"Precisione nei momenti decisivi. Fa male, ma l'avversario ha meritato.",ef:{m:-3,p:3,t:5}},
  {tone:"diretto",txt:"La cattiveria. Un turno così non si può lasciare per strada.",ef:{m:-4,p:4,t:-3}},
  {tone:"umile",txt:"Parlo per me: potevo dare di più. Questa delusione deve diventare esperienza.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["f_europa"],g211:1,e211:["eliminato"],q:"L'avventura europea finisce qui. Quanto è grande la delusione?",a:[
  {tone:"diplomatico",txt:"Grande, perché ci credevamo tutti. Chiediamo scusa ai tifosi che ci hanno seguito.",ef:{m:-3,p:4,t:5}},
  {tone:"diretto",txt:"Enorme. Eravamo all'altezza e usciamo per colpa nostra.",ef:{m:-4,p:4,t:-2}},
  {tone:"umile",txt:"Tanta. Adesso testa al campionato: è l'unico modo per rimediare.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["f_europa"],g211:1,e211:["passa"],q:"Avanti in Europa. Fin dove può arrivare questa squadra?",a:[
  {tone:"diplomatico",txt:"Un turno alla volta. Stasera abbiamo dimostrato di poter stare a questo livello.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Fino in fondo. Non siamo qui per fare le comparse.",ef:{m:9,p:8,t:-2}},
  {tone:"umile",txt:"Non facciamo voli. Godiamoci la serata e pensiamo al prossimo avversario.",ef:{m:4,p:3,t:8}},
]},
{ctx:["f_europa"],g211:1,e211:["campione"],q:"La coppa europea è vostra. Cosa provi in questo momento?",a:[
  {tone:"diplomatico",txt:"Orgoglio per tutto il club. È la vittoria di chi ha lavorato per questa notte.",ef:{m:10,p:10,t:6}},
  {tone:"diretto",txt:"Che ce la siamo presa. Nessuno ci credeva a inizio stagione.",ef:{m:12,p:11,t:-1}},
  {tone:"umile",txt:"Non ho ancora capito bene. Lo realizzerò domani, con la medaglia al collo.",ef:{m:9,p:9,t:7}},
]},
{ctx:["f_europa"],g211:1,e211:["finale_persa"],q:"Finale europea persa. Cosa resta di questo percorso?",a:[
  {tone:"diplomatico",txt:"Resta un cammino di cui andare fieri. Stasera fa male, domani ci darà forza.",ef:{m:-2,p:5,t:6}},
  {tone:"diretto",txt:"Resta l'amaro. Le finali si vincono, il resto si dimentica.",ef:{m:-4,p:5,t:-2}},
  {tone:"umile",txt:"Resta tanto da imparare. Ci torneremo, più pronti.",ef:{m:-2,p:3,t:7}},
]},
{ctx:["f_coppa"],g211:1,y:1,e211:["campione"],q:"La coppa è vostra. A chi dedichi questo trofeo?",a:[
  {tone:"diplomatico",txt:"Ai tifosi e a tutto lo staff. Senza di loro non l'avremmo alzata.",ef:{m:9,p:8,t:6}},
  {tone:"diretto",txt:"A chi non ci credeva. Questa coppa ce la siamo presa con merito.",ef:{m:11,p:9,t:-2}},
  {tone:"umile",txt:"Alla mia famiglia. Ogni sacrificio stasera ha un senso.",ef:{m:8,p:7,t:7}},
]},
{ctx:["f_coppa"],g211:1,y:1,e211:["finale_persa"],q:"Finale di coppa persa. Cosa vi dite adesso nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"Che arrivare fin qui non era scontato. Stasera ci è mancato l'ultimo passo.",ef:{m:-2,p:4,t:6}},
  {tone:"diretto",txt:"Poco. Una finale non si gioca così, e lo sappiamo tutti.",ef:{m:-4,p:4,t:-3}},
  {tone:"umile",txt:"Che questa sconfitta deve restarci dentro, per la prossima volta.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["f_coppa","f_europa","f_nazionale"],g211:1,y:1,r:["draw"],e211:["passa"],q:"Decisi i rigori. Come si vivono quei momenti dal campo?",a:[
  {tone:"diplomatico",txt:"Con il cuore in gola. Bravi tutti, anche chi ha avuto il coraggio di presentarsi sul dischetto.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Sono la parte più bella. Lì si vede chi ha i nervi saldi.",ef:{m:8,p:7,t:-1}},
  {tone:"umile",txt:"Non riuscivo a guardare. È andata bene, ma dovevamo chiuderla prima.",ef:{m:4,p:3,t:7}},
]},
{ctx:["f_coppa","f_europa","f_nazionale"],g211:1,y:1,r:["draw"],e211:["eliminato","finale_persa"],q:"Fuori ai rigori. Cosa ti passa per la testa adesso?",a:[
  {tone:"diplomatico",txt:"Che ai rigori può succedere. Abbiamo dato tutto, non abbiamo niente da rimproverarci.",ef:{m:-2,p:4,t:6}},
  {tone:"diretto",txt:"Che dovevamo chiuderla prima. Ai rigori è una lotteria e stasera l'abbiamo persa.",ef:{m:-3,p:4,t:-2}},
  {tone:"umile",txt:"Tanta delusione. Ma chi ha sbagliato va abbracciato, non giudicato.",ef:{m:-2,p:3,t:8}},
]},
{ctx:["f_nazionale"],g211:1,e211:["eliminato"],q1866:1,q:"Fuori dalle qualificazioni: la fase finale si guarda da casa. Cosa è mancato?",a:[
  {tone:"diplomatico",txt:"Punti persi per strada, soprattutto in casa. Chiediamo scusa a chi ci ha seguito.",ef:{m:-3,p:4,t:5}},
  {tone:"diretto",txt:"La continuità. Nelle gare che contavano non siamo mai stati noi.",ef:{m:-3,p:4,t:-2}},
  {tone:"umile",txt:"Parlo per me: dovevo dare di più. Questa maglia la riporteremo dove merita.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["f_nazionale"],g211:1,e211:["eliminato"],q:"La Nazionale esce dal torneo. Cosa è mancato?",a:[
  {tone:"diplomatico",txt:"Qualcosa in ogni reparto. Chiediamo scusa a chi ci ha seguito da casa.",ef:{m:-3,p:4,t:5}},
  {tone:"diretto",txt:"La concretezza. Abbiamo creato tanto e raccolto poco.",ef:{m:-3,p:4,t:-2}},
  {tone:"umile",txt:"Parlo per me: dovevo incidere di più. Questa maglia merita di meglio.",ef:{m:-2,p:2,t:7}},
]},
{ctx:["f_nazionale"],g211:1,e211:["passa"],q:"La Nazionale passa il turno. Che aria si respira nel gruppo?",a:[
  {tone:"diplomatico",txt:"Aria serena. Siamo un gruppo unito e si vede in campo.",ef:{m:6,p:6,t:5}},
  {tone:"diretto",txt:"Aria di chi vuole arrivare in fondo. Non ci basta questo turno.",ef:{m:8,p:8,t:-2}},
  {tone:"umile",txt:"Contenti, ma con i piedi per terra. Il prossimo avversario sarà più duro.",ef:{m:4,p:4,t:7}},
]},
{ctx:["f_nazionale"],g211:1,e211:["campione"],q:"Campioni con la Nazionale. Cosa significa per te?",a:[
  {tone:"diplomatico",txt:"Significa aver reso felice un paese intero. Non c'è niente di più grande.",ef:{m:11,p:12,t:5}},
  {tone:"diretto",txt:"Il sogno di quando ero bambino. E l'abbiamo vinto da protagonisti.",ef:{m:12,p:12,t:-1}},
  {tone:"umile",txt:"Ancora non ci credo. Penso a chi mi ha portato fin qui.",ef:{m:9,p:10,t:7}},
]},
{ctx:["f_nazionale"],g211:1,e211:["finale_persa"],q:"Finale persa con la Nazionale. Come si riparte da una notte così?",a:[
  {tone:"diplomatico",txt:"Con orgoglio per il cammino fatto. Stasera è dura, ma questa squadra ha un futuro.",ef:{m:-2,p:5,t:6}},
  {tone:"diretto",txt:"Con la rabbia. Le finali non si giocano, si vincono, e noi l'abbiamo lasciata andare.",ef:{m:-4,p:5,t:-2}},
  {tone:"umile",txt:"Dal lavoro. Ci vorrà tempo per smaltirla.",ef:{m:-2,p:3,t:7}},
]},
/* --- la tua partita: gol, assist, voto, rimonta, espulsione --- */
{ctx:["f_tripletta"],y:1,r211:["win","draw"],festa211:1,q:"Tripletta! Il pallone te lo porti a casa: dove lo metterai?",a:[
  {tone:"diplomatico",txt:"In bacheca, con le firme dei compagni. Senza di loro non sarebbero arrivati tre gol.",ef:{m:8,p:8,t:5}},
  {tone:"diretto",txt:"In salotto, ben in vista. Serate così vanno ricordate.",ef:{m:11,p:10,t:-3}},
  {tone:"umile",txt:"Lo regalo a mio padre. È lui che mi portava agli allenamenti da piccolo.",ef:{m:6,p:7,t:6}},
]},
{ctx:["f_doppietta"],y:1,r211:["win"],q:"Doppietta oggi. Quale dei due gol ti è piaciuto di più?",a:[
  {tone:"diplomatico",txt:"Il secondo, perché è nato da un'azione corale. Era il gol della squadra.",ef:{m:6,p:6,t:5}},
  {tone:"diretto",txt:"Il primo. Ho deciso io dove metterla e l'ho messa lì.",ef:{m:9,p:8,t:-3}},
  {tone:"umile",txt:"Tutti e due, ma ne ho sbagliato un terzo che mi fa ancora arrabbiare.",ef:{m:4,p:5,t:7}},
]},
{ctx:["f_doppietta"],r:["loss","draw"],y:1,q:"Due gol tuoi non sono bastati per vincere. Rimane l'amaro in bocca?",a:[
  {tone:"diplomatico",txt:"I gol contano se arrivano i punti. Oggi non è bastato, ripartiamo insieme.",ef:{m:2,p:5,t:6}},
  {tone:"diretto",txt:"Sì. Io ho fatto la mia parte, dietro dobbiamo concedere meno.",ef:{m:4,p:6,t:-5}},
  {tone:"umile",txt:"Avrei scambiato i miei due gol con una vittoria senza pensarci.",ef:{m:2,p:4,t:8}},
]},
{ctx:["f_gol"],r:["win"],y:1,q:"Il tuo gol ha messo la partita sulla strada giusta. Raccontaci quell'azione.",a:[
  {tone:"diplomatico",txt:"Un'azione costruita bene da tutti, io ho solo messo l'ultimo tocco.",ef:{m:5,p:5,t:5}},
  {tone:"diretto",txt:"Ho visto lo spazio prima degli altri e non ho esitato. Istinto da attaccante.",ef:{m:8,p:7,t:-2}},
  {tone:"umile",txt:"Un po' di fortuna nel rimbalzo, lo ammetto. Ma in area bisogna esserci.",ef:{m:4,p:3,t:7}},
]},
{ctx:["f_gol"],r:["loss"],y:1,q:"Hai segnato, ma la squadra ha perso. Che sapore ha questo gol?",a:[
  {tone:"diplomatico",txt:"Nessun sapore. Il gol serve se porta punti, oggi purtroppo no.",ef:{m:1,p:4,t:6}},
  {tone:"diretto",txt:"Agrodolce. La mia parte l'ho fatta, ma da solo non si vince.",ef:{m:3,p:5,t:-4}},
  {tone:"umile",txt:"Lo dimentico subito. Conta solo rialzarsi la prossima settimana.",ef:{m:1,p:3,t:7}},
]},
{ctx:["f_gol"],r:["draw"],y:1,q:"Il tuo gol vale un punto. Lo prendi o speravi di più?",a:[
  {tone:"diplomatico",txt:"Lo prendiamo. Un punto in campionato non si butta mai.",ef:{m:3,p:4,t:6}},
  {tone:"diretto",txt:"Speravo di più. Con un po' di cattiveria ne facevamo un altro.",ef:{m:4,p:5,t:-2}},
  {tone:"umile",txt:"Contento di aver aiutato. La prossima proverò a fare quel passo in più.",ef:{m:3,p:3,t:7}},
]},
{ctx:["f_assist"],y:1,q:"Oggi l'assist l'hai fatto tu. Ti piace di più servire o segnare?",a:[
  {tone:"diplomatico",txt:"Servire. Vedere un compagno esultare grazie a te è una gioia pulita.",ef:{m:5,p:4,t:7}},
  {tone:"diretto",txt:"Segnare, sempre. Ma quando il compagno è messo meglio la passo.",ef:{m:6,p:6,t:-1}},
  {tone:"umile",txt:"Non fa differenza. Basta che il pallone finisca in rete.",ef:{m:4,p:3,t:7}},
]},
{ctx:["f_assist"],r:["loss","draw"],y:1,q:"Il tuo assist non è bastato. Cosa è mancato alla squadra?",a:[
  {tone:"diplomatico",txt:"Un po' di concretezza. Le occasioni le abbiamo create, dobbiamo chiuderle.",ef:{m:1,p:3,t:6}},
  {tone:"diretto",txt:"Attenzione dietro. Davanti abbiamo fatto il nostro, dietro abbiamo regalato.",ef:{m:2,p:4,t:-4}},
  {tone:"umile",txt:"È mancato qualcosa anche da me. Potevo inventare di più nel finale.",ef:{m:1,p:2,t:7}},
]},
{ctx:["f_voto_alto"],y:1,r211:["win"],q:"I giornali ti daranno un voto altissimo domani. Ti sei sentito il migliore in campo?",a:[
  {tone:"diplomatico",txt:"Il migliore è stato il gruppo. Io mi sono trovato nelle condizioni giuste.",ef:{m:6,p:5,t:6}},
  {tone:"diretto",txt:"Sì. Oggi mi riusciva tutto e l'ho sentito dal primo minuto.",ef:{m:9,p:8,t:-3}},
  {tone:"umile",txt:"I voti non li leggo. Domani in allenamento si riparte da zero.",ef:{m:4,p:3,t:7}},
]},
{ctx:["f_voto_alto"],r:["loss","draw"],y:1,q:"La tua partita è stata ottima, il risultato no. Come convivi con questa contraddizione?",a:[
  {tone:"diplomatico",txt:"Il calcio è di squadra: se non vinciamo, la mia prestazione conta poco.",ef:{m:2,p:4,t:6}},
  {tone:"diretto",txt:"Male. Ho dato tutto e torno a casa senza i tre punti.",ef:{m:3,p:5,t:-3}},
  {tone:"umile",txt:"Mi tengo le cose buone e lavoro su quello che è mancato a tutti.",ef:{m:2,p:3,t:7}},
]},
{ctx:["f_voto_basso"],y:1,q:"Non è stata la tua giornata migliore. Cosa non ha funzionato?",a:[
  {tone:"diplomatico",txt:"Non sono riuscito a entrare in partita. Me ne assumo la responsabilità.",ef:{m:-2,p:2,t:6}},
  {tone:"diretto",txt:"Mi arrivavano pochi palloni giocabili. Così è difficile incidere.",ef:{m:1,p:3,t:-5}},
  {tone:"umile",txt:"Tutto, sinceramente. Torno a casa, rivedo la partita e lavoro sugli errori.",ef:{m:-1,p:2,t:8}},
]},
{ctx:["f_voto_basso"],r:["win"],y:1,q:"La squadra ha vinto, ma tu sei sembrato fuori dal gioco. Ti preoccupa?",a:[
  {tone:"diplomatico",txt:"No, l'importante era vincere. Ci sono giorni in cui aiuti in altri modi.",ef:{m:1,p:2,t:7}},
  {tone:"diretto",txt:"Un po' sì. Non mi piace vincere senza lasciare il segno.",ef:{m:2,p:3,t:-1}},
  {tone:"umile",txt:"Mi serve da lezione. Per fortuna i compagni oggi hanno fatto la differenza.",ef:{m:1,p:2,t:8}},
]},
{ctx:["f_rimonta"],y:1,q:"Eravate sotto e l'avete ribaltata. Cosa vi siete detti nello spogliatoio?",a:[
  {tone:"diplomatico",txt:"Che dovevamo crederci tutti insieme. Questo gruppo non molla mai.",ef:{m:7,p:5,t:6}},
  {tone:"diretto",txt:"Qualche parola forte, e ha funzionato. Ci voleva una scossa.",ef:{m:8,p:6,t:-1}},
  {tone:"umile",txt:"Poche parole, tanta rabbia. Il merito è del mister che ci ha dato la scossa.",ef:{m:5,p:4,t:8}},
]},
{ctx:["f_espulso"],y:1,q:"Il cartellino rosso ha cambiato la partita. Ti senti in colpa con i compagni?",a:[
  {tone:"diplomatico",txt:"Sì, e chiedo scusa a tutti. Ho lasciato la squadra in dieci, non deve succedere.",ef:{m:-3,p:2,t:6}},
  {tone:"diretto",txt:"L'arbitro è stato severo. Era un intervento di gioco, nient'altro.",ef:{m:-1,p:3,t:-5}},
  {tone:"umile",txt:"Ho sbagliato e pagherò. La lezione l'ho capita.",ef:{m:-2,p:2,t:8}},
]},
];
/* i fatti veri della partita: dalla posta (etichetta di posta165) e dal risultato registrato */
function fatti183(p,r,posta){
  const f=new Set();if(!r)return f;
  const g=r.goals|0,a=r.assists|0,c=String(r.context||"");
  if(g>=3)f.add("f_tripletta");else if(g===2)f.add("f_doppietta");else if(g===1)f.add("f_gol");
  if(a>=1)f.add("f_assist");
  if(typeof r.rating==="number"){if(r.rating>=7.8)f.add("f_voto_alto");else if(r.rating>0&&r.rating<=5.5)f.add("f_voto_basso");}
  if(r.wasBehind&&r.won)f.add("f_rimonta");
  if(r.sentOff||r.matchStatus==="sent_off")f.add("f_espulso");
  if(/^(national|nationsCup|euroMondiale)/.test(c))f.add("f_nazionale");else if(/^euro/.test(c))f.add("f_europa");else if(c==="cup")f.add("f_coppa");
  const L=String(posta||"");
  if(/Derby|🔥/.test(L))f.add("f_derby");
  if(/Ex club/.test(L))f.add("f_ex");
  if(/rivale/i.test(L))f.add("f_rivale");
  if(/vertice|capolista/.test(L))f.add("f_vertice");
  if(/Corsa al titolo/.test(L))f.add("f_titolo");
  if(/salvezza/i.test(L))f.add("f_salvezza");
  try{if(!f.has("f_salvezza")&&!/^(national|nationsCup|euroMondiale|euro|cup)/.test(c)&&typeof lottaSalvezza394==="function"){const _l394=lottaSalvezza394(p);if(_l394&&_l394.attiva)f.add("f_salvezza");}}catch(_e){}/* [PO-394] in piena lotta salvezza la conferenza ne parla anche senza etichetta di posta */
  if(/Scontro diretto/.test(L))f.add("f_scontro");
  if(/Finale di stagione/.test(L))f.add("f_finale");
  if(/presenza in carriera/.test(L))f.add("f_presenze");
  if(/gol dai/.test(L)&&g>=1)f.add("f_traguardo_gol");
  if(/infortunio/.test(L))f.add("f_rientro");
  if(/Contratto/.test(L))f.add("f_contratto");
  if(/Coppa europea/.test(L))f.add("f_europa");else if(/Coppa/.test(L)&&!f.has("f_nazionale")&&!f.has("f_europa"))f.add("f_coppa");
  if(/Nazionale/.test(L))f.add("f_nazionale");
  if(!_no4078()){try{const S=storia4078(p,r);/* [giro 4078] la tua serie: digiuno, gol di fila, risultati di fila */
    if(g>0&&S.digPrima>=3&&_ATT4078(p)){f.add("f_digiuno_rotto");f._n4078={digiunoRotto:S.digPrima};}
    else if(g===0&&S.dig>=4&&_ATT4078(p)){f.add("f_digiuno");f._n4078={digiuno:S.dig};}
    if(g>0&&S.ser>=3){f.add("f_serie_gol");f._n4078={...(f._n4078||{}),serieGol:S.ser};}
    if(r.won&&S.diff>=3)f.add("f_goleada");else if(!r.won&&!r.drew&&S.diff>=3)f.add("f_batosta");
    if(r.won&&S.sv>=4){f.add("f_serie_v");f._n4078={...(f._n4078||{}),serieV:S.sv};}else if(!r.won&&!r.drew&&S.ss>=3){f.add("f_serie_s");f._n4078={...(f._n4078||{}),serieS:S.ss};}
    if((p.proStatus||"u18")==="pro"&&r.opponent&&typeof ritrovi4027==="function"){const op=(typeof CLUBS!=="undefined")?CLUBS.find(c=>c&&!c.isU18&&c.n===r.opponent):null;
      const R=op?(ritrovi4027(p,op)||[]).filter(x=>x&&(x.tipo==="ex"||x.tipo==="compagno")):[];if(R.length){f.add("f_ritrovi");f._n4078={...(f._n4078||{}),ex:R[0].n};}}
  }catch(_e){}}
  return f;
}
const _POSTA183=["f_titolo_vinto","f_salvo","f_retro","f_derby","f_ex","f_rivale","f_vertice","f_titolo","f_salvezza","f_scontro","f_finale","f_presenze","f_traguardo_gol","f_rientro","f_contratto","f_coppa","f_europa","f_nazionale"];
/* memoria della stagione nel salvataggio: hash delle domande gia' fatte */
/* [giro 378 · PO-656, stessa regola della «Tua storia» (giro 362, decisione PO «Sempre il numero»)] «il tuo rivale di sempre»
   usciva anche alla prima stagione. Le stagioni vere della rivalita' sono le stesse di storyChapter (src/18, _anni355): il minore fra
   stagioni da professionista (season-proSeason+1) e stagioni del rivale (rival.seasons). Dalla terza «da N stagioni», in seconda
   «dalla scorsa stagione», in prima nessuna frase sugli anni. Il testo cambia solo all'uscita (testoRivale378): la memoria della
   stagione (hIv183) resta sul testo del catalogo (_q378), cosi' la domanda non si ripete. Rosso: window.__CPM_NO_G378 = testo di prima. */
const _no378=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G378;}catch(_e){return false;}};
function anniRivale378(p){try{const r=p&&p.rival,sn=(p&&p.season)||1;const aR=Math.max(1,(r&&r.seasons)||1);
  const aP=(p&&typeof p.proSeason==="number")?Math.max(1,sn-p.proSeason+1):aR;return Math.min(aR,aP);}catch(_e){return 1;}}
function testoRivale378(p,q){try{
  if(!q||_no378()||String(q.q||"").indexOf("il tuo rivale di sempre")<0)return q;
  const n=anniRivale378(p);
  const chi=n>=3?`il tuo rivale da ${n} stagioni`:n===2?"il tuo rivale dalla scorsa stagione":"il tuo rivale";
  return{...q,q:String(q.q).replace("il tuo rivale di sempre",chi),_q378:q._q378||q.q};
}catch(_e){return q;}}
const hIv183=q=>hashStr(String((q&&(q._q378||q._q4078||q.q))||q||""));/* [giro 4078] la domanda vestita (numeri, aggancio) conta come la sua originale */
function memSetIv183(p){const m=p&&p.ivMem183;return new Set((m&&m.s===(p.season||1)&&Array.isArray(m.h))?m.h:[]);}
function memIv183(p,q){const sn=(p&&p.season)||1;const m=p&&p.ivMem183;const h=(m&&m.s===sn&&Array.isArray(m.h))?m.h:[];const k=hIv183(q);
  const c0=(m&&Array.isArray(m.c))?m.c:[];/* [giro 4078] memoria di CARRIERA: ordine dell'ultimo uso, la piu' vecchia in testa */
  return{...p,ivMem183:{s:sn,h:h.indexOf(k)>=0?h:[...h,k].slice(-400),...(_no4078()?(m&&m.c?{c:m.c}:{}):{c:[...c0.filter(x=>x!==k),k].slice(-500)})}};}
const _okIv183=(q,p,v)=>{if((p.proStatus||"u18")!=="pro"&&q.y!==1)return false;if(!q.cond)return true;try{return !!q.cond(p,v);}catch(e){return false;}};
function _pickSeed183(pool,seed){return pool.length?pool[hashStr(seed)%pool.length]:null;}
/* [giro 211 · PO-473] il PO dal telefono, dopo una SCONFITTA con ELIMINAZIONE agli ottavi di coppa europea: «Serata europea.
   Che sensazione dà giocare in questo palcoscenico?» con tre risposte celebrative. La domanda non guardava il risultato e
   nessuna domanda conosceva l'ESITO DEL TURNO (un pareggio a eliminazione diretta si decide ai rigori). Ora:
   - esitoTurno211: dal salvataggio e dal risultato, con gli STESSI semi dei rigori della risoluzione (euroko/cupko/natko/natcup,
     come _koPen85 in src/18) → nessuno (partita senza eliminazione) · passa · eliminato · campione · finale_persa;
   - coerente211: una domanda dichiara il risultato (r, e r211 a gioco corretto) e l'esito (e211) che presuppone; quelle che non lo
     dichiarano non parlano di punti e classifica fuori dal campionato e, in un pareggio a eliminazione diretta, non presuppongono
     il pareggio (il «punto» non esiste: decidono i rigori);
   - fra i fatti della posta, prima le domande che parlano dell'esito del turno; ogni esito ha le sue domande.
   Rosso __CPM_NO_G211 = la scelta di prima (niente esito, niente domande nuove). Guardiano tests/visual/interviste-211.mjs. */
function _no211iv(){return typeof window!=='undefined'&&!!window.__CPM_NO_G211;}
function _no1866iv(){return typeof window!=='undefined'&&!!window.__CPM_NO_G1866;}
function _noG2850(){return typeof window!=='undefined'&&!!window.__CPM_NO_G2850;}
/* [giro 2850 · PO-3077, Antonio 26/12 dalla foto: conferenza dopo Valenciano-Atletico 1-2, titolo vinto proprio in quella gara, e il giornalista chiede
   «Siamo alla volata per il titolo. Si dorme la notte in queste settimane?»] LE DOMANDE SEGUONO I FATTI DOPO LA PARTITA, NON PRIMA.
   Misurato: la domanda dei fatti «f_titolo» nasce dall'etichetta di posta («Corsa al titolo», src/08) e il verdetto (verdettoDeciso, src/08) si
   leggeva sulla classifica di PRIMA della gara: il titolo che si vince in quella stessa gara risultava ancora aperto, quindi la volata c'era
   ancora. Il giro «classifica-chiusa» (14/12) aveva chiuso solo la lettura di prima della gara, e il suo filtro guardava le parole classifica/
   punti/prossima partita, mai titolo, volata, salvezza. Ora: (1) il verdetto si calcola DOPO la gara (la classifica con questo risultato, stessa
   updateStandings seedata che userà il gioco) e porta con se' cio' che questa gara ha deciso («appena»); (2) un titolo vinto o perso toglie i
   fatti e le domande di corsa al titolo, una salvezza o retrocessione certa quelli di lotta salvezza, anche nel rilancio e nelle domande della
   settimana e della vigilia; (3) a titolo appena vinto / salvezza appena certa / retrocessione appena certa escono le domande dedicate (t2850).
   Rosso window.__CPM_NO_G2850 = le regole di prima. Guardiano npm run domande-2850. */
const _TIT2850=/titolo|scudetto|volata|campioni d|testa della classifica|vincere il campionato/i;
const _SALV2850=/retroced|salvezza|salvarsi|zona calda|non retrocedere/i;
const _EUR2850=/zona europea|posto europeo|qualificazione europea|in Europa|coppe europee/i;
const _STAG2850=/cambiare la stagione|obiettivi stagionali/i;
/* [giro 2850] la zona europea di campionato: «certa» (nessuno puo' piu' superarti fuori dai primi E posti) o «persa» (E squadre hanno gia' piu' dei tuoi punti massimi) */
function europa2850(p,st,wk){try{
  const lg=(p.club&&p.club.lg)||"",E=typeof postiEuropa530==="function"?postiEuropa530(lg):0,n=st.length;
  if(!(E>0&&E<n))return{certa:false,persa:false};
  const cid=p.club&&p.club.id,cn=p.club&&(p.club.n||p.club.name),mine=st.find(t=>t&&(t.id===cid||(cn&&(t.n||t.name)===cn)));if(!mine)return{certa:false,persa:false};
  const v=verdettoDeciso(p,st,wk),R=v.R==null?0:v.R,my=mine.pts||0,oth=st.filter(t=>t!==mine);
  return{certa:oth.filter(o=>(o.pts||0)+3*R>=my).length<E,persa:oth.filter(o=>(o.pts||0)>my+3*R).length>=E};}catch(_e){return{certa:false,persa:false};}}
/* [giro 3095 · PO-3322] «la salvezza è matematica, abbiamo sofferto» chiesto a chi era terzo: la salvezza è una notizia solo per chi sta nella metà bassa */
function bassa3095(st,cid){if(typeof window!=='undefined'&&window.__CPM_NO_G3095)return true;const o=ordinaClassifica259([...(st||[])],(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0)),i=o.findIndex(r=>r&&(r.id===cid||r.n===cid));return i<0||i+1>o.length/2;}
function verdettoPost2850(p,r){try{
  if(!p||!r||_noG2850())return null;
  const st0=p.standings||[];if(st0.length<2)return null;
  const wk=p.week||1,sn=p.season||1;
  const contata=(p.matchHistory||[]).some(m=>m&&!m.national&&(m.season||1)===sn&&(m.week||1)===wk&&m.opponent===r.opponent);
  const pre=verdettoDeciso(p,st0,wk);
  if(contata){const po=verdettoDeciso(p,st0,wk+1);po.eu=europa2850(p,st0,wk+1);return{pre,post:po,appena:{}};}
  const md=(p.calendar||[]).find(m=>m&&(!m.type||m.type==="league")&&(m.week||0)===wk&&!m.played);
  const cid=p.club&&(p.club.id||p.club.n);
  const st1=updateStandings(st0,cid,r,p.clubPrestigeShifts||{},{opponentId:(md&&md.opponentId)||r.opponentId||r.opponent,seed:standingsSeed(cid,sn,wk)});
  const post=verdettoDeciso(p,st1,wk+1);post.eu=europa2850(p,st1,wk+1);pre.eu=europa2850(p,st0,wk);
  return{pre,post,appena:{titolo:!pre.titoloVinto&&post.titoloVinto,salvezza:!pre.salvezzaCerta&&post.salvezzaCerta&&!post.titoloVinto&&bassa3095(st1,cid),retro:!pre.retroCerta&&post.retroCerta}};
}catch(_e){return null;}}
/* la domanda (o il rilancio) parla di una storia che il verdetto ha gia' chiuso? Le domande dedicate al verdetto (t2850) sono esenti. */
function temaChiuso2850(q,es){try{
  if(!q||!es||!es.verd||q.t2850||_noG2850())return false;
  const v=es.verd.post,t=String(q.q||"");
  if((v.titoloVinto||v.titoloPerso)&&_TIT2850.test(t))return true;
  if((v.salvezzaCerta||v.retroCerta)&&_SALV2850.test(t))return true;
  if((v.titoloVinto||v.retroCerta)&&_STAG2850.test(t))return true;
  if(v.eu&&(v.eu.certa||v.eu.persa)&&_EUR2850.test(t))return true;/* Europa gia' certa o gia' persa */
  return false;}catch(_e){return false;}}
/* il verdetto di OGGI (settimana, vigilia): nessuna gara da aggiungere */
function temaChiusoSett2850(q,p){try{
  if(_noG2850()||!p||(p.proStatus||"u18")!=="pro"||!(p.standings||[]).length)return false;
  return temaChiuso2850(q,{verd:{post:verdettoDeciso(p,p.standings,p.week||1)}});}catch(_e){return false;}}
function esitoTurno211(p,r){try{
  if(!p||!r)return null;const c=String(r.context||""),sn=(p.season||1);let seme=null,fin=false;
  if(c==="euro_ko"){const md=(p.calendar||[]).find(m=>m&&m.week===(p.week||1)&&m.type==="euro"&&!m.played);const ph=(md&&md.euroPhase)||(p.euro&&p.euro.phase)||"r16";seme="euroko|"+sn+"|"+ph;fin=ph==="final";}
  else if(c==="cup"&&p.cup&&p.cup.active&&!p.cup.eliminated){const rd=p.cup.round||1;seme="cupko|"+sn+"|"+rd;fin=rd>=4;}
  else if(c==="euroMondiale_ko"){const ph=(p.euroMondiale&&p.euroMondiale.koPhase)||"r16";seme="natko|"+sn+"|"+ph;fin=ph==="final";}
  else if(c==="nationsCup"&&p.nationsCupQueue&&p.nationsCupQueue.isFinal&&(p.nationsCupQueue.matchIdx||0)>=((p.nationsCupQueue.opponents||[]).length-1)){seme="natcup|"+sn+"|final";fin=true;}
  const lega=!c||c==="career"||c==="league";
  /* [giro 222 · PO-479 — rosso __CPM_NO_G222] L'ULTIMA GIORNATA DEL GIRONE CHE ELIMINA E' UN'ELIMINAZIONE. Prima l'esito usciva
     «nessuno» (l'eliminazione nasce dalla classifica del girone, calcolata dopo l'intervista) e una sconfitta che chiudeva il girone
     fuori riceveva «Serata europea amara… il girone è ancora aperto». Ora si calcola qui con la STESSA regola della risoluzione:
     coppa europea → euroGroupKOPatch (src/17) sul salvataggio con questa partita aggiunta, come fa onMatchEnd; Europeo/Mondiale →
     ultima partita del girone e meno di 4 punti, come _emGroupOut in src/18. Solo l'eliminazione cambia (decisione PO): chi si
     qualifica resta «nessuno» come prima. */
  /* [giro 239 · PO-497 — rosso __CPM_NO_G239] LA SCONFITTA CHE QUALIFICA. Prima una sconfitta all'ultima giornata del girone che
     pero' qualificava restava «nessuno» e riceveva «Serata europea amara… il girone è ancora aperto» (girone chiuso). Ora, con la
     stessa regola che decide l'eliminazione (euroGroupKOPatch per la coppa europea, 4 punti per Europeo/Mondiale), la sconfitta che
     passa il girone e' l'esito «qualificato»: domanda dedicata (e211 qualificato) e rilancio dedicato (RILANCIO239). Vittorie e
     pareggi che qualificano restano «nessuno» (decisione PO del giro 222: cambia solo questo caso). */
  if(!seme&&!_no222iv()){
    if(c==="euro_group"&&p.euro&&p.euro.phase==="group"&&typeof euroGroupKOPatch==="function"){
      const md=(p.calendar||[]).find(m=>m&&m.week===(p.week||1)&&(m.type==="euro_group"||m.type==="euro")&&!m.played);
      const gr=[...(p.euro.groupResults||[]),{opp:r.opponent,oppCol:r.oppCol,home:md?md.isHome:undefined,won:r.won,drew:r.drew,hs:r.homeScore,as:r.awayScore}];
      const cal=(p.calendar||[]).map(m=>(md&&m.matchday===md.matchday)?{...m,played:true}:m);
      const k=euroGroupKOPatch({...p,calendar:cal,euro:{...p.euro,groupResults:gr,pts:(p.euro.pts||0)+(r.won?3:r.drew?1:0)}});
      if(k&&k.euro&&k.euro.eliminated)return{ko:false,girone:true,turno:"eliminato",lega:false,rigori:false};
      if(k&&k.euro&&k.euro.qualified&&!r.won&&!r.drew&&!_no239iv())return{ko:false,girone:true,turno:"qualificato",lega:false,rigori:false};/* [giro 239 · PO-497] */
    }
    if(c==="euroMondiale_group"&&p.euroMondiale){const em=p.euroMondiale,n=(em.groupOpponents||[]).length;
      if(n&&((em.groupMatchIdx||0)+1)>=n&&!qualGirone1254(p.nation||"Italia",em.groupOpponents||[],[...(em.groupMatches||[]),{opp:r.opponent,won:r.won,drew:r.drew,homeScore:r.homeScore,awayScore:r.awayScore}],(em.type||"Euro")+"|"+(em.season||1)))return/* [giro 1254] */{ko:false,girone:true,turno:"eliminato",lega:false,rigori:false};
      if(n&&((em.groupMatchIdx||0)+1)>=n&&!r.won&&!r.drew&&!_no239iv())return{ko:false,girone:true,turno:"qualificato",lega:false,rigori:false};/* [giro 239 · PO-497] */}
    /* [giro 1866 · PO-2093] L'ULTIMA GIORNATA DI QUALIFICAZIONE CHE LASCIA FUORI. Misurato in carriera vera (Italia, Mondiale): il
       pareggio dell'ottava giornata che chiudeva l'Italia terza nel girone riceveva «Il mister sembra deluso del pareggio. Condividi
       la sua delusione?», come una gara qualunque. Ora l'esito si calcola qui con la STESSA regola dell'handler (src/18,
       euroMondiale_qualif: il girone del cammino con questa gara aggiunta, poi riempi440): fuori = «eliminato» con qual1866, e la
       domanda e' quella della qualificazione mancata (mai «esce dal torneo»: il torneo non l'ha giocato). Rosso __CPM_NO_G1866. */
    if(c==="euroMondiale_qualif"&&p.euroMondiale&&!_no1866iv()){const em=p.euroMondiale,n=(em.qualOpponents||[]).length,ix=(em.qualMatchIdx||0)+1;
      if(n&&ix>=n&&typeof camminoDi440==="function"){const c4=camminoDi440(p,em);
        if(c4&&Array.isArray(c4.turni)){const qw=(em.qualWeeks||[])[ix-1];const tr=c4.turni.find(t=>t.s===c4.sT&&t.w===qw&&!t.ris)||c4.turni.find(t=>!t.ris);
          const h=r.isHome!==false;let cn=tr?registra440(c4,tr.r,h?r.homeScore:r.awayScore,h?r.awayScore:r.homeScore,true):c4;cn=riempi440(cn);
          if(cn&&cn.esito&&!cn.esito.q)return{ko:false,girone:true,turno:"eliminato",qual1866:true,lega:false,rigori:false};}}}
  }
  if(!seme){const verd=lega?verdettoPost2850(p,r):null;/* [giro 2850] il verdetto dopo la gara */
    return{ko:false,turno:"nessuno",lega,rigori:false,chiusa:lega&&(classificaChiusa8(p)||!!(verd&&(verd.post.titoloVinto||verd.post.retroCerta))),verd};}
  const passa=!!r.won||(!!r.drew&&typeof koShootoutWin==="function"&&!!koShootoutWin(p,seme));
  return{ko:true,turno:passa?(fin?"campione":"passa"):(fin?"finale_persa":"eliminato"),lega:false,rigori:!!r.drew};
}catch(e){return null;}}
/* [giro classifica-chiusa · Antonio 10/12 e 14/12: «Era l'ultima partita!» · rosso __CPM_NO_GCLC] LA CLASSIFICA NON SI CHIEDE QUANDO E' CHIUSA.
   Foto: all'ultima giornata (e con titolo gia' vinto) il giornalista rilanciava «E la classifica? Ci pensi, o davvero guardi solo alla
   prossima partita?». Causa: il filtro dei temi di classifica (_LEGA211) valeva solo fuori dal campionato. Ora un'intervista di
   campionato porta es.chiusa quando e' l'ultima giornata di lega (nessuna gara di lega non giocata dopo questa settimana) o il
   verdetto e' scritto (titolo vinto, retrocessione certa): domande e rilanci che parlano di classifica,
   punti o prossima partita da inseguire sono scartati. Se il filtro svuotasse la lista, resta la lista intera (come il giro 222). */
function _noGclc(){return typeof window!=='undefined'&&!!window.__CPM_NO_GCLC;}
function classificaChiusa8(p){try{if(_noGclc()||!p)return false;
  const wk=p.week||1,lg=(p.calendar||[]).filter(m=>m&&(!m.type||m.type==="league"));
  if(lg.length&&!lg.some(m=>!m.played&&(m.week||0)>wk))return true;
  const v=typeof verdettoDeciso==="function"?verdettoDeciso(p,p.standings,wk):null;
  return !!(v&&(v.titoloVinto||v.retroCerta));}catch(e){return false;}}
const _CLCH8=/(?:classifica|prossima partita|zona europea|zona calda|retroced|punti|titolo|volata|scudetto|obiettiv)/i;/* [giro 2850] titolo, volata, scudetto, obiettivi: a campionato chiuso non si chiedono */
const _LEGA211=/(?:tre punti|un punto|i punti|punti pesant|classifica|retroced|zona calda|zona europea|in campionato)/i;
function coerente211(q,res,es){
  const rr=q.r211||q.r;if(rr&&rr.indexOf(res)<0)return false;
  if(!es)return true;
  if(!es.rigori&&es.girone&&!_no222iv()&&/rigori/i.test(String(q.q||"")))return false;/* [giro 222] un girone non va ai rigori: «Fuori ai rigori» dopo un pareggio che chiude il girone fuori sarebbe falso */
  if(q.q1866&&!es.qual1866)return false;/* [giro 1866] la domanda della qualificazione mancata solo dopo quella gara */
  if(es.qual1866&&q.e211&&!q.q1866)return false;/* [giro 1866] e dopo quella gara nessuna domanda d'esito di un torneo */
  if(q.e211)return q.e211.indexOf(es.turno)>=0;
  if(q.festa211&&(es.turno==="eliminato"||es.turno==="finale_persa"))return false;/* risposte di festa: mai dopo un'eliminazione */
  if(!es.lega&&_LEGA211.test(String(q.q||"")+" "+(q.a||[]).map(x=>x&&x.txt).join(" ")))return false;
  if(es.chiusa&&_CLCH8.test(String(q.q||""))&&!q.t2850)return false;/* [giro classifica-chiusa] */
  if(temaChiuso2850(q,es))return false;/* [giro 2850] */
  if(es.ko&&res==="draw"&&((q.ctx||[]).indexOf("draw")>=0||(q.r&&q.r.indexOf("draw")>=0)))return false;
  return true;
}
/* la domanda post partita: fatti della posta → fatti della tua partita → risultato; mai una gia' fatta in stagione */
function poolPost183(p,r,posta){
  const mem=memSetIv183(p),F=fatti183(p,r,posta),res=r.won?"win":r.drew?"draw":"loss";
  const v={isHome:typeof r.isHome==="boolean"?r.isHome:null,matchResult:r};
  const g211=!_no211iv();const es=g211?esitoTurno211(p,r):null;
  const a2850=(es&&es.verd&&es.verd.appena)||{};
  if(es&&es.verd){const v=es.verd.post;/* [giro 2850] i fatti di una storia chiusa si tolgono; quelli del verdetto appena scritto si aggiungono */
    if(v.titoloVinto||v.titoloPerso)F.delete("f_titolo");
    if(v.salvezzaCerta||v.retroCerta)F.delete("f_salvezza");
    if(a2850.titolo)F.add("f_titolo_vinto");if(a2850.salvezza)F.add("f_salvo");if(a2850.retro)F.add("f_retro");}
  const okF=q=>!fuoriNaz4160(q,r,p)/* [giro 4160] */&&q.ctx.some(c=>F.has(c))&&(g211/* il risultato lo giudica coerente211 (r211 prima di r) */||!q.r||q.r.indexOf(res)>=0)&&(!q.c||F.has(q.c))&&!mem.has(hIv183(q))&&_okIv183(q,p,v)&&(g211?coerente211(q,res,es):!q.g211);
  const tierA=IV_FATTI183.filter(q=>okF(q)&&q.ctx.some(c=>_POSTA183.indexOf(c)>=0));
  const tierB=IV_FATTI183.filter(q=>okF(q)&&!q.ctx.some(c=>_POSTA183.indexOf(c)>=0));
  const tierC=INTERVIEW_QS.filter(q=>q.ctx.indexOf(res)>=0&&!fuoriNaz4160(q,r,p)&&!mem.has(hIv183(q))&&_okIv183(q,p,v)&&(!g211||coerente211(q,res,es)));
  /* fra i fatti, prima quelli scritti con una condizione sulla partita (il tuo gol, il voto…), che sono i piu' specifici */
  const tierC1=tierC.filter(q=>q.cond&&/matchResult|isHome/.test(String(q.cond)));
  /* [giro 211] a eliminazione diretta, fra i fatti della posta prima quelli che parlano dell'esito del turno */
  const tierA0=(es&&(es.ko||(es.girone&&!_no222iv())))?tierA.filter(q=>!!q.e211&&q.e211.indexOf("nessuno")<0):[];
  const tA2850=(a2850.titolo||a2850.salvezza||a2850.retro)?tierA.filter(q=>!!q.t2850):[];/* [giro 2850] il verdetto appena scritto e' la notizia */
  /* [giro 4078] la notizia del turno (passa, eliminato, campione) e il verdetto restano davanti a tutto; negli altri casi vince il
     livello piu' specifico che ha ancora una domanda MAI fatta in carriera, e solo se non ce n'e' nessuna si ripete la piu' vecchia */
  const _ord=[tierA,tierB,tierC1,tierC],_mai=_no4078()?null:_ord.find(t=>t.length&&mai4078(t,p).length);
  const pool=tierA0.length?nuove4078(tierA0,p):tA2850.length?nuove4078(tA2850,p):_mai?mai4078(_mai,p):nuove4078(tierA.length?tierA:tierB.length?tierB:tierC1.length?tierC1:tierC,p);
  return{pool,tierA,tierB,tierC,esito:es,res};
}
function scegliPost183(p,r,posta){
  const seed=(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|"+(r.opponent||"")+"|post183";
  return _pickSeed183(poolPost183(p,r,posta).pool,seed);
}
/* LA DECISIONE: c'e' l'intervista dopo questa partita, e con quale domanda? Funzione pura (legge il salvataggio, la voce
   di calendario e il risultato registrato; nessun sorteggio libero). */
function intervista183(p,md,r){try{
  if(!p||!r)return{si:false,motivo:"nessuna partita"};
  if(!_g183()){const iw=pickInterviewByCtx(p,r);return{si:true,q:iw.q,paper:iw.paper,motivo:"sempre (rosso 183)"};}
  const c=String(r.context||"");
  let posta=null;
  if(/^(national|nationsCup|euroMondiale)/.test(c))posta="🏳️ Nazionale";
  else if(/^euro/.test(c))posta="🌍 Coppa europea";
  else{try{posta=(typeof posta165==="function")?posta165(p,md||{type:c==="cup"?"cup":"league",opponentName:r.opponent}):null;}catch(e){posta=null;}}
  if(!posta&&(r.goals|0)>=3)posta="🎩 Tripletta";
  /* [giro 259] il seme della sorpresa usa l'ID del club avversario, stabile ai rinomini (col nome, il rinomino 248/251 di «kol»
     accendeva e spegneva la sorpresa sulla stessa partita); fuori campionato (nessuna voce di calendario) resta il nome. Rosso
     __CPM_NO_G259 = il nome, come prima. */
  const _avv259=(!_no259()&&md&&md.opponentId)?md.opponentId:(r.opponent||"");
  if(!posta&&!_noG2850()){const _e2850=esitoTurno211(p,r),_a2850=_e2850&&_e2850.verd&&_e2850.verd.appena;/* [giro 2850] la gara che decide il verdetto e' sempre una gara con posta */
    if(_a2850&&_a2850.titolo)posta="🏆 Titolo vinto";else if(_a2850&&_a2850.retro)posta="📉 Retrocessione matematica";else if(_a2850&&_a2850.salvezza)posta="✅ Salvezza matematica";}
  const sorpresa=!posta&&(hashStr((p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|"+_avv259+"|sorpresa183")%8===0);
  if(!posta&&!sorpresa)return{si:false,motivo:"nessuna posta"};
  let q=testoRivale378(p,scegliPost183(p,r,posta));/* [giro 378] */
  if(q&&!_no4078()){const N=fatti183(p,r,posta)._n4078||{};const q2=riempi4078(q,N);if(q2)q=q2;else if(/\{(n|ex)\}/.test(String(q.q||"")))return{si:false,motivo:"numeri mancanti (4078)"};q=aggancio4078(q,p,r,(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|"+(r.opponent||"")+"|post4078");}/* [giro 4078] */
  if(!q)return{si:false,motivo:"catalogo della stagione esaurito"};
  return{si:true,q,paper:NEWSPAPERS[hashStr((p.name||"")+"|"+(p.week||1)+"|carta183")%NEWSPAPERS.length],motivo:posta||"🎲 Sorpresa"};
}catch(e){return{si:false,motivo:"errore "+(e&&e.message)};}}
/* l'intervista della settimana: le stesse domande di prima, ma mai una gia' fatta in stagione */
function intervistaSett183(p){try{
  if(!_g183()){const iw=pickInterviewByCtx(p);return{q:iw.q,paper:iw.paper};}
  const iw=pickInterviewByCtx(p,null,memSetIv183(p));
  {const tv=tvClub4078(p);if(tv)return tv;}/* [giro 4078] nei club grandi, a volte, la TV o la radio del club */
  if(iw&&!_no4078())iw.q=aggancio4078(iw.q,p,null,(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|sett4078");/* [giro 4078] */
  return iw?{q:iw.q,paper:iw.paper}:null;
}catch(e){return null;}}
/* [giro 4078 · PO-4305, Antonio 01/01 «Cerca di variare sempre le interviste pre-partita, post-partita e in generale. Sono sempre le
   stesse domande e le stesse risposte. Alla lunga diventa noioso»] MISURATO PRIMA (sonda tests/visual/interviste-varieta.mjs, 4 stagioni
   da professionista con gli handler veri): pre partita 27 conferenze con 7 domande diverse (74% ripetute, le 8 «prematch» tornano ogni
   stagione), post partita 74 interviste con 42 domande (43% ripetute, una domanda torna dopo una mediana di 47 partite), settimana 10%.
   La memoria del giro 183 vale per la STAGIONE: a stagione nuova si riparte da capo. ORA:
   1) memoria di CARRIERA nel salvataggio (ivMem183.c, ordine dell'ultimo uso, campo additivo): fra le domande adatte escono prima quelle
      mai fatte, poi quelle fatte da piu' tempo (`nuove4078`). Vale per post partita, settimana e pre partita, anche dopo aver chiuso il gioco;
   2) pre partita: 40 domande nuove, quasi tutte legate alla situazione VERA (digiuno di gol, gol di fila, ultimo risultato, serie di
      vittorie o sconfitte, prima o in fondo alla classifica, casa o trasferta, favoriti o sfavoriti, ex club, un ex compagno dall'altra
      parte, derby, rientro dall'infortunio, contratto, titolo, salvezza, coppa, Europa, Nazionale, prima partita della stagione);
   3) post partita: 11 domande nuove sui fatti della tua serie (digiuno rotto, digiuno che continua, gol di fila, vittoria larga,
      batosta, serie di vittorie o sconfitte, ex compagno ritrovato);
   4) l'aggancio del cronista: a volte, sulle domande generiche, il giornalista apre con un fatto vero («Quarta partita senza gol.»), in tre
      voci diverse (asciutta, pungente, affettuosa), mai sullo stesso argomento della domanda.
   Le risposte nuove hanno tre voci vere (chi fa squadra, chi si espone, chi si mette in discussione), non la stessa frase girata; gli
   effetti restano quelli di oggi (stessi valori delle domande dello stesso tipo). Rosso __CPM_NO_G4078 = il comportamento di prima.
   Guardiano tests/visual/interviste-4078.mjs. */
function _no4078(){try{return typeof window!=="undefined"&&!!window.__CPM_NO_G4078;}catch(_e){return false;}}
const _E4078={pre:[{m:3,t:3,p:2},{m:6,t:-2,p:5,f:1},{m:2,t:4,p:1,f:1}],pos:[{m:5,p:4,t:6},{m:9,p:8,t:-4},{m:3,p:3,t:8}],neg:[{m:-2,p:3,t:5},{m:-3,p:3,t:-4},{m:-2,p:2,t:7}]};
/* una domanda: [fatti richiesti (tutti), testo, diplomatico, ambizioso, umile, effetti, giovanili ok] */
function _iv4078(ctx,pv,q,d,a,u,e,y,nk,extra){const E=_E4078[e];return{ctx,...(pv&&pv.length?{pv4078:pv}:{}),...(nk?{nk4078:nk}:{}),...(y?{y:1}:{}),...(extra||{}),q,a:[
  {tone:"diplomatico",txt:d,ef:{...E[0]}},{tone:"diretto",txt:a,ef:{...E[1]}},{tone:"umile",txt:u,ef:{...E[2]}}]};}
const IV_PRE4078=[
_iv4078(["prematch"],["digiuno"],"Sono {n} partite che non segni. Ci pensi quando entri in campo?","Ci penso il giusto. Il gol è un dettaglio: se la squadra gira, arriva da sé.","No. Chi ha sempre segnato torna a segnare, e oggi ho fame arretrata.","Sì, ci penso. Non mi nascondo: sotto porta devo fare di più.","pre",1,"digiuno"),
_iv4078(["prematch"],["digiuno"],"Dicono che ti sei spento. Cosa rispondi a chi ha già smesso di aspettarti?","Li capisco, giudicare è il loro mestiere. Il mio è lavorare.","Rispondo in campo. Ricordatevi di questa domanda a fine partita.","Che hanno diritto di dirlo. Tocca a me fargli cambiare idea.","pre",0),
_iv4078(["prematch"],["digiuno"],"In allenamento si dice che resti dopo gli altri a tirare in porta. Serve davvero?","Serve a non lasciare niente al caso. Poi la partita è un'altra cosa.","Servirà oggi. Ho preso la mira abbastanza a lungo.","Non lo so, ma quando le cose non vanno so fare solo questo: lavorare.","pre",1),
_iv4078(["prematch"],["serieGol"],"Hai segnato nelle ultime {n} partite. La porta ti sembra più grande?","Sento la fiducia dei compagni: mi mettono nelle condizioni giuste.","La porta è sempre quella. Sono io che adesso la vedo prima degli altri.","Sono periodi, vanno e vengono. Lo so bene, e me lo godo finché dura.","pre",1,"serieGol"),
_iv4078(["prematch"],["serieGol"],"Adesso ti conoscono tutti: oggi ti raddoppieranno. Hai pensato a come liberarti?","Se raddoppiano me, si libera un compagno. Va bene lo stesso.","Che raddoppino pure. Mi hanno già marcato in tre, prima di loro.","Dovrò muovermi di più e toccare meno palla. Ne ho parlato col mister.","pre",1),
_iv4078(["prematch"],["dopoS"],"Arrivate da una sconfitta. Cosa vi siete detti nello spogliatoio in settimana?","Ci siamo guardati in faccia, con calma. Sappiamo cosa non ha funzionato.","Resta nello spogliatoio. Dico solo che oggi si vedrà la differenza.","Io ho parlato poco e ascoltato molto. Prima di chiedere agli altri, guardo me.","pre",1),
_iv4078(["prematch"],["dopoS","casa"],"Dopo l'ultima sconfitta qualcuno ha fischiato. Li avete sentiti?","Li abbiamo sentiti e li capiamo. Oggi vogliamo riprenderceli.","Fischi meritati. Oggi voglio sentire l'altro rumore, quello dopo un gol.","Sì, e fanno male. Ma chi fischia ci tiene, e questo conta.","pre",1),
_iv4078(["prematch"],["dopoV"],"Venite da una vittoria. C'è il rischio di rilassarsi?","Il rischio c'è sempre. In settimana il mister non ci ha fatto respirare.","Rilassarsi? Una vittoria mi mette solo voglia della prossima.","Un po' sì, lo ammetto. Per questo oggi serve ancora più attenzione.","pre",1),
_iv4078(["prematch"],["dopoP"],"L'ultimo pareggio vi ha lasciato più contenti o più arrabbiati?","Un punto si rispetta sempre, anche quando ne volevi tre.","Arrabbiati. Era una partita da vincere e l'abbiamo lasciata lì.","Un po' tutte e due. Ci abbiamo messo tanto, ci è mancato poco.","pre",1),
_iv4078(["prematch"],["dopoGol"],"Nell'ultima partita hai segnato. Le riguardi mai, la sera, le tue reti?","Le riguardo per capire cosa ho fatto bene, poi basta. Non si vive di ricordi.","Sempre. Poi spengo e penso a quella di oggi.","Riguardo più gli errori che i gol. È lì che si migliora.","pre",1),
_iv4078(["prematch"],["serieV"],"Sono {n} vittorie di fila. Vi sentite imbattibili?","Ci sentiamo in fiducia, che è diverso. Imbattibile non è nessuno.","Oggi sì. Chi ci vuole fermare deve giocare la partita della vita.","Mai. Le serie finiscono il giorno in cui smetti di avere paura di perdere.","pre",1,"serieV"),
_iv4078(["prematch"],["serieS"],"Sono {n} sconfitte di fila. È crisi?","È un momento difficile, inutile girarci intorno. Ne usciamo insieme.","La crisi la vedete voi. Io vedo una squadra che oggi ha voglia di rabbia.","Sì, e la prima cosa è ammetterlo. Da lì si riparte.","pre",1,"serieS"),
_iv4078(["prematch"],["primi"],"Siete in testa e tutti vogliono battervi. Vi pesa essere la squadra da battere?","È il prezzo di stare in alto, e lo paghiamo volentieri.","Pesa a chi ci insegue. Noi lassù ci stiamo comodi.","Un po' pesa. Ma preferisco questo peso a quello di rincorrere.","pre",1),
_iv4078(["prematch"],["ultimi"],"In fondo alla classifica ogni partita è una finale. Come la state vivendo?","Con lucidità. Non servono drammi, servono punti.","Come una finale, appunto. E le finali si giocano per vincerle.","Con paura, te lo dico sinceramente. Ma la paura ci tiene svegli.","pre",1),
_iv4078(["prematch"],["trasferta"],"Si gioca in casa loro, con tutto lo stadio contro. Ti piacciono queste atmosfere?","Sono il bello del mestiere. Il pubblico avversario va rispettato.","Tantissimo. Zittire uno stadio intero non ha prezzo.","Un po' di ansia me la mettono, lo ammetto. Al fischio d'inizio sparisce.","pre",1),
_iv4078(["prematch"],["casa"],"Si gioca davanti alla vostra gente. Quanto conta il pubblico oggi?","Tanto. Ci spinge quando le gambe non vanno più.","È il nostro uomo in più. Li voglio sentire già dal riscaldamento.","Tantissimo. Il loro tifo va meritato, non dato per scontato.","pre",1),
_iv4078(["prematch"],["sfavoriti"],"Sulla carta loro sono più forti. Un pareggio vi andrebbe bene?","Sulla carta sì, ma in campo si parte dallo zero a zero.","Accontentarci non è una parola che mi piace. Andiamo a prenderci tutto.","Sono più forti, è vero. Ma partite così si vincono con l'umiltà.","pre",1),
_iv4078(["prematch"],["sfavoriti"],"Contro una squadra così forte, è l'occasione per farti notare?","Ogni partita è un'occasione. Questa si vede di più, tutto qui.","Sì. Le vetrine grandi sono fatte per chi non ha paura.","Non la vivo così. Se penso a me, tolgo qualcosa alla squadra.","pre",1),
_iv4078(["prematch"],["favoriti"],"Tutti vi danno per favoriti. È la partita più pericolosa?","È quella in cui serve più testa. Nessuno ci regalerà niente.","Pericolosa per loro. Non abbiamo intenzione di sbagliare.","Sì, la più pericolosa. Se la prendi alla leggera, la paghi.","pre",1),
_iv4078(["prematch"],["ex"],"Ritrovi la tua vecchia squadra. Se segni, esulti?","Per rispetto no. Lì ho passato anni importanti, non si dimenticano.","Sì. Oggi gioco per questa maglia, e un gol è un gol.","Non lo so, deciderà l'istinto. Spero solo di dare tutto.","pre",1),
_iv4078(["prematch"],["ex"],"Cosa ti ha lasciato la tua ex squadra, e cosa hai lasciato tu a loro?","Mi hanno fatto crescere. Spero di aver lasciato un buon ricordo.","Loro mi hanno dato la vetrina, io i gol. Direi che siamo pari.","A me hanno lasciato tanto. Quello che ho lasciato io lo diranno loro.","pre",1),
_iv4078(["prematch"],["ritrovi"],"Dall'altra parte c'è {ex}, un tuo ex compagno. Vi siete sentiti in settimana?","Sì, un messaggio. In campo saremo avversari, fuori resta l'amicizia.","Ci siamo sentiti: gli ho promesso che oggi non avrà vita facile.","Ci siamo scritti, come sempre. Gli auguro tutto il bene, tranne oggi.","pre",0),
_iv4078(["prematch"],["derby"],"La città è divisa a metà. Come si vive la settimana del derby?","Con attenzione. Se ne parla in ogni bar, ma dentro serve calma.","È la settimana più bella dell'anno. Non vedo l'ora di entrare in campo.","Con un po' di tensione. Te lo chiedono ovunque, ti resta addosso.","pre",0),
_iv4078(["prematch"],["derby"],"Nei derby spesso decide un episodio. Sei pronto a esserlo tu?","Sono pronto a fare la mia parte, qualunque sia.","Sono nato per questi momenti. Datemi un pallone e vediamo.","Spero solo di non essere l'episodio sbagliato. Resterò concentrato.","pre",0),
_iv4078(["prematch"],["rientro"],"È la tua prima partita dopo l'infortunio. Hai paura di farti male di nuovo?","Lo staff mi ha seguito bene: se sono qui è perché sono pronto.","Paura no. Ho solo tanta voglia arretrata di giocare.","Un pensiero c'è, non lo nego. Lo lascio negli spogliatoi.","pre",1),
_iv4078(["prematch"],["rientro"],"Quanto ti è mancato il campo in queste settimane?","Tanto. Ho seguito i compagni da fuori, e ho imparato anche così.","Da impazzire. Oggi mi riprendo quello che ho perso.","Più di quanto immaginassi. Non darò più niente per scontato.","pre",1),
_iv4078(["prematch"],["contratto"],"Il tuo contratto è in scadenza. Giochi anche per il rinnovo?","Gioco per la squadra. Del contratto si occupano altre persone.","Gioco per dimostrare quanto valgo. Chi deve capire, capirà.","In campo non ci penso. Se faccio bene, il resto viene da sé.","pre",0),
_iv4078(["prematch"],["titolo"],"La corsa al titolo passa anche da qui. Riesci a dormire la notte?","Dormo tranquillo. Pensare troppo al traguardo toglie energie.","Poco, ma per la voglia. Partite così le aspetti da bambino.","Meno del solito, lo confesso. È la tensione giusta.","pre",0),
_iv4078(["prematch"],["salvezza"],"Si gioca per la salvezza. Senti il peso di una città che vi guarda?","Lo sentiamo e lo rispettiamo. Dobbiamo restare lucidi.","Il peso lo trasformo in rabbia. Oggi non si sbaglia.","Sì, e non lo nascondo. Sono queste le partite che ti cambiano.","pre",1),
_iv4078(["prematch"],["coppa"],"Partita secca di coppa, niente calcoli. Ti piace giocare dentro o fuori?","Ha un fascino suo. Serve pazienza, anche se non si può sbagliare.","È il calcio che preferisco. Passa chi ha più fame.","Mette pressione, ma è bello. Ogni pallone pesa il doppio.","pre",1),
_iv4078(["prematch"],["europa"],"Si gioca in Europa. Cosa cambia rispetto al campionato?","Il ritmo e l'attenzione ai dettagli. Ci siamo preparati su quello.","Cambia la vetrina. Qui ti guardano in tutto il continente.","Cambia quasi tutto. Dobbiamo imparare in fretta a stare a questo livello.","pre",0),
_iv4078(["prematch"],["nazionale"],"Con la maglia della Nazionale addosso senti più l'onore o la responsabilità?","Tutte e due. È un privilegio e va onorato ogni minuto.","L'onore. La responsabilità la lascio a chi ha paura.","La responsabilità. Rappresenti gente che non conoscerai mai.","pre",0),
_iv4078(["prematch"],["inizio"],"Prima partita ufficiale della stagione. Cosa ti porti dietro dall'estate?","Tanto lavoro nelle gambe e un gruppo più unito. Si parte bene.","Fame. Quest'anno voglio una stagione da ricordare.","Tanta fatica in ritiro. Adesso vediamo se è servita.","pre",1),
_iv4078(["prematch"],["traguardo"],"Ti manca un gol per un traguardo in carriera. Ci pensi?","Arriverà quando deve. Prima vengono i tre punti.","Ci penso, certo. E mi piacerebbe festeggiarlo oggi.","Cerco di non pensarci, se no il piede si irrigidisce.","pre",1),
_iv4078(["prematch"],[],"Com'è andata la settimana di allenamenti? Avete provato qualcosa di nuovo?","Una settimana intensa. Qualche idea nuova, ma resta tra noi.","Abbiamo preparato una sorpresa. La vedrete in campo.","Si è lavorato tanto. Io ho cercato di migliorare le piccole cose.","pre",1),
_iv4078(["prematch"],[],"Cosa ti ha detto il mister all'ultimo allenamento?","Di giocare semplice e di fidarci l'uno dell'altro.","Di prendermi le responsabilità. Ed è quello che farò.","Mi ha corretto un paio di movimenti. Aveva ragione lui.","pre",1),
_iv4078(["prematch"],[],"Un messaggio per i tifosi prima del calcio d'inizio?","Restate con noi fino all'ultimo minuto: ne avremo bisogno.","Preparate la voce, perché oggi ci sarà da cantare.","Grazie per esserci sempre. Proveremo a restituirvi qualcosa.","pre",1),
_iv4078(["prematch"],[],"Come gestisci la tensione nelle ore prima di una partita così?","Seguo le mie abitudini: musica, pochi messaggi, tanta calma.","Non la gestisco, la uso. Più tensione, più adrenalina.","A volte male. Parlo con i compagni più esperti e mi passa.","pre",1),
_iv4078(["prematch"],[],"C'è un avversario in particolare che ti preoccupa?","Non faccio nomi: li rispetto tutti allo stesso modo.","Sono loro che devono preoccuparsi di me.","Più d'uno, a dire il vero. Sono forti in ogni reparto.","pre",1),
_iv4078(["prematch"],[],"Se oggi decidesse un tuo errore, come reagiresti?","Come sempre: testa alta e pallone dopo. Si vince e si perde insieme.","Non ci penso. Chi ha paura di sbagliare non combina niente.","Male, lo so già. Ma imparerei anche da quello.","pre",1),
];
/* post partita: fatti della tua serie (non della posta), li calcola fatti183 dalla storia della stagione */
const IV_POST4078=[
_iv4078(["f_digiuno_rotto"],null,"Non segnavi da {n} partite. Cosa hai provato quando hai visto la rete muoversi?","Liberazione. E l'abbraccio dei compagni valeva più del gol.","Che il mondo era tornato al suo posto.","Sollievo, più che gioia. Adesso non devo smettere di lavorare.","pos",1,"digiunoRotto"),
_iv4078(["f_digiuno_rotto"],null,"Ora che il gol è tornato, hai un pensiero per chi ti criticava?","Nessuna polemica. Le critiche fanno parte del gioco.","Un sorriso, niente di più. I numeri parlano da soli.","Avevano ragione a chiedermi di più. Oggi ho dato qualcosa.","pos",1),
_iv4078(["f_digiuno"],null,"Altra partita senza gol, sono {n}. Cosa ti manca in questo momento?","Forse un pizzico di fortuna. Le occasioni le creo, devo essere più freddo.","Mi manca solo che entri. Non cambio niente: tornerò a segnare.","Lucidità. Arrivo stanco davanti alla porta, devo lavorarci.","neg",1,"digiuno"),
_iv4078(["f_digiuno"],null,"Il mister ti difende, ma fuori se ne parla. Quanto ti pesa questo digiuno?","Il giusto. Ho la fiducia del gruppo, ed è quella che conta.","Per niente. Chi parla adesso parlerà anche quando segnerò.","Pesa, inutile negarlo. Ma non mi fermo.","neg",1),
_iv4078(["f_serie_gol"],null,"Sono {n} partite di fila in gol. Dove vuoi arrivare?","Voglio continuare ad aiutare la squadra. I numeri li guardo a fine anno.","Il più lontano possibile. Non mi metto limiti.","Non lo so. Vivo partita per partita, è l'unico modo che conosco.","pos",1,"serieGol"),
_iv4078(["f_serie_gol"],null,"Chi ti conosce dice che quando sei in serie diventi un altro. È vero?","La fiducia aiuta, ma dietro c'è il lavoro di tutti.","È vero. Quando sento la porta, non mi ferma nessuno.","Spero di no: voglio restare lo stesso, nel bene e nel male.","pos",1),
_iv4078(["f_goleada"],null,"Vittoria larga, partita chiusa presto. È stata facile come sembra?","Sembra facile perché l'abbiamo preparata bene. Loro restano una buona squadra.","Sì, oggi non c'era partita. Eravamo di un altro livello.","Nessuna partita è facile. Siamo stati bravi a sfruttare il momento.","pos",1,null,{r:["win"]}),
_iv4078(["f_batosta"],null,"Una sconfitta pesante. Da dove si riparte dopo una giornata così?","Dall'analisi, a mente fredda. Oggi non servono colpevoli.","Dall'orgoglio. Una figura così non la voglio rivivere.","Da me. Io per primo ho sbagliato troppo.","neg",1,null,{r:["loss"]}),
_iv4078(["f_serie_v"],null,"Sono {n} vittorie di fila. Cosa vi dite tra voi?","Che non è ancora niente. Si continua a lavorare uguale.","Che possiamo vincerle tutte. Ed è quello che proveremo a fare.","Poco, in realtà. Meno se ne parla, meglio è.","pos",1,"serieV",{r:["win"]}),
_iv4078(["f_serie_s"],null,"Sono {n} sconfitte di fila. La squadra è ancora con il mister?","Assolutamente sì. Le colpe sono di chi va in campo.","Sì, e lo dimostreremo. Basta chiacchiere.","Lo è. Siamo noi che dobbiamo dare di più, io per primo.","neg",1,"serieS",{r:["loss"]}),
_iv4078(["f_ritrovi"],null,"Dall'altra parte c'era {ex}, un tuo ex compagno. Cosa vi siete detti a fine partita?","Ci siamo abbracciati. Certe amicizie valgono più di un risultato.","Gli ho ricordato com'è finita, con il sorriso s'intende.","Poche parole e un abbraccio. Lui sa quanto lo stimo.","pos",0),_iv4078(["f_europa"],null,"Partita europea e stadio pieno. Ti senti all'altezza di questo livello?","Lo scopro partita dopo partita. Oggi la squadra mi ha aiutato tanto.","Sì. È il livello dove voglio restare per tutta la carriera.","Sto ancora imparando. In Europa ogni errore costa il doppio.","pos",0,null,{r:["win","draw"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"In Europa vi guardano in tanti. Hai sentito gli occhi addosso?","Ci pensi prima, poi in campo sparisce tutto.","Mi piace. Più gente guarda, meglio gioco.","Un po' sì. Ho cercato di fare le cose semplici.","pos",0,null,{r:["win","draw"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"In Europa basta un calo e ti puniscono. È andata così anche oggi?","Sì, qualche minuto di troppo a vuoto. Impariamo.","Ci hanno punito più di quanto meritassimo, ma il cammino è lungo.","È andata così, e una parte di colpa è mia.","neg",0,null,{r:["loss"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Il cammino europeo è ancora lungo. Cosa vi serve per andare avanti?","Continuità e concentrazione, una partita alla volta.","Vincere in casa e fare punti fuori. Semplice, a dirlo.","Crescere in fretta. Questo livello non aspetta nessuno.","pre",0,null,{e211:["nessuno"]}),
_iv4078(["f_coppa"],null,"Siete avanti nel torneo. Chi vorresti pescare al prossimo sorteggio?","Chiunque arrivi, lo rispetteremo.","Una grande. Se vuoi vincere la coppa, prima o poi le devi battere.","La più abbordabile possibile, te lo dico sinceramente.","pos",1,null,{r:["win"],r211:["win","draw"],e211:["passa"]}),
_iv4078(["f_coppa"],null,"Fuori dalla coppa. Vi resta il campionato: può essere un bene?","Nessuna eliminazione è un bene, ma adesso la testa va tutta lì.","Non cerco scuse. Dovevamo passare e non l'abbiamo fatto.","Proviamo a trasformarla in energia per il campionato.","neg",1,null,{r:["loss","draw"],e211:["eliminato"]}),
_iv4078(["f_nazionale"],null,"Una partita con la Nazionale. Com'è il clima nel ritiro?","Sereno. C'è un bel gruppo, e si vede in campo.","Ottimo. E siamo qui per vincere qualcosa.","Bello. Io cerco di imparare dai più esperti.","pre",0,null,{e211:["nessuno"]}),
_iv4078(["f_nazionale"],null,"Adesso torni al club. Cosa ti porti dietro da questi giorni in Nazionale?","Tanta esperienza: si gioca con i migliori e si cresce.","La convinzione di meritare questa maglia, ogni volta.","La voglia di tornarci. Non è mai scontato.","pre",0,null,{e211:["nessuno"]}),
_iv4078(["f_gol"],null,"Hai segnato e avete vinto. A chi va il pensiero dopo un gol così?","Ai compagni, che mi hanno dato il pallone giusto.","A me stesso, lo ammetto: ci ho lavorato tanto.","Alla mia famiglia. Senza di loro non sarei qui.","pos",1,null,{r:["win"]}),
_iv4078(["f_gol"],null,"Com'è nato il tuo gol? Lo avevi in testa prima di calciare?","Ho letto il movimento del compagno, poi è venuto da sé.","Sì. L'ho visto prima che arrivasse il pallone.","Sinceramente no. Ho calciato e basta, è andata bene.","pos",1,null,{r:["win"]}),
_iv4078(["f_gol"],null,"Un gol tuo e un pareggio. Più soddisfatto o più deluso?","Un punto va rispettato, e il gol aiuta la squadra.","Deluso. Il mio gol doveva valere tre punti.","Soddisfatto a metà. Dopo potevo fare di più.","pos",1,null,{r:["draw"]}),
_iv4078(["f_gol"],null,"Il tuo gol non è bastato. Adesso cosa ti resta?","La prestazione di squadra, da cui ripartire.","Rabbia. Un gol senza punti vale poco.","Poco, in realtà. Preferivo non segnare e vincere.","neg",1,null,{r:["loss"]}),
_iv4078(["f_assist"],null,"Hai servito il pallone del gol. Cosa hai visto in quel momento?","Il compagno libero. Poi ha fatto tutto lui.","Tutto. Sapevo dove sarebbe andato prima che si muovesse.","Una linea di passaggio, niente di più. Il merito è di chi ha segnato.","pos",1),
_iv4078(["f_assist"],null,"Un assist e una vittoria. Ti senti più regista o più attaccante?","Mi sento uno che fa quello che serve alla squadra.","Tutte e due. Oggi ho deciso la partita anche senza segnare.","Non lo so. Provo a essere utile dove mi mettono.","pos",1,null,{r:["win"]}),
_iv4078(["f_voto_alto"],null,"Tutti parlano della tua partita. Come ti senti?","Contento, ma la vittoria è di tutti.","Bene. E voglio che se ne parli ancora a lungo.","Stanco e felice. Domani torno a lavorare.","pos",1,null,{r:["win"]}),
_iv4078(["f_voto_alto"],null,"Partita di alto livello. Cosa ti è riuscito meglio?","I movimenti senza palla: la squadra mi trovava sempre.","Tutto. Giornate così le aspetto e me le prendo.","Le cose semplici. Ho sbagliato poco, tutto qui.","pos",1),
_iv4078(["f_voto_basso"],null,"Una giornata storta. Cosa ti dici adesso?","Che capita a tutti. Rivedrò la partita con calma.","Che la prossima la gioco il doppio. Voglio rifarmi subito.","Che devo chiedere scusa ai compagni. Non ero in partita.","neg",1),
_iv4078(["f_voto_basso"],null,"Ti hanno cercato poco o ti sei nascosto tu?","Un po' e un po'. Dobbiamo trovarci meglio.","Nascosto mai. Il pallone è arrivato poco e male.","Forse mi sono nascosto io. Devo chiedere di più la palla.","neg",1),
_iv4078(["f_doppietta"],null,"Doppietta. Il pallone della partita te lo porti a casa?","Lo lascio ai compagni: senza di loro niente doppietta.","Certo. E presto spero di portarne a casa un altro.","No, quello è per le triplette. Oggi ho fatto il mio.","pos",1),_iv4078(["f_europa"],null,"Avete giocato contro una squadra di un altro campionato. Cosa ti ha colpito di loro?","L'organizzazione. Si vedeva che si conoscevano a memoria.","Poco, onestamente. Ci aspettavamo di più.","L'intensità. Ogni pallone era una battaglia, devo abituarmi.","pos",0,null,{r:["win","draw"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Lunghi viaggi, partite ravvicinate. Come si regge il doppio impegno?","Con la rosa intera: oggi si è visto che contano tutti.","Si regge con la testa. Se vinci, la stanchezza non la senti.","Con fatica, non lo nascondo. Lo staff ci sta aiutando tanto.","pre",0,null,{e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Che cosa diresti a chi pensava che questa squadra non fosse da Europa?","Niente: rispondono le partite, non le parole.","Che si sono sbagliati, e che non è finita qui.","Che avevano qualche ragione. Stiamo imparando a starci.","pos",0,null,{r:["win"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Pareggio in Europa. Punto guadagnato o due persi?","Guadagnato. Fuori dal nostro campionato ogni punto pesa.","Due persi. Era una partita che dovevamo vincere.","Dipende da come andranno le prossime. Oggi lo prendiamo.","pre",0,null,{r:["draw"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Sconfitta in Europa. Il campionato ne risentirà?","Non deve. Sono due strade diverse e le teniamo separate.","No. Anzi, ci arrabbiamo e la prossima la paghiamo noi agli altri.","Un po' sì, è normale. Sta a noi ripartire in fretta.","neg",0,null,{r:["loss"],e211:["nessuno"]}),
_iv4078(["f_europa"],null,"Che cosa hai imparato oggi, giocando a questo livello?","Che i dettagli fanno la differenza, sempre.","Che posso starci, e anche bene.","Che devo essere più veloce a pensare. Qui non ti aspetta nessuno.","pre",0,null,{e211:["nessuno"]}),
_iv4078(["f_coppa"],null,"Si va avanti. La coppa è un obiettivo vero o un premio in più?","È un obiettivo, e lo trattiamo con rispetto.","Un obiettivo vero. Voglio alzare un trofeo con questa maglia.","Un premio, per ora. Pensiamo al prossimo turno, non oltre.","pos",1,null,{r:["win"],r211:["win","draw"],e211:["passa"]}),
_iv4078(["f_coppa"],null,"Avanti anche con qualche cambio in campo. Com'è andata a chi ha giocato meno?","Bene. Chi è entrato ha dimostrato di esserci.","La rosa è forte, e oggi lo ha visto anche chi non ci credeva.","Sono contento per loro. Aspettare il proprio turno non è facile.","pos",1,null,{r:["win"],r211:["win","draw"],e211:["passa"]}),
_iv4078(["f_coppa"],null,"Un altro turno alle spalle, si va avanti. Cosa vi ha dato questa partita?","Fiducia, e qualche minuto in più per chi ne aveva bisogno.","La conferma che possiamo arrivare in fondo.","Una lezione: anche le partite da favoriti vanno giocate fino all'ultimo.","pos",1,null,{r211:["win","draw"],e211:["passa"]}),
_iv4078(["f_goleada"],null,"Tanti gol e partita mai in discussione. C'è qualcosa che non ti è piaciuto?","Qualche minuto di calo alla fine. Da correggere, anche sul largo vantaggio.","Niente. Oggi era tutto perfetto.","Io ho sbagliato un paio di palloni facili. Li riguarderò.","pos",1,null,{r:["win"]}),
_iv4078(["f_goleada"],null,"Vittoria larga: i tifosi si divertono. E voi in campo?","Tanto. Quando gira così, giocare è facile.","Ci siamo divertiti e li abbiamo fatti divertire. È il nostro mestiere.","Ci siamo divertiti, ma senza mancare di rispetto agli avversari.","pos",1,null,{r:["win"]}),
_iv4078(["f_batosta"],null,"Avete preso tanti gol. Il problema è la difesa o tutta la squadra?","Tutta la squadra. Si difende e si attacca in undici.","Oggi non ha funzionato niente. Punto. Ripartiamo da zero.","Tutta la squadra, e io per primo non ho dato una mano.","neg",1,null,{r:["loss"]}),
];
IV_FATTI183.push(...IV_POST4078);
/* LA STORIA DELLA STAGIONE: serie di gol, digiuno, serie di risultati, ultimo risultato. `esclusa` = la partita appena giocata
   (gia' nella storia o no), `r` = il suo risultato, che si conta in coda. Solo la stagione in corso: a campionato non iniziato non c'e'
   niente da dire (regola del giro 1024). */
/* [giro 4160 · PO-4387, Antonio 02/01 dalla foto: dopo Italia-Spagna 2-1 «Sono 13 vittorie di fila», e la gara prima l'Italia aveva perso
   col Portogallo] matchHistory ha solo le gare del CLUB: in Nazionale serie, digiuno e ultimo risultato erano quelli del club con in coda la
   gara della Nazionale. Ora la gara della Nazionale si legge nella sua storia (natHistory, stagione in corso), il club nella sua. Chi
   chiama senza risultato dice `naz`. Rosso __CPM_NO_G4160. */
const _NAZ4160=/^(national|nationsCup|euroMondiale)/;
/* dopo una gara della Nazionale tacciono le domande che parlano della stagione, del mercato o del posto nel CLUB; e «Adesso torni al club»
   solo dopo una gara della sosta: nei tornei d'estate c'e' la gara dopo, o le vacanze. */
const _CLUB4160=/stagion|quest'anno|settimana|mercato|miglior prestazione|specialità|in questa maglia|in squadra\?|posto in formazione|ti schiera|posizione diversa|campionato|il club|la società|al solito livello|tuo solito livello|momento di forma|forma (?:non|calante|smagliante)/i;
function fuoriNaz4160(q,r,p){if(!_g4160()||!r||!_NAZ4160.test(String(r.context||"")))return false;
  if(/torni al club/i.test(String(q.q||"")))return ((p&&p.week)||1)>38||!/^(national|euroMondiale_qualif)$/.test(String(r.context));
  return !(q.ctx||[]).some(c=>c==="f_nazionale")&&_CLUB4160.test(String(q.q||"")+" "+(q.a||[]).map(x=>x&&x.txt).join(" "));}
function _g4160(){try{return !(typeof window!=="undefined"&&window.__CPM_NO_G4160);}catch(_e){return true;}}
function storia4078(p,r,naz){const sn=(p&&p.season)||1,N=_g4160()&&(r?_NAZ4160.test(String(r.context||"")):!!naz);
  let L=N?((p&&p.natHistory)||[]).filter(m=>m&&(m.season||sn)===sn).map(m=>({opponent:m.opp,goals:m.goals|0,won:!!m.won,drew:!!m.drew,rating:m.assente?null:m.rating==null?6:m.rating,homeScore:m.hs,awayScore:m.as,isHome:true}))
    :((p&&p.matchHistory)||[]).filter(m=>m&&(m.season||sn)===sn);
  if(r){const u=L[L.length-1];if(u&&u.opponent===r.opponent&&(u.goals|0)===(r.goals|0)&&!!u.won===!!r.won&&!!u.drew===!!r.drew)L=L.slice(0,-1);
    L=[...L,{goals:r.goals|0,won:!!r.won,drew:!!r.drew,rating:r.rating==null?6:r.rating,homeScore:r.homeScore,awayScore:r.awayScore,isHome:r.isHome}];}
  const gioc=L.filter(m=>m.rating!=null&&!m.injured&&!m.svincolato&&!m.squalificato);
  let dig=0,ser=0;for(let i=gioc.length-1;i>=0&&(gioc[i].goals|0)===0;i--)dig++;for(let i=gioc.length-1;i>=0&&(gioc[i].goals|0)>0;i--)ser++;
  const esito=m=>m.won?"v":m.drew?"p":"s";let sv=0,ss=0;for(let i=L.length-1;i>=0&&esito(L[i])==="v";i--)sv++;for(let i=L.length-1;i>=0&&esito(L[i])==="s";i--)ss++;
  const u=L[L.length-1],ug=gioc[gioc.length-1];
  /* il digiuno prima dell'ultima partita giocata (per «digiuno rotto») */
  let digPrima=0;if(ug&&(ug.goals|0)>0){for(let i=gioc.length-2;i>=0&&(gioc[i].goals|0)===0;i--)digPrima++;}
  const diff=u&&u.homeScore!=null&&u.awayScore!=null?Math.abs((u.homeScore|0)-(u.awayScore|0)):0;
  return{n:L.length,dig,ser,sv,ss,digPrima,ultimo:u?esito(u):null,ultimoGol:!!(ug&&ug===u&&(ug.goals|0)>0),diff};}
const _ATT4078=p=>/^att/i.test(String((p&&p.position)||"Attaccante"));
/* I FATTI PRIMA DELLA PARTITA (chiavi di pv4078), coi numeri da mettere nella domanda */
function fattiPre4078(p,md,derby){const F=new Set(),N={};if(!p)return{F,N};try{
  const S=storia4078(p,null,!!md&&_NAZ4160.test(String(md.type||""))),pro=(p.proStatus||"u18")==="pro";
  if(S.n===0)F.add("inizio");
  if(S.dig>=3&&_ATT4078(p)){F.add("digiuno");N.digiuno=S.dig;}
  if(S.ser>=2){F.add("serieGol");N.serieGol=S.ser;}
  if(S.ultimo==="v")F.add("dopoV");else if(S.ultimo==="s")F.add("dopoS");else if(S.ultimo==="p")F.add("dopoP");
  if(S.ultimoGol)F.add("dopoGol");
  if(S.sv>=3){F.add("serieV");N.serieV=S.sv;}if(S.ss>=3){F.add("serieS");N.serieS=S.ss;}
  if(md){if(md.isHome===true)F.add("casa");else if(md.isHome===false)F.add("trasferta");
    const t=String(md.type||"league");if(t==="cup")F.add("coppa");else if(/^euro/.test(t))F.add("europa");else if(/^(national|nationsCup|euroMondiale)/.test(t))F.add("nazionale");
    let posta=null;try{posta=(typeof posta165==="function")?posta165(p,md):null;}catch(_e){}
    const L=String(posta||"");
    if(derby||/Derby|🔥/.test(L))F.add("derby");if(/Ex club/.test(L))F.add("ex");if(/infortunio/.test(L))F.add("rientro");
    if(/Contratto/.test(L))F.add("contratto");if(/Corsa al titolo/.test(L))F.add("titolo");if(/salvezza/i.test(L))F.add("salvezza");if(/A un gol dai/.test(L))F.add("traguardo");
    if((!t||t==="league")&&(p.week||1)>=6&&Array.isArray(p.standings)&&p.standings.some(x=>(x.pts||0)>0)&&typeof ordinaClassifica259==="function"){
      const st=ordinaClassifica259(p.standings,(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0)),cid=p.club&&p.club.id,i=st.findIndex(x=>x&&x.id===cid);
      if(i===0)F.add("primi");else if(i>=0&&i>=st.length-3)F.add("ultimi");}
    const op=(typeof CLUBS!=="undefined")?CLUBS.find(c=>c&&(md.opponentId?c.id===md.opponentId:c.n===md.opponentName)):null,mp=(p.club&&(p.club.p||p.club.prestige))||0;
    if(op&&mp&&pro){if((op.p||0)-mp>=8)F.add("sfavoriti");else if(mp-(op.p||0)>=8)F.add("favoriti");}
    if(pro&&op&&typeof ritrovi4027==="function"){const R=(ritrovi4027(p,op)||[]).filter(x=>x&&(x.tipo==="ex"||x.tipo==="compagno"));if(R.length){F.add("ritrovi");N.ex=R[0].n;}}}
  if(!pro){F.delete("contratto");F.delete("sfavoriti");F.delete("favoriti");}
  }catch(_e){}return{F,N};}
function riempi4078(q,N){if(!q||!/\{(n|ex)\}/.test(q.q||""))return q;const n=q.nk4078?N[q.nk4078]:null,ex=N.ex;
  if((/\{n\}/.test(q.q)&&n==null)||(/\{ex\}/.test(q.q)&&!ex))return null;
  return{...q,_q4078:q._q4078||q.q,q:String(q.q).replace(/\{n\}/g,String(n)).replace(/\{ex\}/g,String(ex))};}
/* fra le domande adatte, prima quelle mai fatte in carriera, poi quelle fatte da piu' tempo (un terzo della lista) */
function mai4078(pool,p){const c=(p&&p.ivMem183&&Array.isArray(p.ivMem183.c))?p.ivMem183.c:[];return (pool||[]).filter(q=>c.indexOf(hIv183(q))<0);}
function nuove4078(pool,p){if(_no4078()||!Array.isArray(pool)||pool.length<2)return pool;const c=(p&&p.ivMem183&&Array.isArray(p.ivMem183.c))?p.ivMem183.c:[];if(!c.length)return pool;
  const ix=q=>c.lastIndexOf(hIv183(q));const mai=pool.filter(q=>ix(q)<0);if(mai.length)return mai;
  const o=pool.slice().sort((a,b)=>ix(a)-ix(b));return o.slice(0,Math.max(1,Math.ceil(o.length/3)));}
/* LA CONFERENZA PRIMA DELLA PARTITA: prima le domande sulla situazione vera, poi le generiche; mai una gia' fatta nella stagione,
   prima quelle mai fatte in carriera. Seme: nome + stagione + settimana + avversario (nessun sorteggio libero). */
const _DEB4078=["casa","trasferta","dopoV","dopoP","dopoGol"];
function domandaPre4078(p,md,derby){try{
  const mem=memSetIv183(p),{F,N}=fattiPre4078(p,md,derby),u18=(p.proStatus||"u18")!=="pro";
  const okOld=q=>(q.ctx||[]).includes("prematch")&&!q.pv4078&&!temaChiusoSett2850(q,p)&&(!q.cond||(function(){try{return !!q.cond(p,{derby:derby||null});}catch(_e){return false;}})());
  const okNew=q=>(!u18||q.y===1)&&(q.pv4078||[]).every(k=>F.has(k));
  const libera=q=>!mem.has(hIv183(q));
  /* i fatti «deboli» (casa, trasferta, ultimo risultato) valgono quasi sempre: stanno con le generiche, non davanti a tutto */
  const deb=q=>(q.pv4078||[]).every(k=>_DEB4078.indexOf(k)>=0);
  const sit=IV_PRE4078.filter(q=>q.pv4078&&!deb(q)&&okNew(q)&&libera(q)).map(q=>riempi4078(q,N)).filter(Boolean);
  const gen=[...INTERVIEW_QS.filter(q=>okOld(q)&&libera(q)),...IV_PRE4078.filter(q=>(!q.pv4078||deb(q))&&okNew(q)&&libera(q)).map(q=>riempi4078(q,N)).filter(Boolean)];
  /* la situazione vera ha la precedenza due volte su tre, se c'e': una conferenza che parla solo di numeri stanca anche lei */
  const seed=(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|"+((md&&(md.opponentId||md.opponentName))||"")+"|pre4078";
  const sitM=mai4078(sit,p),genM=mai4078(gen,p);/* prima le mai fatte in carriera, anche a costo di lasciare la situazione a una generica */
  const A=sitM.length||genM.length?sitM:sit,B=sitM.length||genM.length?genM:gen;
  const usaSit=A.length&&(!B.length||hashStr(seed+"|sit")%3!==0);
  const pool=nuove4078(usaSit?A:B,p);if(!pool||!pool.length)return null;
  let q=_pickSeed183(pool,seed);if(q&&!q.pv4078)q=aggancio4078(q,p,null,seed);
  return{q,paper:NEWSPAPERS[hashStr(seed+"|carta")%NEWSPAPERS.length],fatti:[...F]};
}catch(_e){return null;}}
/* L'AGGANCIO DEL CRONISTA: un fatto vero detto prima della domanda, in tre voci. Solo sulle domande generiche, una volta su due,
   mai sullo stesso argomento della domanda. */
const AGG4078={
  digiuno:[["Sono {n} partite senza gol.","Ancora a secco: {n} partite.","Il gol ti manca da {n} partite, ma la gente ti aspetta."],/gol|segn|rete|porta|attacc|digiun/i],
  serieGol:[["In gol nelle ultime {n} partite.","{n} partite di fila in gol: adesso ti aspettano al varco.","{n} partite di fila in gol, e in città non si parla d'altro."],/gol|segn|rete|porta|serie|forma/i],
  serieV:[["{n} vittorie di fila.","{n} vittorie di fila: prima o poi la serie finisce.","{n} vittorie di fila, i tifosi sognano."],/vittori|vinc|vinto|sconfitt|serie|di fila|punti|classifica/i],
  serieS:[["{n} sconfitte di fila.","{n} sconfitte consecutive: qualcuno parla già di crisi.","{n} sconfitte di fila, ma la curva non vi ha lasciati soli."],/vittori|vinc|sconfitt|perso|serie|di fila|crisi|punti|classifica/i],
  primi:[["Siete in testa alla classifica.","Primi in classifica: adesso vi tocca restarci.","In testa alla classifica, e la città se lo gode."],/classifica|prim|testa|vetta|titolo|scudetto|punti/i],
  ultimi:[["Siete in fondo alla classifica.","Ultimi posti: il tempo stringe.","In fondo alla classifica, ma la gente crede ancora in voi."],/classifica|salvezza|retroc|fondo|zona calda|punti/i],
};
function aggancio4078(q,p,r,seed){try{if(_no4078()||!q||!p||q.pv4078||q._agg4078||(q.ctx||[]).some(c=>/^f_/.test(c)))return q;
  if(campionatoNonIniziato1024(p)&&!r)return q;
  const S=storia4078(p,r),testo=String(q.q||"")+" "+(q.a||[]).map(x=>x&&x.txt).join(" ");
  const cand=[];if(S.dig>=3&&_ATT4078(p))cand.push(["digiuno",S.dig]);if(S.ser>=2)cand.push(["serieGol",S.ser]);if(S.sv>=3)cand.push(["serieV",S.sv]);if(S.ss>=3)cand.push(["serieS",S.ss]);
  try{if((p.week||1)>=6&&Array.isArray(p.standings)&&p.standings.some(x=>(x.pts||0)>0)&&!(r&&/^(national|nationsCup|euroMondiale|euro|cup)/.test(String(r.context||"")))){const st=ordinaClassifica259(p.standings,(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0)),i=st.findIndex(x=>x&&x.id===(p.club&&p.club.id));
    if(i===0&&!classificaChiusa8(p))cand.push(["primi",0]);else if(i>=0&&i>=st.length-3&&!classificaChiusa8(p))cand.push(["ultimi",0]);}}catch(_e){}
  const ok=cand.filter(([k])=>!AGG4078[k][1].test(testo));if(!ok.length)return q;
  const h=hashStr(String(seed||"")+"|agg4078");if(h%2)return q;
  const [k,n]=ok[(h>>>1)%ok.length],frase=AGG4078[k][0][(h>>>3)%3].replace(/\{n\}/g,String(n));
  return{...q,_q4078:q._q4078||q._q378||q.q,_agg4078:k,q:frase+" "+q.q};}catch(_e){return q;}}
/* [giro 4078 · PO-4305, Antonio 01/01 «I club più importanti e grandi hanno anche una propria TV e radio, quindi ogni tanto, sempre in
   maniera armonica, fare delle interviste oppure degli eventi legati al club»] LA PARTE SEMPLICE: nei club grandi (prestigio 88 o piu',
   da professionista) una volta su tre l'intervista della settimana NON si aggiunge: la fa la TV o la radio del club al posto del
   giornale, con un tono di casa e una domanda legata a un fatto vero della stagione (gol, assist, presenze, ultima partita, serie).
   Stessa scena e stessi effetti tarati delle interviste di oggi (_E4078.pre). Niente fatto vero = niente TV (torna il giornale).
   Studio 3D del club ed eventi del club: dopo la produzione. Rosso __CPM_NO_G4078. */
const IV_TV4078=[
_iv4078(["weekly"],["tvGol"],"In redazione abbiamo contato i tuoi gol: sono {n} in stagione. Ce n'è uno a cui sei più affezionato?","Tutti, perché ognuno è arrivato grazie a un compagno.","L'ultimo. E il prossimo sarà ancora più bello.","Forse il primo: mi ha tolto un peso di dosso.","pre",0,"gol"),
_iv4078(["weekly"],["tvGol"],"{n} gol con la nostra maglia, quest'anno. Cosa provi quando senti lo stadio gridare il tuo nome?","Un'emozione che non si spiega. Cerco di ripagarla ogni domenica.","La pelle d'oca. E voglio sentirlo ancora tante volte.","Mi emoziono ancora, come il primo giorno.","pre",0,"gol"),
_iv4078(["weekly"],["tvAssist"],"{n} assist in stagione: qui in sede ti chiamano l'uomo in più. Ti piace servire i compagni?","Mi piace vincere: se il gol lo fa un altro, va benissimo.","Moltissimo. Un assist è un gol fatto in due.","Cerco solo di fare la scelta giusta per la squadra.","pre",0,"assist"),
_iv4078(["weekly"],["tvAssist"],"I compagni dicono che con te in campo arrivano palloni migliori. Sono {n} assist: a chi vuoi dedicarli?","A chi li ha trasformati in gol: il lavoro difficile l'hanno fatto loro.","A tutti i tifosi che ci seguono. Ne arriveranno altri.","Al mister, che mi ha chiesto di guardare di più i compagni.","pre",0,"assist"),
_iv4078(["weekly"],["tvPres"],"Sono già {n} partite con questa maglia in stagione. Cosa ti dice la gente quando ti incontra in città?","Mi chiedono di non mollare mai. È quello che provo a fare.","Mi chiedono un trofeo. E io voglio regalarglielo.","Mi salutano come uno di famiglia. È la cosa più bella.","pre",0,"pres"),
_iv4078(["weekly"],["tvPres"],"{n} presenze in stagione: ormai sei di casa. Com'è una tua giornata qui al centro sportivo?","Lavoro, ascolto lo staff e cerco di migliorare ogni giorno.","Arrivo presto e vado via tardi. Qui non si regala niente.","Tanta fatica e tante risate con i compagni. Qui sto bene.","pre",0,"pres"),
_iv4078(["weekly"],["tvV"],"Dopo l'ultima vittoria i tifosi hanno riempito i nostri messaggi. Vuoi salutare chi ci sta ascoltando?","Grazie a tutti: quella vittoria è anche vostra.","Ciao a tutti! Tenetevi pronti, che non abbiamo finito.","Grazie davvero. Sentirvi vicini ci dà una forza enorme.","pre",0),
_iv4078(["weekly"],["tvV"],"Un'altra vittoria da raccontare. Qual è il momento della partita che ti porti a casa?","L'abbraccio di squadra alla fine. Quello non si vede in televisione.","Il fischio finale, con lo stadio in piedi.","Un recupero difensivo: sembrano piccole cose, ma contano.","pre",0),
_iv4078(["weekly"],["tvS"],"L'ultima è andata male, e tanti tifosi ci chiedono come stai. Cosa vuoi rispondergli?","Sto bene, e sono già concentrato sulla prossima. Grazie per il pensiero.","Arrabbiato, ma con la voglia giusta. La prossima sarà diversa.","Dispiaciuto. Ma il loro affetto in questi giorni mi aiuta tanto.","pre",0),
_iv4078(["weekly"],["tvSerieV"],"{n} vittorie di fila: in sede si respira un'aria speciale. Com'è lo spogliatoio in questi giorni?","Sereno e concentrato. Nessuno si sente arrivato.","Carico. Si sente che possiamo fare qualcosa di grande.","Unito come non mai. Ed è il merito più bello.","pre",0,"sv"),
_iv4078(["weekly"],["tvDig"],"I tifosi ci scrivono per dirti di non mollare: {n} partite senza gol non cambiano quello che pensano di te. Cosa vuoi dirgli?","Grazie. Il gol tornerà, intanto lavoro per la squadra.","Che li ripagherò presto. Questa fiducia me la ricordo.","Che mi fanno commuovere. Non li deluderò.","pre",0,"dig"),
_iv4078(["weekly"],["tvGol"],"Stasera in radio facciamo il gioco delle domande dei tifosi. La più votata: «Come si fa a segnare {n} gol in una stagione?»","Con dei compagni che ti cercano sempre. Senza di loro non si fa.","Con la fame. Ogni pallone in area è un'occasione.","Con tanto allenamento e un po' di fortuna, non lo nego.","pre",0,"gol"),
];
function tvClub4078(p){try{
  if(_no4078()||!p||(p.proStatus||"u18")!=="pro"||!p.club||campionatoNonIniziato1024(p))return null;
  const pr=(p.club.p!=null?p.club.p:p.club.prestige)|0;if(pr<88)return null;
  const h=hashStr((p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|tv4078");if(h%3)return null;
  const S=storia4078(p,null),sn=(p.season||1),L=((p.matchHistory)||[]).filter(m=>m&&(m.season||sn)===sn);
  const gol=p.goals!=null?(p.goals|0):L.reduce((a,m)=>a+(m.goals|0),0),ass=p.assists!=null?(p.assists|0):L.reduce((a,m)=>a+(m.assists|0),0),pres=L.filter(m=>m.rating!=null&&!m.injured).length;
  const F=new Set(),N={gol,assist:ass,pres,sv:S.sv,dig:S.dig};
  if(gol>=3)F.add("tvGol");if(ass>=3)F.add("tvAssist");if(pres>=10)F.add("tvPres");if(S.ultimo==="v")F.add("tvV");if(S.ultimo==="s")F.add("tvS");
  if(S.sv>=3)F.add("tvSerieV");if(S.dig>=4&&_ATT4078(p))F.add("tvDig");
  const mem=memSetIv183(p);let pool=IV_TV4078.filter(q=>(q.pv4078||[]).every(k=>F.has(k))&&!mem.has(hIv183(q)));if(!pool.length)return null;
  pool=nuove4078(pool,p);const q=riempi4078(pool[(h>>>2)%pool.length],N);if(!q)return null;
  const c=p.club,nf=String(c.n||c.name||"Club"),nome=nf.length<=16?nf:(nomeCorto296(c)||nf),radio=(h>>>5)%2===1;
  return{q,paper:{id:"tv4078",tv4078:1,name:radio?("Radio "+nome):(nome+" TV"),short:radio?"Radio":"TV",color:c.c||"#0099d6",e:radio?"📻":"📺",tone:"casa"}};
}catch(_e){return null;}}
/* [giro 911 · PO-598 pezzo 1 di 2 — Antonio 21/11 «Sì, in un vagone dopo»: infortuni dei compagni] STATO FISICO DELLA ROSA.
   MISURATO: la rosa (generateTeamRoster, src/09) porta solo nome, ruolo, linea e numero; nessun compagno ha una condizione, una
   fragilita' o un infortunio, quindi il rischio dell'eroe non si puo' applicare a nessun altro. ORA il salvataggio porta
   `player.statoRosa911` = {v:1, club:<id del club>, s:<stagione>, g:{<nome>:{c,r,i}}} con UNA voce per ognuno dei 22 compagni
   (lo slot 10 della rosa e' l'eroe e resta fuori):
     c  condizione 0..100 (all'arrivo 84..100, dal seme club+nome)
     r  fragilita' 0,70..1,30 (moltiplicatore del rischio che usera' il pezzo 2; fissa per giocatore, dal seme club+nome)
     i  infortunio: null (il pezzo 2 lo riempira' con {tipo,sett})
   DETERMINISTICO (solo hashStr, mai Math.random) e SENZA EFFETTI: nessuno lo legge, ne' la partita ne' la formazione.
   La rosa non si tocca (il giro 886 la cambia per gli stranieri): lo stato si allinea per NOME, quindi chi arriva prende una voce
   nuova, chi resta tiene la sua (un infortunio lungo del pezzo 2 passera' l'estate), chi parte esce, e al cambio di club si
   riparte dalla rosa nuova. Campo ADDITIVO, nessun salto di SAVE_VERSION: migratePlayer lo crea o lo ripara al caricamento, e
   CareerApp lo riallinea quando cambiano club o stagione. Rosso window.__CPM_NO_G911: nessuno stato, nessun campo scritto. */
function _no911(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G911;}catch(_e){return false;}}
function _mix911(h){h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;h=Math.imul(h^(h>>>16),0x45d9f3b)>>>0;return (h^(h>>>16))>>>0;}
function voceFisica911(clubId,nome){const h=_mix911(hashStr("fisico911|"+String(clubId||"x")+"|"+String(nome||"")));
  return {c:84+(h%17),r:Math.round((0.70+((_mix911(h^0x9e3779b9)%61)/100))*100)/100,i:null};}
/* la voce e' sana se ha i tre campi nei loro intervalli: una voce rotta si rifa' dal seme (stesso valore dell'arrivo) */
function _voceOk911(v){return !!v&&typeof v==="object"&&typeof v.c==="number"&&v.c>=0&&v.c<=100&&typeof v.r==="number"&&v.r>=0.5&&v.r<=1.5&&(v.i===null||typeof v.i==="object");}
function statoRosa911(club,season,prev){if(!club)return null;
  const id=String(club.id||club.n||"x"),s=Math.max(1,season||1);let ros=[];try{ros=generateTeamRoster(club,s)||[];}catch(_e){ros=[];}
  const vec=(prev&&prev.v===1&&prev.club===id&&prev.g&&typeof prev.g==="object")?prev.g:{};const g={};
  ros.forEach((q,k)=>{if(k===10||!q||!q.name)return;g[q.name]=_voceOk911(vec[q.name])?vec[q.name]:voceFisica911(id,q.name);});
  /* [giro 914] il segnalibro della settimana (`t`, vedi passoRosa914) resta finche' restano club e stagione */
  const t=(prev&&prev.v===1&&prev.club===id&&prev.s===s&&prev.t&&typeof prev.t==="object")?prev.t:null;
  return t?{v:1,club:id,s,g,t}:{v:1,club:id,s,g};}
/* null = gia' allineato (o rosso, o niente club); altrimenti il player col campo nuovo. Puro. */
function allineaStatoRosa911(p){if(_no911()||!p||!p.club)return null;
  const cur=p.statoRosa911,nx=statoRosa911(p.club,p.season||1,cur);if(!nx)return null;
  if(cur&&JSON.stringify(cur)===JSON.stringify(nx))return null;return {...p,statoRosa911:nx};}
if(typeof window!=='undefined'){window.__CPM_STATO911=statoRosa911;window.__CPM_ALLINEA911=allineaStatoRosa911;}
/* [giro 914 · PO-598 pezzo 2 di 2 — Antonio 21/11 «Sì, in un vagone dopo»: «stesso rischio dell'eroe sugli 11 titolari (~6 infortuni
   di compagni a stagione) e formazione che cambia»] GLI INFORTUNI DEI COMPAGNI.
   MISURATO prima: lo stato del giro 911 (c condizione, r fragilita', i infortunio) c'era ma nessuno lo leggeva: 0 infortuni di compagni
   in qualunque carriera, e l'undici in campo era sempre lo slot 0..9 di generateTeamRoster.
   ORA:
   (1) passoRosa914(p, rischio): per OGNI settimana passata (segnalibro statoRosa911.t = {s,w}, l'ultima settimana gia' contata), se
       in quella settimana il club aveva una partita in calendario, i 10 compagni titolari IN CAMPO (rosaInCampo914, slot 0..9: l'eroe
       e' lo slot 10 e ha il suo sistema) tirano l'infortunio con LA STESSA FUNZIONE DELL'EROE (rischio310 di CareerApp, passata qui:
       se cambia quella dell'eroe cambia anche questa) sulla fatica di partita = 100 - condizione + 12..22 (il carico virtuale di
       simInjuryRoll), per la quota di minuti di un titolare (QUOTA914, tarata sul «circa 6») e per la fragilita' r del giocatore.
       Gravita' e durate: le stesse bande di simInjuryRoll (lieve 1-2 sett., medio 3-5, grave 6-12 solo con fatica oltre 82).
       Poi ogni settimana: un infortunato scala di una settimana (a 0 torna disponibile), i sani recuperano 16 di condizione,
       i titolari pagano il carico della partita.
       Il passo NON dipende da come e' stata vissuta la settimana (Simula, Avanza, partita dal vivo): lo fa CareerApp una volta sola
       quando la settimana cambia, quindi i tre percorsi danno lo stesso esito per costruzione. Seme: club+stagione+settimana
       (solo seededRng/hashStr, mai Math.random).
       Cambio di stagione: l'estate vale 8 settimane di recupero (condizione piena, infortuni scalati di 8).
   (2) rosaInCampo914(rosa, p): nella rosa del club dell'eroe, un titolare infortunato (slot 0..9) cede il posto alla prima riserva
       sana dello stesso ruolo, poi dello stesso reparto, poi jolly/under-21 (mai un portiere fuori dalla porta, mai il portiere
       di riserva fuori dalla porta: se anche lui e' fuori, il titolare stringe i denti e resta). Il sostituto prende ruolo e linea dello slot e porta il SUO nome e il SUO numero (o914 = slot
       d'origine, letto da rosaConEroe600); l'infortunato va al posto della riserva. Formazioni, cronaca, highlight, pagelle e
       rigorista della partita leggono tutti la rosa di LiveMatch, che passa da qui.
   (3) Diario: una voce per ogni infortunio («🚑 Infortunio in squadra») e una per il rientro dopo 3 settimane o piu'.
   Rosso window.__CPM_NO_G914: nessun infortunio, nessuno scambio, l'undici di sempre. */
/* quota di minuti del titolare: l'UNICA manopola della taratura. Con 0,8 (tre cambi a partita) la misura dava 7,3 infortuni a
   stagione (1.008 stagioni, tutti i club); il PO ha chiesto «circa 6»: 0,65. */
const QUOTA914=0.65;
function _no914(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G914;}catch(_e){return false;}}
const _REP914=r=>{const s=String(r||"").toLowerCase();if(/portiere|^gk$|^por$/.test(s))return "P";if(/difensore|terzino|centrale|libero/.test(s))return "D";
  if(/mediano|centrocampista|mezzala|trequartista|regista/.test(s))return "C";if(/ala|centravanti|attaccante|punta/.test(s))return "A";return "J";};
function _ferito914(st,nome){const v=st&&st.g&&st.g[nome];return !!(v&&v.i&&typeof v.i==="object"&&(v.i.sett|0)>0);}
/* la rosa INTERA (23) del club dell'eroe con gli infortunati fuori dall'undici; un'altra rosa torna identica */
function rosaInCampo914(rosa,p){try{
  if(_no914()||!Array.isArray(rosa)||rosa.length<12||!p||!p.club)return rosa;const st=p.statoRosa911;
  if(!st||st.v!==1||st.club!==String(p.club.id||p.club.n||"x"))return rosa;
  if(!rosa.slice(0,10).some(q=>q&&_ferito914(st,q.name)))return rosa;
  const out=rosa.slice(),usati=new Set();
  for(let i=0;i<10;i++){const q=out[i];if(!q||!_ferito914(st,q.name))continue;
    const rep=_REP914(q.role),cand=[];
    for(let j=11;j<out.length;j++){const b=out[j];if(!b||usati.has(j)||_ferito914(st,b.name))continue;const rb=_REP914(b.role);
      if(rep==="P"?rb!=="P":rb==="P")continue;/* il portiere solo fra i pali */
      const sc=(b.role===q.role?0:rb===rep?1:rb==="J"?2:3);cand.push([sc,j]);}
    if(!cand.length)continue;cand.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const j=cand[0][1];usati.add(j);const b=out[j];
    const tit={...b,role:q.role,o914:j,sost914:q.name};if(q.ln!=null)tit.ln=q.ln;else delete tit.ln;
    const fuori={...q,role:b.role,o914:i,inf914:true};delete fuori.ln;
    out[i]=tit;out[j]=fuori;}
  return out;}catch(_e){return rosa;}}
/* un passo di settimana: null se non c'e' niente da fare, altrimenti {statoRosa911, diario:[...], nuovi:[...]} */
function passoRosa914(p,rischio){try{
  if(_no914()||!p||!p.club)return null;const al=allineaStatoRosa911(p),q=al||p;const st=q.statoRosa911;if(!st||st.v!==1||!st.g)return al?{statoRosa911:st,diario:[],nuovi:[]}:null;
  const s=q.season||1,w=q.week||1;let g={};Object.keys(st.g).forEach(k=>{const v=st.g[k];g[k]={...v,i:v.i?{...v.i}:null};});
  const diario=[],nuovi=[];
  const t=st.t;
  if(!t||t.s!==s){/* primo passo della stagione (o di un club nuovo): l'estate e' recupero, segnalibro alla settimana corrente */
    if(t&&t.s<s)Object.keys(g).forEach(k=>{const v=g[k];v.c=100;if(v.i){v.i.sett=Math.max(0,(v.i.sett|0)-8);if(!v.i.sett)v.i=null;}});
    return {statoRosa911:{...st,g,t:{s,w}},diario,nuovi};}
  if(w<=t.w)return al?{statoRosa911:st,diario,nuovi}:null;
  const ris=typeof rischio==="function"?rischio:((mf,fx,qq)=>(0.025+0.0004*Math.max(0,mf-40)+(mf>82?0.03:0))*fx*qq);
  const cid=String(st.club),ros=(()=>{try{return generateTeamRoster(q.club,s)||[];}catch(_e){return[];}})();
  const ruolo={};ros.forEach(x=>{if(x&&x.name)ruolo[x.name]=x.role;});
  for(let wk=t.w;wk<w&&wk<t.w+40;wk++){
    const gioca=(q.calendar||[]).some(m=>m&&m.week===wk&&!m.rinviata107);
    if(gioca){
    /* (a) la partita della settimana: i dieci compagni in campo */
    const xi=rosaInCampo914(ros,{...q,statoRosa911:{...st,g}}).slice(0,10);
    const r=seededRng(hashStr("inf914|"+cid+"|"+s+"|"+wk)^0x5bd1e995);
    xi.forEach(x=>{if(!x||!x.name||!g[x.name])return;const v=g[x.name];if(v.i)return;
      const carico=12+Math.round(r()*10),mf=Math.max(0,Math.min(100,(100-(v.c|0))+carico)),roll=r(),sev=r(),dur=r();
      v.c=Math.max(0,(v.c|0)-carico);
      if(!(roll<ris(mf,1,QUOTA914)*(+v.r||1)))return;
      let sett,tipo;if(mf>82&&sev<0.07){sett=6+Math.round(dur*6);tipo=sev<0.035?"frattura":"distorsione";}
      else if(sev<0.40){sett=3+Math.round(dur*2);tipo="stiramento";}else{sett=1+Math.round(dur);tipo="contusione";}
      v.i={tipo,sett,tot:sett,s,w:wk};nuovi.push({nome:x.name,ruolo:x.role,tipo,sett,s,w:wk});
      diario.push({season:s,week:wk,type:"story",e:"🚑",headline:`Infortunio in squadra: ${x.name}`,body:`${x.name} (${x.role}) si è fermato per ${tipo==="contusione"?"una contusione":tipo==="stiramento"?"uno stiramento":tipo==="frattura"?"una frattura":"una distorsione"}: fuori ${sett===1?"una settimana":sett+" settimane"}. Il mister schiera una riserva.`,color:"#dc2626"});});}
    /* (b) a fine settimana chi era fuori scala di una (non chi si e' fatto male in questa), i sani recuperano */
    Object.keys(g).forEach(k=>{const v=g[k];if(v.i&&!(v.i.s===s&&v.i.w===wk)){const tot=v.i.tot|0;v.i.sett=Math.max(0,(v.i.sett|0)-1);
      if(!v.i.sett){const _sg1782=!!v.i.saga1782;v.i=null;if(tot>=3&&!_sg1782)diario.push({season:s,week:wk+1,type:"story",e:"💪",headline:`${k} torna disponibile`,body:`Dopo ${tot} settimane fuori, il compagno (${ruolo[k]||"compagno"}) rientra in gruppo.`,color:"#16a34a"});}}
      else if(!v.i)v.c=Math.min(100,(v.c|0)+16);});
  }
  try{if(typeof window!=='undefined'&&(window.__CPM_INF914||(typeof _CPM_TEST!=="undefined"&&_CPM_TEST)))(window.__CPM_INF914=window.__CPM_INF914||[]).push(...nuovi);}catch(_e){}
  return {statoRosa911:{...st,g,t:{s,w}},diario,nuovi};}catch(_e){return null;}}
if(typeof window!=='undefined'){window.__CPM_ROSA914={campo:rosaInCampo914,passo:passoRosa914};}
/* [giro 918 · PO-1118] LA SERIE DEI RIGORI E LA SERATA DI PRESENTAZIONE NON NOMINANO UN COMPAGNO INFORTUNATO. Le due scene prendevano i nomi dalla rosa
   intera, senza passare dalla lista dei disponibili del giro 914. Ora: ferito918(p,nome) dice se il compagno e' fuori (stesso stato statoRosa911 di
   rosaInCampo914); disponibili918(rosa,p) = la rosa di rosaInCampo914 senza nessun infortunato (anche fra le riserve). Un'altra rosa torna identica.
   Rosso window.__CPM_NO_G918: le scene tornano alla rosa di prima (anche i guardiani, che provano l'esito rosso). */
/* [giro 1782 · PO-2009] IL CAPITANO DELLA SAGA «LA FASCIA» E' DAVVERO FUORI. MISURATO (carriera vera, S5 W23-28): la saga diceva
   «Crociato, si teme» e lo faceva rientrare dopo cinque settimane, mentre la rosa non sapeva niente: il capitano giocava e la
   settimana dopo il diario lo dava fuori «per una contusione: 2 settimane». Ora fermo1782(p,nome,sett) lo segna infortunato nello
   stato della rosa (stesso statoRosa911 dei giri 911/914: esce dall'undici, nessun secondo infortunio) per le settimane della saga, e il
   rientro lo racconta la saga (niente «torna disponibile» doppio). Rosso window.__CPM_NO_G1782. */
function fermo1782(p,nome,sett){try{if((typeof window!=='undefined'&&window.__CPM_NO_G1782)||_no914()||!p||!p.club||!nome)return null;
  const al=allineaStatoRosa911(p),q=al||p,st=q.statoRosa911;if(!st||st.v!==1||!st.g||!st.g[nome])return null;
  const g={...st.g},s=q.season||1,w=q.week||1;g[nome]={...g[nome],i:{tipo:"distorsione",sett,tot:sett,s,w,saga1782:true}};
  return {statoRosa911:{...st,g}};}catch(_e){return null;}}
function _no918(){try{return typeof window!=='undefined'&&!!window.__CPM_NO_G918;}catch(_e){return false;}}
function ferito918(p,nome){try{if(_no918()||_no914()||!p||!p.club||!nome)return false;const st=p.statoRosa911;
  if(!st||st.v!==1||st.club!==String(p.club.id||p.club.n||"x"))return false;return _ferito914(st,nome);}catch(_e){return false;}}
function disponibili918(rosa,p){try{if(_no918()||!Array.isArray(rosa))return rosa;return rosaInCampo914(rosa,p).filter(q=>q&&!ferito918(p,q.name));}catch(_e){return rosa;}}
/* i nove battitori della serie dei rigori di casa (gli ultimi nove dopo il portiere), fra chi e' disponibile: l'UNICA sorgente, la usano LiveMatch e il guardiano */
function nomiRigoristi918(rosa,p){const r=disponibili918(rosa||[],p)||[];return r.slice(1).map(x=>x&&x.name).filter(Boolean).slice(-9);}
/* [PO-1119] LA FOTO DI SQUADRA DEL RITIRO (_nomi489, src/18) passa dalla stessa lista dei disponibili: niente infortunati fra i compagni in posa. Rosso window.__CPM_NO_G919. */
function disponibili919(rosa,p){try{if(typeof window!=='undefined'&&window.__CPM_NO_G919)return rosa;return disponibili918(rosa,p);}catch(_e){return rosa;}}
if(typeof window!=='undefined'){window.__CPM_DISP918={foto:disponibili919,ferito:ferito918,disponibili:disponibili918,rigoristi:nomiRigoristi918};}
/* [giro 853 · PO-956 «I tuoi seguaci sui social», pezzo 1 di 2 — idea accettata da Antonio 07/12 21:10 «Sì, in coda»]
   UN CONTATORE DI SEGUACI legato a partite, eventi e trasferimenti, e UN POST dopo le partite importanti col tono che scegli.
   Un solo punto d'ingresso, `allinea853(p)`: si deriva dallo stato (partite nuove in matchHistory, popolarita' cambiata, club
   cambiato) invece di toccare i tre percorsi della settimana, quindi vale per partita giocata, simulata e avanzata allo stesso
   modo. E' idempotente: chiamata due volte sullo stesso stato restituisce lo stesso oggetto. Tutto seedato (hashStr), niente
   Math.random. Campo nuovo `player.social` riempito da solo al primo passaggio: nessun bump di SAVE_VERSION.
   Nessun social reale: si parla di «post», «seguaci», «commenti»; i nomi dei tifosi sono inventati.
   Rosso __CPM_NO_G853 = niente contatore, niente post (il gioco di prima). */
function _g853(){return !(typeof window!=='undefined'&&window.__CPM_NO_G853);}
function seguaciIniziali853(p){const pop=clamp(+(p&&p.popularity)||20,0,100);return Math.round(300+pop*pop*30);}
function seguaci853(p){return(p&&p.social&&p.social.n>0)?p.social.n:seguaciIniziali853(p);}
function fmtSeguaci853(n){n=Math.max(0,Math.round(+n||0));
  if(n<1000)return String(n);
  if(n<1e6){const k=n/1000;return(k<100?k.toFixed(1):String(Math.round(k))).replace(".",",").replace(/,0$/,"")+" mila";}
  const m=n/1e6;return(m<10?m.toFixed(1):String(Math.round(m))).replace(".",",").replace(/,0$/,"")+" mln";}
function importante853(m){return !!(m&&m.rating!=null&&!m.injured&&!m.svincolato&&!m.squalificato&&(m.cup||m.euro||(m.goals|0)>=2||(+m.rating||0)>=8));}
/* il tetto morbido: piu' sei famoso piu' in alto puoi arrivare (popolarita' 20 ≈ 2,6 mln, 100 ≈ 60 mln) */
function _sat853(n,pop){const cap=2e5+pop*pop*6000;return Math.max(0.25,1-n/cap);}
function deltaPartita853(n,m,pop){
  if(!m||m.rating==null||m.injured||m.svincolato||m.squalificato)return 0;
  const r=+m.rating||6;
  let pct=0.002+(m.goals|0)*0.012+(m.assists|0)*0.006+Math.max(0,r-6.5)*0.006+(m.won?0.003:0)-(r<5.5?0.004:0);
  if(importante853(m))pct*=1.6;
  if(m.simulated)pct*=0.6;
  if(pct>0)pct*=_sat853(n,pop);
  return Math.round(n*pct+(m.goals|0)*40);}
function _clubId853(p){const c=p&&p.club;return c?String(c.id||c.n||c.name||""):"";}
/* [giro 1484 · PO-1714] la popolarita' cambia piu' volte nella stessa settimana (galà, premi, fine stagione): una voce sola
   «Se ne parla…» per settimana, coi seguaci sommati. Prima: tre righe uguali in fila nel riquadro Seguaci del Profilo, che
   spingevano fuori le partite. Rosso __CPM_NO_G1484 = una riga per cambio, come prima. */
function unisci1484(a){if(typeof window!=='undefined'&&window.__CPM_NO_G1484)return a;const out=[];
  for(const u of a){const v=out[out.length-1];
    if(v&&u&&v.sn===u.sn&&v.wk===u.wk&&v.t===u.t&&/^(Se ne parla|Periodo opaco)/.test(u.t||"")&&Math.sign(v.d)===Math.sign(u.d)){out[out.length-1]={...v,d:(v.d||0)+(u.d||0)};continue;}
    out.push(u);}
  return out;}
function allinea853(p){try{
  if(!_g853()||!p)return p;
  const s=p.social||{},sn=p.season||1,mh=p.matchHistory||[],pop=clamp(+p.popularity||20,0,100),cid=_clubId853(p),cP=+(p.club&&p.club.p)||0;
  let n=s.n>0?s.n:seguaciIniziali853(p),visti=!p.social?mh.length/* primo passaggio (salvataggio vecchio): il punto di partenza viene dalla popolarita', le partite gia' giocate non si ricontano */:(s.sn===sn)?(s.visti|0):0;if(visti>mh.length)visti=mh.length;
  let pend=s.pend||null;const ult=[];
  mh.slice(visti).forEach(m=>{const d=deltaPartita853(n,m,pop);n+=d;
    if(d)ult.push({sn,wk:m.week||p.week||1,d,t:(m.won?"Vittoria":m.drew?"Pareggio":"Sconfitta")+" con "+(m.opponent||"l'avversario")+((m.goals|0)>0?` · ${m.goals} gol`:"")});
    if(importante853(m))pend={sn,wk:m.week||p.week||1,opp:m.opponent||"",hs:m.homeScore,as:m.awayScore,g:m.goals|0,a:m.assists|0,r:+m.rating||6,won:!!m.won,drew:!!m.drew,cup:!!m.cup,euro:!!m.euro};});
  if(s.pop!=null&&pop!==s.pop){const d=Math.round(n*(pop-s.pop)*0.004*(pop>s.pop?_sat853(n,pop):1));n+=d;if(d)ult.push({sn,wk:p.week||1,d,t:pop>s.pop?((typeof window!=="undefined"&&window.__CPM_NO_G2486)?"Se ne parla: la tua popolarita' sale":"Se ne parla: la tua popolarità sale"):((typeof window!=="undefined"&&window.__CPM_NO_G2486)?"Periodo opaco: la popolarita' cala":"Periodo opaco: la popolarità cala")});}/* [giro 2486] accento vero (era l'apostrofo, a schermo nel riquadro Seguaci) */
  if(s.club&&cid&&s.club!==cid){const d=Math.round(n*(0.04+Math.max(0,cP-(+s.clubP||0))/250)*_sat853(n,pop));n+=d;ult.push({sn,wk:p.week||1,d,t:"Trasferimento a "+((p.club&&(p.club.n||p.club.name))||"un club nuovo")});}
  /* [giro 1059 · PO-1252] il saluto ai tifosi: quando il club cambia, davanti c'e' l'istantanea del club di prima (s.up) e il post di addio nasce da li' */
  const _g=_g1059()&&s.club&&cid&&s.club!==cid&&s.up&&s.up.cid===s.club;
  let addio=null;if(_g){addio=addio1059(p,s.up,n);if(addio){n+=addio.d;ult.push({sn,wk:p.week||1,d:addio.d,t:"Saluto ai tifosi di "+addio.club});}}
  const up=istantanea1059(p,cid,s.up);
  n=Math.max(100,Math.round(n));
  if(p.social&&s.n===n&&s.sn===sn&&(s.visti|0)===mh.length&&s.pop===pop&&s.club===cid&&s.pend===pend&&(!_g1059()||JSON.stringify(s.up)===JSON.stringify(up)))return p;
  return{...p,social:{...s,n,sn,visti:mh.length,pop,club:cid,clubP:cP,pend,...(_g1059()?{up}:{}),ult:unisci1484([...ult.reverse(),...(s.ult||[])]).slice(0,5),post:addio?[addio.post,...(s.post||[])].slice(0,5):(s.post||[])},
    ...(addio?{log:[`📣 Saluto ai tifosi di ${addio.club}: +${fmtSeguaci853(addio.d)} seguaci.`,...(p.log||[])].slice(0,60)}:{})};
}catch(e){return p;}}
/* [giro 1059 · PO-1252 «Post di arrivederci ai tifosi quando lascio una squadra»] il saluto riusa il feed del giro 853: nessun sistema
   nuovo, nessun effetto su morale, fiducia o impulsi (solo il contatore dei seguaci, in piccolo). Un solo punto d'ingresso: allinea853
   tiene l'ISTANTANEA del club (nome, stagione d'arrivo, ultima stagione vista, scadenza, svincolo, lista cessioni, giovanili, prestito) e,
   quando il club cambia, il post nasce da quella del club che lasci. Il motivo si legge dallo stato: giovanili (salto in prima squadra) ·
   fine prestito · prestito · scadenza (contratto finito o svincolato) · cessione (eri in lista) · passaggio. Il testo dipende da club,
   anni, trofei (player.trophies col nome del club) e motivo; seedato (hashStr), nessun nome reale. Rosso __CPM_NO_G1059 = nessun saluto. */
function _g1059(){return !(typeof window!=='undefined'&&window.__CPM_NO_G1059);}
function istantanea1059(p,cid,prev){
  const c=(p&&p.club)||{},sn=(p&&p.season)||1,stesso=!!(prev&&prev.cid===cid);
  let da=stesso&&prev.da?prev.da:0;
  if(!da){/* club nuovo (o salvataggio vecchio): arrivo = questa stagione; per un salvataggio vecchio si risale la storia dello stesso club */
    da=sn;if(!prev){const nm=c.n||c.name||"",h=(p.history||[]).filter(x=>x&&x.club===nm).map(x=>+x.season||0).filter(Boolean);if(h.length)da=Math.min(da,...h);}}
  return{cid,cn:c.n||c.name||"",cm:c.name||c.n||"",da,sl:sn,sc:(p.contract&&+p.contract.expiresAtSeason)||0,ex:!!p.contractExpired,tl:!!p.transferListed,cu:!!(c.isU18||(p.proStatus||"u18")!=="pro"),ln:!!p.loan};}
function motivo1059(old,p){
  if(old.cu)return"giovanili";
  if(old.ln&&!p.loan)return"finePrestito";
  if(p.loan&&!old.ln)return"prestito";
  if(old.ex||(old.sc&&(p.season||1)>old.sc))return"scadenza";
  if(old.tl)return"cessione";
  return"passaggio";}
const ADDIO1059={
  passaggio:["Dopo {A} a {club} è arrivato il momento di una nuova sfida. Grazie a tutti, vi porto nel cuore.{T}","Lascio {club} dopo {A}. Non è un addio freddo: qui ho imparato tanto.{T} Grazie, tifosi.","Ci sono scelte che fanno male. Dopo {A} saluto {club} e la sua gente.{T}"],
  cessione:["Il club ha deciso di cedermi e io rispetto la scelta. Dopo {A} a {club} resta la gratitudine per voi.{T}","Si chiude il capitolo {club}: {A} di sacrifici e di sorrisi. Grazie per il calore, sempre.{T}","Non è stata una mia scelta, ma vi ringrazio per {A} insieme a {club}.{T}"],
  scadenza:["Il contratto è finito e le strade si separano. {A} a {club}: grazie di tutto, tifosi.{T}","Finisce qui con {club} dopo {A}. Me ne vado a testa alta, grazie per ogni coro.{T}","Il tempo a {club} è scaduto, ma i ricordi restano. Grazie per il tempo passato insieme ({A}).{T}"],
  prestito:["Parto in prestito, ma non è un addio: {club} resta casa mia. Ci rivediamo presto.{T}","Vado a farmi le ossa altrove. Dopo {A} a {club} prometto di tornare più forte.{T}"],
  finePrestito:["Il prestito è finito: grazie a {club} e ai suoi tifosi per questo tempo insieme ({A}).{T}","Si torna indietro, ma i giorni a {club} non li dimentico. Grazie di cuore!{T}"],
  giovanili:["Salgo in prima squadra: dopo {A} con {club} è il giorno del grande salto. Grazie a chi mi ha cresciuto.{T}","Il settore giovanile resta la mia prima casa. {A} con {club}: grazie a tutti, da qui si parte.{T}"]};
const COMM1059={
  passaggio:["Grazie di tutto, sei stato uno di noi ❤️","Peccato, ti avremmo voluto ancora qui","In bocca al lupo per la nuova avventura 👏","Non ti dimentichiamo, torna a trovarci","La curva ti saluta, qualunque maglia indosserai","Ci mancherai in campo e fuori"],
  cessione:["Il club non doveva lasciarti andare","Decisioni che non capiremo mai... grazie comunque","Hai dato tutto, nessuno può dirti niente","Ti aspettiamo da avversario, ma col rispetto di sempre","Grazie per ogni partita 👏","Che peccato, eri uno di noi"],
  scadenza:["Finisce un ciclo, grazie di cuore","Rispetto per come te ne vai, a testa alta","Il rinnovo non è arrivato, che peccato","Grazie per le giornate belle e per quelle difficili","La porta di casa resta aperta 🚪","In bocca al lupo!"],
  prestito:["Torna presto, ti aspettiamo!","Fatti le ossa e poi rientra più forte 💪","Il tuo posto qui non lo prende nessuno","Buona fortuna, la curva ti segue anche da lontano","Vai e spacca tutto!","Ci vediamo a fine stagione"],
  finePrestito:["Grazie per averci regalato questa stagione","Eri uno di noi, anche se solo per un po'","Torna a trovarci quando vuoi","È stato un piacere averti qui 👏","Ti seguiremo da lontano","Con te in campo si sognava"],
  giovanili:["Il vivaio è orgoglioso di te 👏","Dalle giovanili alla prima squadra, che storia!","Fai vedere a tutti chi sei","Ti ricordiamo ragazzino, ora sei un professionista","Orgoglio puro ❤️","Non montarti la testa, ma goditela!"]};
function anni1059(old,p){const a=Math.max(1,((old.sl||p.season||1)-(old.da||old.sl||1))+1);return a===1?"un anno":a+" anni";}
function trofei1059(old,p){const nn=[old.cn,old.cm].filter(Boolean);return(p.trophies||[]).filter(t=>t&&nn.includes(t.club)&&!t.isNational&&(+t.season||0)>=(old.da||0)).length;}
function addio1059(p,old,n){try{
  const mot=motivo1059(old,p),club=old.cm||old.cn||"il club",A=anni1059(old,p),nt=trofei1059(old,p);
  const T=nt===0?"":nt===1?" Un trofeo vinto insieme.":" "+nt+" trofei vinti insieme.";
  const seed=(p.name||"")+"|"+(p.season||1)+"|"+(p.week||1)+"|"+old.cid+"|"+mot+"|addio1059";
  const lista=ADDIO1059[mot]||ADDIO1059.passaggio,txt=lista[hashStr(seed)%lista.length].replace(/\{club\}/g,club).replace(/\{A\}/g,A).replace(/\{T\}/g,T);
  const pool=COMM1059[mot]||COMM1059.passaggio,comm=[],usati={};
  for(let i=0;comm.length<3&&i<20;i++){const k=hashStr(seed+"|c"+i)%pool.length;if(usati[k])continue;usati[k]=1;comm.push({u:UTENTI853[hashStr(seed+"|u"+i)%UTENTI853.length],t:pool[k]});}
  const pop=clamp(+p.popularity||20,0,100),d=Math.max(5,Math.round(n*0.004*_sat853(n,pop)*(1+Math.min(nt,3)*0.25)));
  return{club,d,post:{sn:p.season||1,wk:p.week||1,tono:"addio",mot,club,anni:A,tr:nt,txt,comm,d}};
}catch(e){return null;}}
/* il post da scrivere: solo per la partita importante piu' recente, e solo per tre settimane */
function postAperto853(p){const s=p&&p.social,q=s&&s.pend;if(!_g853()||!q)return null;if(q.sn!==(p.season||1)||(p.week||1)-q.wk>3)return null;return q;}
const TONI853={
  umile:{l:"Umile",e:"🙏",dsc:"Grazie alla squadra, testa bassa e lavoro",mult:0.7},
  carico:{l:"Carico",e:"🔥",dsc:"Entusiasmo e voglia di spaccare il mondo",mult:1.3},
  polemico:{l:"Polemico",e:"😤",dsc:"Ti togli qualche sassolino dalla scarpa",mult:2.2}};
const TESTI853={
  umile:{bene:["Tre punti che valgono doppio. Il merito è di tutto il gruppo, io ho solo fatto il mio. Avanti così 🙏","Felice per il gol, ma conta la squadra. Grazie ai compagni e a chi ci ha sostenuto fino alla fine.","Serata da ricordare. Testa bassa e si torna a lavorare da domani."],
         male:["Non è andata come volevamo. Ci rialziamo insieme, come sempre. Grazie a chi c'era.","Oggi abbiamo sbagliato tutti, io per primo. Si riparte dal lavoro."]},
  carico:{bene:["CHE SERATA! 🔥 Questo è solo l'inizio, non ci ferma nessuno!","Ve l'avevo detto: quando entro in campo è per vincere. Prossima! 💪","Gol, vittoria, brividi. Questa maglia mi dà energia infinita ⚡"],
          male:["Fa male, ma ci torniamo più forti. Prossima partita voglio spaccare tutto 🔥","Una sconfitta non ci definisce. Ci rivediamo sul campo, carichi come non mai."]},
  polemico:{bene:["Qualcuno diceva che non ero all'altezza. Stasera ho risposto io. 🤫","Gol e vittoria. Chi doveva capire, ha capito. Il resto sono chiacchiere.","Mi tenevano in panchina, eh? I numeri parlano da soli."],
            male:["Non è colpa mia se certe scelte non funzionano. Io ho dato tutto, altri meno.","Si perde quando qualcuno non si prende le sue responsabilità. Io le mie me le prendo."]}};
const COMMENTI853={
  umile:["Ragazzo d'oro, così si fa 👏","Umile e forte, il giocatore che vogliamo","Applausi, la curva è con te","Che bella persona, oltre al campione","Si vede che è uno di noi ❤️","Questo è lo spirito giusto"],
  carico:["SEI UN FENOMENO 🔥🔥","Dai che quest'anno si vince tutto!","Mi hai fatto saltare dal divano 😂","Carica a mille, ci piace!","Un po' esagerato, ma ti vogliamo così","Guarda che la stagione è lunga, calma 😅"],
  polemico:["Ben detto, qualcuno doveva dirlo! 💯","Ma che toni sono? Rispetta i compagni","Il mister non sarà contento di leggere questo...","Hai ragione tu, fuori i nomi!","Un po' di umiltà non guasterebbe","Popcorn pronti 🍿 domani si legge tutto sui giornali"]};
const UTENTI853=["curva_sud_88","sciarpa_al_collo","nonna_tifosa","bomber_da_divano","mister_del_bar","ragazza_in_tribuna","abbonato_dal_92","ultimo_minuto","cuore_di_gradinata","fischietto_rotto","papà_allo_stadio","pallone_di_cuoio"];
/* [giro 1604] ogni frase del post dice solo cio' che e' successo: «tre punti» solo su una vittoria di campionato, «il gol» solo se
   hai segnato, «una sconfitta» / «si perde» solo dopo una sconfitta (uscivano dopo un pareggio). Rosso window.__CPM_NO_G1604. */
const no1604=()=>{try{return typeof window!=="undefined"&&!!window.__CPM_NO_G1604;}catch(_e){return false;}};
const VERO1604={
  "Tre punti che valgono doppio. Il merito è di tutto il gruppo, io ho solo fatto il mio. Avanti così 🙏":q=>!!q.won&&!q.cup&&!q.euro,
  "Felice per il gol, ma conta la squadra. Grazie ai compagni e a chi ci ha sostenuto fino alla fine.":q=>(q.g|0)>0,
  "Ve l'avevo detto: quando entro in campo è per vincere. Prossima! 💪":q=>!!q.won,
  "Gol, vittoria, brividi. Questa maglia mi dà energia infinita ⚡":q=>!!q.won&&(q.g|0)>0,
  "Una sconfitta non ci definisce. Ci rivediamo sul campo, carichi come non mai.":q=>!q.won&&!q.drew,
  "Gol e vittoria. Chi doveva capire, ha capito. Il resto sono chiacchiere.":q=>!!q.won&&(q.g|0)>0,
  "Mi tenevano in panchina, eh? I numeri parlano da soli.":q=>(q.g|0)>0,
  "Si perde quando qualcuno non si prende le sue responsabilità. Io le mie me le prendo.":q=>!q.won&&!q.drew};
function scriviPost853(p,q,tono){
  const seed=(p.name||"")+"|"+(q.sn||1)+"|"+(q.wk||1)+"|"+tono+"|post853";
  const no=no1604();
  const perso=!q.won&&!q.drew;
  const bene=no?!!(q.won||(q.g|0)>0||q.r>=7.5):(!perso&&!!(q.won||(q.g|0)>0||q.r>=7.5));/* [giro 1604] dopo una sconfitta il post non festeggia, anche col tuo gol */
  const tt=TESTI853[tono]||TESTI853.umile,tutte=tt[bene?"bene":"male"];
  const lista=no?tutte:(tutte.filter(t=>{const r=VERO1604[t];return !r||r(q);}).length?tutte.filter(t=>{const r=VERO1604[t];return !r||r(q);}):tutte);
  const txt=lista[hashStr(seed)%lista.length];
  const no2487=typeof window!=="undefined"&&!!window.__CPM_NO_G2487;
  const pool=no2487?(COMMENTI853[tono]||COMMENTI853.umile):((bene?COMMENTI853:COMMENTI_MALE2487)[tono]||COMMENTI853.umile),comm=[],usati={};
  const f2487=no2487?null:fattoTifosi2487(p,q,bene);if(f2487)comm.push({u:UTENTI853[hashStr(seed+"|uf")%UTENTI853.length],t:f2487});
  for(let i=0;comm.length<3&&i<20;i++){const k=hashStr(seed+"|c"+i)%pool.length;if(usati[k])continue;usati[k]=1;comm.push({u:UTENTI853[hashStr(seed+"|u"+i)%UTENTI853.length],t:pool[k]});}
  return{txt,comm,bene};}
/* [giro 2487] i commenti dei tifosi guardavano solo il tono: dopo una sconfitta 2-4 col post «Carico» uscivano «SEI UN FENOMENO 🔥🔥» e
   «Mi hai fatto saltare dal divano». Ora dopo una partita andata male si pesca da COMMENTI_MALE2487, e il primo commento puo' dire un
   fatto vero (doppietta, digiuno finito, primo posto, eta', Nazionale). Rosso window.__CPM_NO_G2487 = commenti di prima. */
const COMMENTI_MALE2487={
  umile:["Testa alta, si riparte 👏","Così si risponde dopo una brutta serata","La curva è con te, sempre","Bravo a metterci la faccia","Domenica si rimedia, tutti insieme"],
  carico:["Questa grinta mi piace, ma servono i punti 😅","Calma, prima rialziamoci","Ok la carica, ora fatti vedere in campo","Parole giuste, adesso i fatti 💪","Ci contiamo, la prossima va vinta"],
  polemico:["Ma che toni sono? Rispetta i compagni","Il mister non sarà contento di leggere questo...","Hai ragione tu, fuori i nomi!","Un po' di umiltà non guasterebbe","Popcorn pronti 🍿 domani si legge tutto sui giornali","Si perde e si vince in undici, ricordatelo"]};
function fattoTifosi2487(p,q,bene){try{
  const L=[];const g=q.g|0;
  if(g>=3)L.push("Tripletta! Serata da raccontare ai nipoti 🔥");else if(g===2)L.push("Doppietta, che serata 🔥");
  if(g>0){const MH=(p.matchHistory||[]).filter(m=>m&&!m.injured&&!m.national);let i=MH.length-1;
    while(i>=0&&!(MH[i].week===q.wk&&(!q.opp||MH[i].opponent===q.opp)))i--;let z=0;for(let j=i-1;j>=0&&!((MH[j].goals)|0);j--)z++;
    if(i>=0&&z>=3)L.push("Finalmente! Dopo "+z+" partite a secco 🙌");}
  if(bene&&q.won&&!q.cup&&!q.euro){const st=ordinaClassifica259((p.standings||[]).slice(),(a,b)=>(b.pts||0)-(a.pts||0)||(b.gd||0)-(a.gd||0));const cid=p.club&&(p.club.id||p.club.n);
    if(st.length&&(st[0].pts||0)>0&&(st[0].id===cid||st[0].n===(p.club&&p.club.n)))L.push("Primi in classifica, sognare non costa niente 😍");}
  if(bene&&(p.age||99)<=20)L.push("Ha "+p.age+" anni e gioca così: il futuro è suo");
  if(bene&&g>0&&(p.nationalCaps|0)>0)L.push("Con questi gol il CT non può fare a meno di te");
  if(!L.length)return null;return L[hashStr((p.name||"")+"|"+q.sn+"|"+q.wk+"|f2487")%L.length];}catch(e){return null;}}
if(typeof window!=="undefined"){window.scriviPost853=scriviPost853;window.fattoTifosi2487=fattoTifosi2487;}
/* gli effetti si applicano alla pubblicazione e si mostrano solo dopo la scelta (direttiva 6.5.4) */
function pubblica853(p,tono){try{
  if(!_g853()||!p)return p;const q=postAperto853(p);const T=TONI853[tono];if(!q||!T)return p;
  const s=p.social||{},n=seguaci853(p),pop=clamp(+p.popularity||20,0,100);
  const base=n*(0.006+(q.g|0)*0.003)*(q.won?1.2:1);
  const d=Math.max(10,Math.round(base*T.mult*_sat853(n,pop)));
  const fx=tono==="polemico"?{coachTrust:-4,teamChemistry:-4}:tono==="umile"?{value:0.05,teamChemistry:1}:{morale:3};
  const w=scriviPost853(p,q,tono);
  const post={sn:q.sn,wk:q.wk,opp:q.opp,hs:q.hs,as:q.as,tono,txt:w.txt,comm:w.comm,d,fx};
  const logT=tono==="polemico"?"Il mister e lo spogliatoio non hanno gradito il tuo post.":tono==="umile"?"La società apprezza il tuo post: è l'immagine che vuole dare.":"Il tuo post carica l'ambiente.";
  return{...p,
    coachTrust:clamp((p.coachTrust||60)+(fx.coachTrust||0),0,100),
    teamChemistry:clamp((p.teamChemistry||60)+(fx.teamChemistry||0),0,100),
    morale:clamp((p.morale||70)+(fx.morale||0),0,100),
    value:Math.max(0.5,(p.value||0.8)+(fx.value||0)),
    social:{...s,n:n+d,pend:null,post:[post,...(s.post||[])].slice(0,5),ult:[{sn:q.sn,wk:p.week||1,d,t:"Post «"+T.l+"» dopo "+(q.opp||"la partita")},...(s.ult||[])].slice(0,5)},
    log:[`📱 Post ${T.l.toLowerCase()}: +${fmtSeguaci853(d)} seguaci. ${logT}`,...(p.log||[])].slice(0,60)};
}catch(e){return p;}}
function saltaPost853(p){if(!p||!p.social||!p.social.pend)return p;return{...p,social:{...p.social,pend:null}};}
