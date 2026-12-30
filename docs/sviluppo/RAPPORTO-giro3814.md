# Giro 3814 · PO-4041 — il rientro dal prestito raccontato

Richiesta di Antonio (30/12 03:11): «Manca filo logico tra una stagione ed un'altra, sono tornato alla vecchia squadra perché è finito il prestito, ho vinto il campionato e coppa con la precedente ma nulla mi ritrovo all'Atletico senza spiegazione. Vorrei andare via». Poi: «Le stagioni vanno sfumate, come un deejay che mixa canzoni», «Diamo anima a questo gioco».

## Misura prima
Il rientro si vedeva in due posti: un avviso di 3 secondi e una riga di diario a settimana 38. Il presidente del club madre al colloquio non nominava il prestito (il ricordo del giro 3095 usciva solo se l'anno prima c'era stato un colloquio con lui). Titoli vinti col club del prestito mai più nominati. Per andarsene: Agente → Mercato → «Richiedi cessione», senza la scelta del club del prestito.

## Cosa cambia (src/03 `fatti3814`/`rientro3814`/`sfuma3814`/`estate3814`, src/18, src/17)
- **Settimane 34-38 in prestito:** il direttore del club del prestito dice come finirà (secco: «ti terremmo, ma il club madre ti rivuole»; opzione: presenze vere su 8; obbligo: presenze vere sulla soglia). Una volta, nel diario.
- **Cambio di stagione:** `p.rientro3814 = {s, da, casa, tit, pres, tipo, w}` coi trofei veri della stagione col club del prestito.
- **Estate:** una riga in «La tua estate»: «Il FC Hispalense ti ha salutato dopo il campionato e la Coppa Nazionale. A luglio ti aspetta l'AT Manzanares.»
- **Colloquio col presidente:** apre con «Bentornato. Al … hai vinto …: me l'hanno raccontato. Adesso però sei di nuovo nostro. Che intenzioni hai?». Terza risposta «Voglio andare via»: richiesta di cessione verso il club del prestito (pref forza), rapporto −3, fiducia −5; la domanda dopo diventa «Finché la maglia è questa, però: …». Il club madre accetta più spesso (+0,35 in `richiesta1008`).
- **Agente → Mercato → Richiedi cessione:** scelta in più «Torna al …» nella stagione del rientro.
- **Giornate 2-4:** il compagno più legato della rosa vera ricorda il titolo (o le presenze), una volta.

Nessuna schermata nuova. Campi facoltativi, nessun cambio di SAVE_VERSION.

## Seguito (stesso ramo)
- **Colloquio coerente:** dopo «Voglio andare via» seconda e terza domanda cambiano (`scambio3814`): «Se arriva l'offerta giusta ti lascio andare. Fino ad allora però sei un giocatore nostro… Come ti comporti?» e «Che cosa chiedi a me?» con «Di non mettersi di traverso con le offerte» / «Di dirmi la verità, se nessuno mi vuole» / «Niente». Sparite le frasi da chi resta («L'anno prossimo, qui, ne riparliamo», «Fuori da questa stanza sei uno dei miei»).
- **Giro 3815 · PO-4042, mister al rientro:** cambiando club al passaggio di stagione restava il mister del club lasciato (tornavi all'Atletico col mister del club del prestito). Ora `coachDiClub23` del club in cui entri, con una riga nel diario («L'AT Manzanares: in panchina c'è …»). Rosso `__CPM_NO_G3815` (spento anche dal rosso del guardiano).

## Controlli
- `npm run rientro-3814` (nuovo, verde + rosso `CPM_NO_G3814=1`: 12 guasti nel rosso).
- `presidente-3087` verde+rosso, `test:logic` verde, `save-compat` 15/15, `career-critical` verde.
- Non girati: gate completo, partita-vera, mappa intera (non toccano partita/3D).

## Foto
`/mnt/project-files/giri/3814/dopo-colloquio-0..3.png`

## Restano (blocchi successivi, richiesta «Copri tutti gli scenari possibili»)
Censimento degli altri passaggi di stagione: riscatto, trasferimento accettato mesi prima, svincolo, rinnovo rifiutato, Primavera→prima squadra/prestito, promozione/retrocessione, mister nuovo, infortunio d'estate, torneo in mezzo, fascia, ritiro; controllo automatico che fallisca se un cambio di club, ruolo o categoria resta senza spiegazione.

## Giro 3816 · PO-4043 — fascia, mister nuovo, riscatto (stesso ramo)
Misura prima: tornando dal prestito da capitano restavi capitano del club madre (la fascia viaggiava col giocatore); il cambio panchina di fine stagione era solo un avviso di 3 secondi e toglieva la fascia senza dirlo; il riscatto (opzione o obbligo) non lo nominava nessuno.
- Fascia: al cambio di club la fascia non viaggia (`captainReset` anche su cambio club).
- `p.mister3816` (facoltativo): in settimana 2-3 il mister parla una volta. Fascia del club lasciato: «Al … eri il capitano, lo so. Qui la fascia ce l'ha un altro…». Mister nuovo: «La fascia la riassegno io…» o «Le gerarchie di prima non valgono…». Club nuovo: «Qui il posto si guadagna in settimana, non col nome.»
- `p.riscatto3816`: il presidente apre il colloquio con «Abbiamo deciso di riscattarti: N presenze, e il mister ha garantito per te. Adesso sei nostro davvero.» (o l'obbligo scattato), tre risposte.
- La riga del compagno del rientro passa alle giornate 3-5, per non uscire nella stessa settimana del mister.
- Gancio solo collaudo `__CPM_MISTER3816` (forza il cambio panchina). Rosso `__CPM_NO_G3816`.
- Guardiano `npm run passaggi-3816`: cinque fini stagione vere (rientro da capitano, riscatto, mister nuovo da capitano, nessun cambio, retrocessione); club, mister, fascia e lega di prima e dopo, ogni cambio deve avere la sua spiegazione e nessun racconto dove non cambia niente. Verde; rosso con 9 guasti.
- Verdi anche rientro-3814, presidente-3087, test:logic, save-compat, career-critical.
- Retrocessione: gia spiegata (riga di registro + presidente), ora dentro il guardiano. Restano per i blocchi dopo: trasferimento accettato a gennaio, svincolo, Primavera → prima squadra, tornei estivi, ritiro.

## Giro 3817 / PO-4044 — trasferimento a stagione in corso

- Prima: firmando a gennaio la fascia spariva in silenzio (`isCaptain:false` dal 7.282) e il mister nuovo non diceva niente.
- Ora: la firma scrive `mister3816` con la settimana d'arrivo `w0`; nelle due settimane dopo il mister nuovo ti prende da parte
  («Al … eri il capitano, lo so. Qui la fascia ce l'ha un altro…», oppure l'accoglienza se non eri capitano). Una volta sola.
- Rosso `__CPM_NO_G3817`. Guardiano `passaggi-3816` caso 6 (offerta vera, firma col tasto Accetta, due «Avanza»): verde; rosso 11 guasti.
- Prove: passaggi-3816 verde+rosso, rientro-3814 verde+rosso, test:logic, save-compat 15/15, career-critical (uscita 0). Non girati: gate completo, partita-vera, mappa.

## Giro 3818 / PO-4045 — il torneo d'estate con la Nazionale

- Prima: tornavi al club dopo un Mondiale o un Europeo (vinto, finale persa, fuori ai quarti) e nessuno ne parlava.
- Ora: fra la settimana 2 e la 5 il compagno con cui hai più legame (il secondo, se c'è già la riga del rientro dal prestito) lo nomina una volta,
  coi fatti veri di `natHistory` della stagione prima (fase più alta giocata, gol) e il titolo da `trophies`. Gare da assente non contano.
  Esempi misurati: «Ti ho visto al Mondiale, fuori ai quarti. E quei 2 gol li abbiamo visti tutti. Brutta estate, ma qui nessuno te lo fa pesare…»;
  «Campione d'Europa! E quel gol l'abbiamo visto tutti. Adesso però qui si riparte da zero.»
- `src/03` torneo3818 + ramo in sfuma3814; campo facoltativo `p.torneo3818`. Rosso `__CPM_NO_G3818`. Guardiano passaggi-3816 casi 7-9: verde; rosso 14 guasti.
- Nel rosso il caso 5 una volta ha dato «stagione non cambiata» (lentezza del banco, nel verde passa): da tenere d'occhio.

## Giro 3870 / PO-4097 — l'estate da infortunato

- Prima: l'estate scalava 8 settimane d'infortunio (bug carriera 29/12) senza che nessuno lo dicesse; ripartivi guarito o ancora fermo in silenzio.
- Ora: `estateInfortunio` (src/17) lascia `p.estateInf3870` {s, prima, resto, tipo}; fra la settimana 2 e la 5 il medico lo dice una volta:
  «L'infortunio è alle spalle. Hai passato l'estate a lavorare per questo: da oggi ti alleni col gruppo.» oppure
  «L'estate non è bastata. Ancora 6 settimane di lavoro a parte…» (le settimane di quel momento, non del primo giorno d'estate).
- Rosso `__CPM_NO_G3870`. Guardiano passaggi-3816 casi 10-11 (fine stagione vera). Il guardiano ora è in due parti (`CPM_PARTE=A` casi 1-5,
  `B` casi 6-11), ognuna sotto i dieci minuti; verde A e B, rosso A 9 guasti, rosso B 6 guasti.
- Riparato il controllo: aspettava il cambio di stagione su `__CPM_CAREER.get()`, che a pagina aperta da un po' restituisce un eroe vecchio
  (misurato: 121 s di attesa con la stagione già cambiata nel salvataggio). Ora legge il salvataggio: fine stagione in 1,5-2 s.
- Censimento (nessuna modifica, già raccontati nel gioco): svincolo (avviso, registro, schermata svincolato, tre strade, pausa913),
  Primavera → prima squadra (ProTransitionScreen, saluto della Primavera 1135, «Promosso a gennaio» 323), ritiro (passo «addio»).
- Prove: passaggi-3816 A/B verde + rosso, test:logic 81/81, save-compat 15/15, career-critical uscita 0. Non girati: gate completo, partita-vera.
