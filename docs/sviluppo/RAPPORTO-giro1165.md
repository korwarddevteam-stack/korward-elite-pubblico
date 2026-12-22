# Giro «highlights credibili» (21/12, numero dal treno) — Antonio: «Mi raccomando alla credibilità del gioco e soprattutto degli highlights e scene 3D»

Sonde nuove (non guardiani): `tests/visual/misura-credibili.mjs` (partite vere a ora congelata, `CPM_TOD`, esito forzato `CPM_ESITO`,
foto delle fasi hl_*) e `tests/visual/misura-volti-esultanza.mjs` (gol decisivo con esultanza corale, 412x915 a densità da telefono,
giorno/tramonto/notte).

## Pezzo 1 — l'abbraccio del coro si chiude davvero (rosso `__CPM_NO_G2112A`)
**Visto** (esultanza corale, giorno/tramonto/notte): i quattro compagni del coro si fermavano a **2,6 u** dal marcatore e tenevano
`abbraccio577` (braccia tese in avanti all'altezza delle spalle) verso il vuoto; l'eroe, a metà esultanza, faceva lo stesso. Sei-sette
corpi «a braccia tese», nessuno che tocca nessuno.
**Causa misurata**: (1) bersaglio di corsa a 2,6 u e `if(_d<3)return`; (2) la separazione morbida dei corpi (`_MINSEP` 1,7 u) li
respingeva anche quando arrivavano; (3) il modello a inerzia mancava il punto di 0,3 u o lo superava.
**Correzione** (src/12): ogni compagno del coro prende un posto attorno al marcatore a 0,48 u (±100° e ±150° dalla direzione
eroe→camera, ricalcolata ogni fotogramma: mai davanti all'eroe), l'ultimo metro e mezzo lo fa al passo dritto al posto, è escluso dalla
separazione durante l'esultanza, chi arriva dal lato della camera gira attorno; arrivato si gira verso il marcatore e le mani vanno sulla
sua schiena con l'IK dell'abbraccio dello scambio di maglia (`_abbraccio1025`, disfatto e riscritto a ogni fotogramma). Il marcatore,
abbracciato, alza le braccia al cielo (`cielo577`) invece di tendere le braccia.
**Misura**: due compagni entro 0,7 u 43-80 fotogrammi su 133-140 (prima 0); distanza minima 0,44-0,48 u (nessun corpo dentro l'altro);
compagno davanti all'eroe 0-0,12 (651) e 0 (656). Foto `giro-hl2112/abbraccio-prima-dopo.jpg` (412 px, notte).
**Guardiano** `npm run abbraccio-2112` (verde + rosso, riga src/12-13 della MAPPA). Riallineati: `esultanze-637` (la chiusura
dell'eroe è anche `cielo577`), `esultanza-656` (il suo rosso spegne anche l'abbraccio nuovo: col gruppo stretto la camera non frusta più
all'uscita neanche senza dissolvenza, picco 19-33 °/s). Verdi qui: abbraccio-2112, esultanze-577, esultanze-637, esultanza-651,
esultanza-656, test:logic, mappa-unica. Non girati qui (pesanti, al treno): gate, partita-vera, replay, career-critical.

## Volti «ustionati» nell'esultanza
Guardati da vicino (densità 2,6, giorno/tramonto/notte, due esultanze ciascuna): **non riprodotti**. Visti invece puntini chiari sulle
cuciture di maglia e braccia dei compagni a distanza ravvicinata: in elenco per il prossimo pezzo.

## Pezzo 2 — il tiro fuori si racconta da dove esce

**Visto in partita vera** (tramonto, seme 2021, 66', «Controllo e tiro fermo»): il pallone passa basso a fianco del palo destro, la riga
dell'esito dice «💨 Sopra la traversa — che rimpianto!».

**Causa misurata.** Nel 3D il tiro «fuori» dell'eroe esce sempre di lato (bersaglio oltre il palo, src/12 giri 223/367/393/746). Misurato
con misura-367 su tutte le 23 scene delle sue famiglie (tiro da fuori, potenza, di prima, a giro, uno contro uno, pallonetto, volée, testa,
punizione, rigore): **23 tiri su 23 sotto la traversa**, `sopra` 0 ovunque. La riga invece pescava dal sotto-pool `_MISS_TX.wide` (src/05),
dove una frase su tre era «Sopra la traversa»: col seme del riquadro 2 tiri su 23 la dicevano.

**Correzione.** `_WIDE_TX2112` (src/05): le stesse tre righe, con la seconda che dice il lato («A lato del palo di un soffio»); src/15 la usa
per l'esito `wide` con lo stesso indice del sorteggio. Nient'altro cambia (riquadro, 3D, cronaca di sottofondo).

**Guardiano** `npm run testo-fuori-2112` (riusa `tiro()` di misura-367, che ora restituisce anche la riga a schermo e accetta una
`bandiera`): 8 scene, pagina nuova per tiro, corpi accesi.
- verde: 8 giudicati, 8 sotto la traversa, riga «traversa» su tiro basso **0**, riga «a lato» 2 (gi8, gi169);
- rosso `__CPM_NO_G2112B`: riga «traversa» su tiro basso **2** (gi8, gi169).

Altri controlli: parate-1351 verde + rosso (stessa riga di codice), test:logic verde. Foto 412 px prima/dopo:
`docs/sviluppo/giro-hl2112/tiro-fuori-prima-dopo.jpg`.

**Visto e non ancora misurato:** sullo stesso tiro il portiere si tuffa e finisce steso oltre il palo, fuori dalla porta (tiro largo).

## Pezzo 3 — la parata comoda è una presa

**Visto in partita vera** (notte, seme 555, 15', «Conduci palla al piede e tira»): riga «Tiro debole, para comodo», il portiere fa il
riflesso col corpo e il pallone rotola a ~6 u davanti a lui, fermo per tutta la scena.

**Misurato** (presa-2112, 14 scene di tiro di misura-367, esito «parato» forzato, corpi accesi, pagina nuova): 8 righe «para comodo» /
«parata facile» su 14, e su **tutte e 8** il pallone a fine scena a **3,7-6,4 u** dal portiere, a terra. Cause: (1) con il pallone a 2-4 u
di lato partiva il tuffo, con la riga che parlava di tiro centrale; (2) sul riflesso col corpo la respinta 7.514 lo rimandava in campo.
Dopo la prima correzione (presa delle mani del giro 1022) il pallone restava a 0,73 davanti alla pancia con le braccia lungo i fianchi
(la clip della presa alta finisce a mani aperte) e l'ombra ambra del pallone si disegnava sulle gambe del portiere.

**Correzione** (src/12): tiro parato con riga «comodo»/«parata facile» (mai sul testo di tuffo) → il pallone va al portiere (z entro
0,8 u dal suo punto, all'altezza del petto), il gesto è la presa del giro 1022 (convergenza sulle mani, niente respinta, pallone che resta
in mano); per il resto della scena il pallone sta 0,24 u davanti allo spine_03 e le due mani lo prendono ai lati con l'IK a due ossa del
giro 1025 (rampa 0,25 s, si disfa in testa al fotogramma); l'ombra del pallone si spegne finché lo tiene. Esclusa dai bracci rossi di 252
e 410 (il portiere di prima) e dal banco `__CPM_SVZ410` (chiede il pallone a dz dal portiere). Rosso `__CPM_NO_G2112C`.

**Guardiano** `npm run presa-2112` (8 scene con riga comoda):
- verde: 8/8 in mano (0,32 u dal portiere, quota 0,73-0,9), **8/8 con le due mani** entro 0,2 u (0,11/0,12), 0 errori;
- rosso: 0/8 in mano, 8/8 a più di 2 u.

**Altri controlli:** presa-1022 verde (3/3 in mano), parate-1351 verde + rosso, **portiere-410 verde + rosso** (è in ROSSI-DICHIARATI:
con questa base passa — da dire al treno), mappa-unica verde. **portiere-252 rosso, e non per questa modifica:** al primo giro verde 0 KO
e rosso «non visto» (0 KO, braccio intermittente); al secondo, con la presa spenta nel braccio rosso, verde 1 KO su gi67 *success* (un
gol, che la modifica non tocca) e rosso ancora 0 KO. Instabile, da guardare a parte.

Foto 412 px prima/dopo: `docs/sviluppo/giro-hl2112/presa-prima-dopo.jpg` (banco: portiere fuori posto perché sul banco lo stacco di scena è
spento, CLAUDE.md giro 265).

**Visto, da sistemare a parte:** il riquadro dice «Grande parata del portiere» sopra la riga «Tiro debole, para comodo» (due sorteggi
indipendenti).

## Pezzo 4 — il riquadro della parata comoda non dice «Grande parata»

- **Difetto (visto sul banco, gi62 a1 e gi169 a1):** il riquadro grande diceva «Grande parata del portiere» o «Il gol sembrava fatto» sopra la riga «Tiro centrale — parata facile» / «Tiro debole, para comodo», mentre il 3D (pezzo 3) mostra una presa al petto. Causa: il riquadro pescava dal sotto-pool `saved` di `_MISS_OVL` senza guardare la riga scelta.
- **Correzione:** src/15, dopo `hlOverlay`: se la riga dell'esito dice «comodo / parata facile» e il riquadro è enfatico, si pesca da `_OVL_COMODO2112` (src/05: «Il portiere blocca», «Parata senza affanni», «Tiro centrale, la prende lui»). Testimone `__CPM_O2112 {ovl,txt}`.
- **Guardiano** `npm run riquadro-parata-2112` (otto scene di presa-2112, testimone letto dove nasce): verde 8 righe comode, 0 riquadri enfatici; rosso `__CPM_NO_G2112D` 4 riquadri enfatici su 8. In MAPPA nella riga src/05|src/09.
- **Foto** `giro-hl2112/riquadro-parata-prima-dopo.jpg` (412 px, gi62 a1: prima «Grande parata del portiere», dopo «Tiro centrale, la prende lui»).
- **Cuciture chiare sulle maglie:** a 412 px, notte, esultanza, con e senza i pezzi di pelle nascosti, non si vede nessun puntino: lasciato (i puntini visti prima erano in primi piani ingranditi).

## Pezzo 5 — il rigore parato «comodo» è una presa

- **Difetto (gi58, «Tiro centrale — parata facile» / «Tiro debole, para comodo», portiere sulla linea):** il pallone arrivava al portiere e tornava indietro di 9-10 u, fin quasi al dischetto, dove un difensore lo spazzava. La presa del pezzo 3 valeva solo per `t==="shot"`.
- **Correzione:** src/12, la presa del pezzo 3 vale anche per `t==="penalty"` (rosso proprio `__CPM_NO_G2112E`, oltre a `__CPM_NO_G2112C` che spegne tutta la presa). Punizione ancora esclusa.
- **Guardiano** `presa-2112` esteso con due rigori comodi (gi58 a2 e a1, con `__CPM_PRESENT` perché sul banco, a teatro spento, il portiere del rigore arriva in viaggio dalla scena prima e sta a x 42 invece che sulla linea): verde 10/10 in mano con le due mani, rosso 10/10 a più di 2 u (rigori a 9,5-9,9 u).
- **Controlli vicini:** `rigore-69` (rosso a x 95 contro la soglia < 95) e `gesto-177` (rosso non visto su gi5) sono rossi **anche sulla base senza la modifica**: già così, non per questo pezzo.
- **Foto** `giro-hl2112/rigore-presa-prima-dopo.jpg` (412 px).
- **Nota di metodo:** `misura-367` accetta ora più bandiere separate da virgola (`bandiera: '__CPM_PRESENT,__CPM_NO_G2112E'`).

## Pezzo 6 — la rimessa del compagno si vede (rosso `__CPM_NO_G2112F`)

Scene gi83 «Ricevi la rimessa del compagno!» e gi149 «Rimessa rapida del compagno — sorpresa!». Prima: il pallone nasceva ai piedi
dell'eroe e il compagno che doveva batterla stava in mezzo al campo, nessun lancio (foto `giro-hl2112/rimessa-prima-dopo.jpg`, riga
PRIMA). Ora:
- src/04: le due righe «rimessa (rapida) del compagno» dichiarano `ballAt:"throw"` (battitore messo in scena sulla linea).
- src/15: la battuta della rimessa non parte sotto il velo dell'intro ma dopo (hl_move/hl_choose), 0,9 s; segna l'istante del lancio.
- src/12, blocco `_thr2112` (scrittore 36 `rimessa2112`, nome anche in src/10): il compagno tiene il pallone sopra la testa con le due
  mani (IK a due ossa, mani a 0,12-0,14 u dal pallone), lo spinge avanti in 0,25 s, il pallone vola a parabola (apice ~3,1 u)
  fino al petto dell'eroe e scende ai piedi. Se la scena si apre senza intro il pallone sta fra le mani mentre salgono.
- src/12 camera: controcampo alle spalle dell'eroe, sul prato (alle spalle del battitore si finiva dentro la tribuna), posizione
  scritta prima del lerp di posizione, sguardo 65% battitore. Sotto il velo dell'intro camera e sguardo vanno subito in posto
  (col solo lerp arrivavano a pallone già in volo). Misurato a 412x915: battitore nel quadro sopra il pannello delle scelte
  13-16 campioni su 13-16 (prima −1,15/−1,86 in ndc x, fuori).
- Guardiano `npm run rimessa-2112` (partita vera, corpi accesi, intro vera, teatro acceso): verde 2/2 scene (mani max 0,138 ·
  pallone in mano ≥1,88 · apice 3,11 · arrivo 0 · battitore 15/16 e 16/16); rosso 2/2 senza lancio.
- Firme golden di 82/83/84/149/150 identiche alla base; `spot-266` verde (e rosso visibile); `nomi-scrittori-696` verde.
- `delivery-origin` (sonda fuori mappa) è rossa già prima e non conosce le rimesse: 14/42 consegne «dai piedi dell'eroe» su scene
  diverse da queste (gi60, 66, 118…). Non toccata.

## Censimento rimessa (prima del pezzo 6)

- «↗️ Ricevi la rimessa del compagno!» (gi83) e «⚡ Rimessa rapida del compagno — sorpresa!» (gi149): la scena nasce col pallone ai piedi dell'eroe (68,23 / 55,21) e nessuno batte dalla linea. `ballAt` vale `throw` solo con «rimessa laterale / fallo laterale / rimessa dalla linea», e nessuna situazione oggi lo dice.
- Prova: allargando la regola a «rimessa (rapida) del compagno» il pallone nasce sulla linea (62,1,5 · 49,1,5) ma A TERRA, senza un battitore visibile con le mani sopra la testa: peggio di prima, tolta. Nel flusso vero (con `hl_intro`, `__CPM_FORCE_INTRO`) la battuta del 7.538 (`_bat554`) parte: un compagno va sulla linea e il pallone arriva all'eroe rasoterra (quota 0,22 per tutto il volo), ma accade sotto il velo dell'introduzione («Tocca per iniziare»): il giocatore non la vede. Serve una messa in scena vera della rimessa (battitore sulla linea con la clip `throwin`, pallone in mano, lancio verso l'eroe): pezzo da fare a parte.
- L'inquadratura d'apertura (tribune su ~40% dello schermo, eroe in basso dietro al pannello delle scelte) è la stessa sulle scene di tiro (gi8): non è della rimessa.

## Censimento Nazionale (nessun difetto nuovo)

- Sonda `misura-credibili.mjs` con `CPM_NAZ=1` (amichevole Spagna-Francia, notte, esiti riusciti, seme 77, 4 highlight: uno-due, contrasto, lancio smarcante, testa murata): maglie distinte, stadio e tifo della Nazionale, nessuna scena incoerente a 412 px. Foglio `giro-hl2112/nazionale-notte.jpg` (il «77 77» sull'eroe è il nome della sonda, non del gioco).

## Pezzo 7 — il calcio d'angolo si batte con l'area piena (rosso `__CPM_NO_G2112G`)

Misurato (sonda area: gi6/50/76/77, teatro acceso, anche col banco fedele del motore, posizioni dei CORPI in fase di scelta): in area
avversaria 0-2 compagni e 2 avversari; i nostri difensori a x 14-19 nella nostra metà campo, gli avversari sparsi fino a metà campo.
Il motore ha uno schieramento da corner, ma i corpi in highlight seguono i bersagli del 3D. Ora in src/12 (`_ang2112`, solo 3D:
`matchPlayers` e motore non cambiano) ogni corpo ha il suo posto per la scena: avversari in area (due sui pali, sei fra area
piccola e dischetto, uno al limite), da noi due difensori a metà campo, uno sulla trequarti, gli altri in area. Battitore, eroe,
portieri e marcatore nominato restano ai loro canali. Il posto vale anche nell'esito. Alla prima lettura ognuno è già al suo posto
(sotto il velo dell'intro o nello stacco di scena).
- Guardiano `npm run angolo-2112`: verde gi6/76/77 compagni 4-6, avversari 9; rosso compagni 0-2, avversari 2.
- `spot-266` e `portatore-286` verdi (anche i rossi si vedono). Foto `giro-hl2112/angolo-prima-dopo.jpg`.

## Pezzo 8 — il fallo tattico riuscito e' un fallo (rosso `__CPM_NO_G2112H`)

Difetto (gi131 «Fallo tattico — ferma il contropiede!», azione «Fallo intelligente in zona», premio `save`): riuscita, la scena
diceva «Risposta da campione! · Ti getti sulla traiettoria — salvataggio!» e in 3D nessuno cadeva: il pallone ripartiva come dopo un
intervento qualunque.

Correzione:
- `src/04` (fabbrica `S()`): flag `falloTattico` congelato sulle azioni difensive «fallo intelligente/tattico» (mai «senza fallo»).
- `src/15`: con l'azione riuscita il descrittore difensivo diventa il fallo del giro 1022 (chi conduce cade, il pallone resta da lui)
  e la riga dell'esito ne ha tre sue («Fallo tattico: il contropiede muore lì. Punizione per loro.» …), senza promettere cartellini.
- `src/05`: titolo suo (`fallo_tattico`: «Fallo tattico!» / «Ripartenza fermata!» / «Contropiede spezzato!»).
- Il motore non cambia: premio e voto restano quelli di prima.

Guardiano `npm run fallo-tattico-2112` (riga MAPPA di src/04): verde gi131 caduta sì, pallone a 1,11 u da chi cade, riga di fallo;
rosso caduta no, riga «Ti getti sulla traiettoria». Rigiocati: esiti-96 (D2, B15, D6) verde, catalogo-022 verde, test:logic 57/0,
mappa-unica verde. Foto `giro-hl2112/fallo-prima-dopo.jpg` (412 px, notte, corpi accesi).

## Pezzo 9 — la rete della porta si vede (rosso `__CPM_NO_G2112I`)

Difetto (censimento punizioni gi13/gi78/gi161, 412 px, notte): in nessun fotogramma si vedeva la rete, nemmeno col portiere a 3 u
da lei; dietro la porta si leggeva il cartellone come se fosse vuota. Misura: le reti c'erano (4 piani per porta, visibili). La
texture aveva 8 maglie per piastrella con la piastrella gia' da 35 cm: maglie da 4,4 cm, 168 su una porta di 290 px, mediate dal
mipmap in una velatura invisibile.

Correzione (`src/11`, `buildStadium`): una maglia per piastrella da 0,22 u, filo 3/32 texel, opacita' ×1,5 (tetto 0,85),
texture 32×32 (meno memoria di prima). La rete avversaria ricorda la sua opacita' di riposo (`_op2112`) e il rigonfiamento del gol
(`src/12`) torna a quella invece che a 0,42 fisso.

Guardiano `npm run rete-2112` (riga MAPPA di src/11 e src/17): camera ferma davanti alla porta, due disegni nello stesso giro con e
senza reti, differenza solo nella bocca. Verde: vicino 16,7% di pixel con filo visibile, lontano 13,7%, variazione media 2,9/2,0
(nessuna lastra). Rosso: vicino 4,9%, lontano 0,1%. Di giorno: griglia leggera, nessuna lastra. Foto `giro-hl2112/rete-prima-dopo.jpg`.

## Pezzo 10 — l'arbitro fischia il fallo (rosso `__CPM_NO_G2112J`)

Difetto (censimento falli gi131/gi137, 412 px): su un fallo dell'eroe senza cartellino l'arbitro restava fuori campo per tutto
l'esito (regola 3DV-10: negli highlight esce a x -90). Chi subiva cadeva e la riga diceva «punizione», ma nessuno la dava.

Correzione (`src/12`): nell'esito, se c'e' un fallo dell'eroe (canale `_vit1022`) e nessun cartellino, l'arbitro entra a 11 u dal
punto del fallo dal lato della camera (80 gradi, come il cartellino 7.999.9). Corre a 7 u/s fino a 3,6 u, si ferma e col braccio
destro teso indica la porta di chi batte la punizione (stessa tecnica del braccio del cartellino, rampa 0,3 s). Con il cartellino
comanda il cartellino.

Guardiano `npm run arbitro-2112` (riga MAPPA di src/12): verde gi131 (fallo tattico riuscito) e gi31 (fallo da esito fallito), braccio
57 fotogrammi, arbitro a 3,6 u, braccio verso -x 0,99, nel quadro sopra il pannello 100%. Rosso: braccio 0 in entrambe. Rigiocati
cartellino (verde) e fallo-1022 (verde). Foto `giro-hl2112/arbitro-prima-dopo.jpg`.

## Pezzo 11 — il rigore si batte con l'area vuota

- **Difetto misurato** (sonda area, gi5 e gi58, corpi accesi, fase di scelta, posizioni dei corpi): due avversari DENTRO l'area disegnata a 6 m dal dischetto, nessuno dei nostri vicino al limite (tutti a x <= 58).
- **Correzione** (src/12, `_rig2112` accanto a `_ang2112`, rosso `__CPM_NO_G2112K`): sul rigore in partita (non sulla lotteria, non sul rigore contro) ogni corpo che non e' eroe ne' portiere ha un posto fuori dall'area disegnata (fronte a 81,2, lati oltre 29,65) e almeno a 9,5 m dal pallone vero; squadre alternate sul limite e nella lunetta, da noi due difensori a meta' campo e uno sulla trequarti, da loro uno resta alto. Alla prima lettura ognuno e' gia' al suo posto.
- **Guardiano** `npm run rigore-posti-2112`: verde gi5/gi58 area 0, sul limite 15, distanza minima 10,6 e 9,3 · rosso area 2, sul limite 0, distanza 6,1-6,2. Riga MAPPA src/12.
- Controlli vicini: `rigori-dischetto` verde col suo rosso, `mappa-unica` verde.
- Foto `giro-hl2112/rigore-prima-dopo.jpg` (prima · dopo in scelta · dopo il gol).

## Pezzo 12 — chi salta l'eroe non va da solo fino alla linea di fondo

- **Difetto misurato** (gi137 «Tackle in corsa», azione 2 persa, esito beaten, attesa vera; scrittore del pallone letto dall'anello: «vincitore»): l'avversario che vince il duello conduceva il pallone a passo costante per tutto l'esito, da x 45 a x 3 logici, quaranta metri da solo attraverso la nostra area, mentre la camera restava sull'eroe battuto e il quadro finiva sul prato vuoto.
- **Correzione** (src/12, blocco del vincitore del giro 31, rosso `__CPM_NO_G2112L`): un vincitore che non e' l'eroe conduce al piu' 12 u dalla presa e mai oltre |x| 30 (fuori dall'area che difende), poi rallenta e si ferma col pallone al piede. Testimone `__CPM_VIN2112` (solo banco).
- **Guardiano** `npm run vincitore-2112`: verde x minimo del pallone 24,3, corsa 14,1 u con la frenata, fermo · rosso pallone fino a x 3. Riga MAPPA src/12.
- Controlli vicini: `presa-998` verde col suo rosso; `fine-arco-711` verde (una prima corsa e' uscita «cieca» su esito:deflect mentre girava insieme a un'altra copia del controllo; gi1 da sola ha 15 fotogrammi deflect con e senza il pezzo, la corsa intera rifatta da sola e' verde: vincitore 371, deflect 22, max 11,9 u/s).
- Foto `giro-hl2112/vincitore-prima-dopo.jpg` (prima: due fotogrammi dell'esito sul prato vuoto · dopo: l'attaccante si ferma e i nostri chiudono, tutto nel quadro).

## Pezzo 13 — l'eroe che vince il duello non fa una cavalcata di 45 m da solo

- **Difetto misurato** (gi31 «Chiusura» riuscita, attesa vera): l'eroe che recupera il pallone a x 46 lo conduceva fino a x 92, dentro l'area avversaria, senza nessuno addosso e sul bordo del quadro (ndc x -0,8).
- **Correzione**: la regola del pezzo 12 vale anche per l'eroe vincitore (12 u dalla presa, mai oltre x 30 nel suo verso, punto d'arresto fissato una volta: riscritto ogni fotogramma davanti al corpo lo faceva strisciare avanti). L'area che conta e' quella verso cui si conduce: chi riparte dalla propria area (gi36, x -40) non si ferma subito.
- **Guardiano** `vincitore-2112` esteso a gi31: verde pallone fino a x 45, corsa 12,5, fermo · rosso fino a x 98.
- **Controlli vicini**: `intercetto-291` verde 10 su 10 avanti in 5 famiglie (rosso 10 su 10 sbagliata). Corretto anche un rosso introdotto dal pezzo 8: il fallo tattico riuscito (gi131) e' un fallo e l'eroe non porta il pallone, la sonda ora lo conta come «non portata». `fine-arco-711` verde col suo rosso.
- Foto `giro-hl2112/ripartenza-prima-dopo.jpg` (prima: eroe solo sul bordo del quadro verso l'area · dopo: si ferma col pallone e gli avversari lo chiudono).

## Censimento dopo il pezzo 13 (nessun difetto nuovo da correggere)

- Tiro largo forzato (gi50, gi55, gi61, tramonto): il portiere si tuffa e si rialza, il pallone esce sul fondo.
- Rimesse vicino al tunnel (gi83, gi149, giorno): guardalinee sulla linea, battitore davanti ai cartelloni.
- Prato e linee a 412 px (giorno e notte): righe nette, lunetta e area corrette, nessuna macchia.
- Angoli dello stadio del provino: gli angoli sono aperti fra le tribune e dietro si vede un volume grigio pieno. Non l'ho toccato: lo stadio ha i suoi guardiani (stadi-064, stadi-071) e servirebbe una scelta di stile.
- Esultanze in trasferta: le sorveglia gia' `esultanza-420` (corsa verso i propri tifosi, in casa e fuori).

## Pezzo 14 — angoli degli stadi rifiniti in ogni stile (rosso `__CPM_NO_G2112M`)

Richiesta (coordinatore 21/12, per il PO «alle scene 3D aumenta e migliora i dettagli»): niente blocco grigio, angoli rifiniti
e realistici secondo lo stile, tutti gli stili, costo sotto il 15% dei fotogrammi.

**Misura (galleria, viste nuove «angolo»/«angolo2», 18 casi, giorno).** Angoli pieni (moderno, tedesco, spagnolo, olandese,
arena, storico, sudamericano, catino, provino): rampa liscia senza scale ne' parapetto; il basamento 24x24 NON era girato con la
rampa e il suo spigolo sporgeva circa 5 u verso la bandierina (il «blocco grigio» al piede dell'angolo). Angoli aperti
(provincia, comunale, inglese, francese, borgo, mattoni): fra le due tribune il vuoto fino ai palazzi del fondale.

**Correzione (src/11, `_dett2112` accanto ai settori d'angolo).**
- Pieno: basamento girato con la rampa; parapetto al piede col filo nel colore del club; due scale con gradini e corrimano;
  un vomitorio a meta' rampa; ringhiera in cima; negli stadi grandi coperti (livello >= 2, non arena/catino) un maxischermo
  d'angolo su due angoli opposti, spostato di lato quando nell'angolo c'e' una torre di luce (spagnolo).
- Aperto: muro di cinta col filo del club e un cancello; tribunetta d'angolo (comunale, mattoni, provincia grande, legacy;
  in acciaio sotto i 12.000 posti) con parapetto, scala e ringhiera; inglese/francese: maxischermo su traliccio in due angoli
  opposti (nel varco stretto dell'inglese sale nella V fra le tribune) e tribunetta negli altri due; borgo: solo muro e cancello.
- Il fronte si calcola sullo spazio libero fra i basamenti delle due tribune. I pezzi piccoli si fondono a fine costruzione in
  una InstancedMesh per (geometria, materiale) su tutto lo stadio.

**Guardiano `npm run angoli-2112`** (9 stili, verde + rosso): conteggi per stile dal testimone `__CPM_ANGOLI2112` e costo
(mediana fra due fotogrammi, viste angolo + TV) contro gli angoli di prima sullo stesso stile.
Verde: tutti gli stili trattati, costo complessivo **+2,5%** (per stile da -2,1% a +7,5%); mesh dell'impianto +4..+18.
Rosso: angoli trattati 0 su 4, il guardiano esce 1. Anche verdi: stadi-071 (tetto mesh 300: mattoni 260, arena 295),
stadi-70, stadi-064, tunnel-285, folla-499.

Foto: `angoli-prima-dopo.jpg` (comunale aperto, provino pieno, francese aperto; 412 px, giorno).

## Pezzo 15 — testate delle tribune (rosso `__CPM_NO_G2112N`)

**Misura (partite vere a 412 px di notte, cross gi50 dall'alto, moderno/comunale/inglese).** Le gradinate erano piani appesi
senza fianchi: dove una tribuna finisce (angoli aperti, varchi, inquadrature di sbieco) si vedeva il taglio dei gradoni senza
muro ne' bordo.

**Correzione (src/11).** `addStand` registra il profilo vero degli anelli (uno, due o tre, col camminamento) e dopo gli angoli
ogni tribuna in cemento riceve i due muri di testata con quel profilo, una copertina di cemento e un corrimano lungo il bordo
inclinato (terrapieni del borgo esclusi). Un profilo per forma di tribuna; pezzi fusi con quelli degli angoli, con matrici
relative al gruppo dello stadio (che gira alla ripresa, 7.732).

**Guardiano** `angoli-2112` esteso: testate 8 su 4 tribune (borgo 2); rosso con M+N spenti esce 1. Costo complessivo
angoli + testate **+5,0%** (inglese misurato tre volte: +20,8 / +2,2 / -2,1, rumore). stadi-071 verde (arena 297 mesh sul
tetto di 300: quasi pieno), stadi-70, folla-499, serata-314 verdi. Foto `testate-prima-dopo.jpg`.

## Pezzo 16 — angoli chiusi alti fino al colmo e coperti (rosso `__CPM_NO_G2112O`)

**Misura (cross gi50 di notte, camera alta, moderno/tedesco).** Negli stadi ad angoli chiusi la gradinata d'angolo era alta
l'80% della media delle due tribune: fra le due restava una tacca di cielo nero coi palazzi illuminati, e la copertura
completa si interrompeva sull'angolo.

**Correzione (src/11).** Con `corner:"closed"` (moderno, tedesco, spagnolo, olandese; non l'arena, che ha la corona) la
gradinata d'angolo sale al colmo delle tribune che unisce; con copertura completa ha la sua falda inclinata con filo di
gronda e travi, e il maxischermo d'angolo pende sotto il filo della falda, sopra i gradoni. Curve e angoli aperti invariati.

**Guardiano** `angoli-2112` esteso (alti 4 e coperti 4 su moderno/tedesco/olandese, alti 4 sullo spagnolo, nessun angolo
alzato dove non e' chiuso); rosso M+N+O esce 1. Costo complessivo **+5,3%** (tedesco +12,4%, moderno +11,8%: piu' tifosi
sulla gradinata piu' alta). stadi-071 e stadi-70 verdi. Foto `angoli-chiusi-prima-dopo.jpg` (notte: angolo, dall'alto, cross).

## Pezzo 17 — striscia LED a bordo campo con pannelli veri (rosso `__CPM_NO_G2112P`)

- **Difetto:** la striscia LED a terra davanti ai cartelloni (src/12, `_mkLed`, 44 segmenti) era fatta di scatole a tinta unita. Nelle viste da vicino degli highlight si leggevano come lastre colorate (oliva, granata, grigio) senza niente sopra.
- **Correzione:** ogni segmento prende la trama di un pannello LED (cornice scura, griglia di punti, marchio di fantasia della lista dei cartelloni, 6 trame condivise). L'onda di colore resta: la tinta moltiplica la trama, la scritta prende il colore e il fondo resta scuro. Geometria, varco del tunnel e numero di mesh invariati.
- **Guardiano:** `npm run led-2112` (provino, arena, borgo: 44/44 segmenti con trama in scena, almeno 2 marchi; rosso esce 1). Foto `led-prima-dopo.jpg` (sinistra prima, destra dopo; moderno e arena, 412 px, notte).

## Pezzo 18 — panchine scoperte, la fila dei cartelloni si apre davanti (rosso `__CPM_NO_G2112Q`)

- **Difetto:** le due panchine (x ±14, seduta a z -38) stavano dietro due file di cartelloni: il board LED di src/12 (z -34,8, alto 1,85, a x ±12,6) e i pannelli di `buildStadium` (z -35,2, a x ±11). Dal campo dei panchinari si vedevano solo le teste. Misura: 42 raggi su 42, dal campo verso i posti a sedere, fermati da un cartellone.
- **Correzione:** sul lato panchine i board davanti alle due panchine non ci sono più, e quello accanto (x ±25,2) parte dove la panchina finisce (|x| 20,6). Anche i pannelli di `buildStadium` a x ±11 sono tolti, e la striscia LED spegne i segmenti 7-8 e 13-14. I segmenti 9 e 12, accanto alla bocca del tunnel, restano perché tunnel-285 li usa come controllo di vista. Il nastro della competizione segue da solo. Il lato opposto non cambia.
- **Guardiano:** `npm run panchina-2112`, sugli stili provino, moderno, arena e borgo. Verde: 0 raggi coperti su 42. Rosso: 42 su 42, esce 1. Ripassati tunnel-285 (verde e rosso) e tunnel-245 (verde e rosso 245). Il rosso 255 non l'ho rifatto: riguarda lo schieramento, che questo pezzo non tocca.
- **Foto:** `panchine-prima-dopo.jpg`, coi corpi accesi a 412 px. Prima c'erano solo cartelloni, dopo si vedono i panchinari seduti.

## Pezzo 19 — cognome sopra il numero sulle maglie (rosso `__CPM_NO_G2112R`)

- **Mandato:** il coordinatore ha chiesto, il 21/12 alle 20:43, «giocatori da vicino: maglie con numero e nome».
- **Difetto:** sulle maglie dei corpi CGTrader c'era solo il numero. La 7.132 aveva tolto il cognome perché, messo su un piano a parte di larghezza fissa, strasbordava.
- **Correzione:** il cognome ora è dipinto nella stessa tela del numero (`_hyperShirtTex`), sopra il numero. Si rimpicciolisce fino a stare in 250/1024, senza scendere sotto 22 px; i nomi più lunghi vengono compressi da `fillText` con la larghezza massima. Il cognome arriva da `proc._name` per i compagni e da `hero._name` per l'eroe. Le chiavi delle cache includono il cognome: nessuna trama in più, perché era già una tela per numero.
- **Decisione di Antonio:** chiesta sulla scheda. Il pezzo è fatto sull'opzione consigliata e si spegne col rosso.
- **Guardiano:** `npm run nome-maglia-2112`. Verde: 22 maglie numerate su 22 con il cognome, eroe compreso. Rosso: 0, esce 1. Ripassati maglie-numero, sponsor-1090 e strisce-corpo: tutti verdi.
- **Foto:** `cognome-prima-dopo.jpg`.

## Pezzo 20 — righine dei calzettoni intere (rosso `__CPM_NO_G2112S`)

- **Difetto:** nella trama delle gambe le righine dei calzettoni sono oro. La ricolorazione del giro 48 (`_socksTex061`) le portava al colore di contrasto solo dove l'oro era saturo (b<g·0,70). Il centro e il bordo più chiari, per esempio (204,180,142), restavano oro, e da vicino ogni righina appariva a chiazze. Misura: 1.700-2.270 pixel oro rimasti per trama.
- **Correzione:** l'oro ora si separa dalla pelle per la tinta. Nell'oro il salto verde→blu supera quello rosso→verde, nella pelle succede il contrario. La regola vale nella fascia 0,40-0,58, a destra di 0,30. Risultato: 0 pixel oro rimasti, pelle invariata.
- **Guardiano:** `npm run calze-2112`, sul testimone `__CPM_SOCKS061.oro`, che conta i pixel di tinta lontana dal contrasto. Verde: 12 trame, massimo 0. Rosso: 2.268, esce 1. Ripassato kit-061: verde.
- **Foto:** `calzettoni-prima-dopo.jpg`.

## Pezzo 21 — pioggia e neve si vedono negli highlight

- **Difetto misurato.** Le gocce stavano sparse su tutto il volume dello stadio (650 su 132×64×92 u, una ogni 1.200 u³). Nel quadro di un highlight (punizione, notte, camera a ~8 u d'altezza), entro 25 u dalla camera, cadevano 1-2 gocce di pioggia e 0-2 fiocchi: da vicino la scena era asciutta.
- **Correzione (src/12, rosso `__CPM_NO_G2112T`).** Una cortina di gocce segue la camera: cubo 24×13×24 centrato 8 u davanti all'obiettivo, gocce che rientrano dall'altro lato quando la camera si muove, stessa velocità di caduta delle altre, mai a meno di 2,5 u dall'obiettivo. Pioggia: 700 righe sottili (trama 32 px) in somma di luce, che si leggono anche sul prato chiaro; neve: 400 fiocchi piccoli. Una chiamata di disegno in più, nessuna allocazione per fotogramma. Testimone `__CPM_VEL2112`.
- **Misura.** Guardiano `pioggia-2112` (scena disegnata, particelle `userData.meteo2112` nel quadro entro 25 u, tre letture): verde pioggia 70/86/96, neve 31/32/36, nessuna sotto 2 u; rosso 1/1/2 e 0/0/2, esce 1. Render mediano 7,8-8,4 ms col verde contro 8,3-10,2 col rosso: costo non misurabile.
- **Foto.** `pioggia-prima-dopo.jpg` (412 px, corpi accesi, notte).
- **Resta.** Prato bagnato senza riflesso dei riflettori e nebbia poco visibile: prossimi candidati.

## Pezzo 22 — il prato bagnato specchia i riflettori

- **Difetto.** Sotto la pioggia il prato era solo più scuro (×0,80): l'erba è Lambert, senza riflesso, e il bagnato non si leggeva. In TV un campo bagnato di sera specchia i riflettori in strisce lucide.
- **Correzione (src/12, rosso `__CPM_NO_G2112U`).** Con pioggia o temporale c'è un velo additivo sul prato (`bagnato2112`, y 0,02, sotto le righe). Per ogni testata di riflettore (`faro492`, al più 8) disegna una striscia di riflesso stretta di lato e lunga in profondità, spezzata a chiazze dove ristagna l'acqua, che nasce oltre 14-34 u dalla camera, più una lucentezza di taglio debole. Di giorno disegna solo la lucentezza col colore del cielo. Un piano, una chiamata di disegno, nessuna trama.
- **Misura.** Guardiano `bagnato-2112`: stessa camera, render con e senza velo, 4 camere di notte con pioggia. Il 99,9° percentile della differenza va da 8,7 a 154,3 (soglia: almeno una camera ≥ 25), la media resta fra 1,6 e 4,4 (soglia ≤ 6 in ogni camera: niente foschia). Notte asciutta: nessun velo. Il rosso esce 1. Render mediano a 7,4 ms con pioggia e velo, contro 7,8-8,4 senza: costo non misurabile.
- **22b.** Il provino e molti stadi moderni non hanno testate `faro492`: le luci sono banchi sul tetto. In quel caso il velo usava 4 punti finti a quota 30. Ora legge le SpotLight vere (torri e tetto, al più 8) e la striscia scende a 0,6. Guardiano: p99,9 83-165, media 2,4-4,0.
- **Taratura scartata.** Lobo largo e Fresnel 0,16: il campo diventava una foschia chiara. Lobo medio: aloni verdi vicino alla camera, che sembravano nebbia.
- **Foto.** `bagnato-prima-dopo.jpg`.

## Pezzo 23 — la nebbia si vede negli highlight

- **Difetto misurato.** Con la nebbia, THREE.Fog partiva a 62 u. La camera di un highlight sta a 7-15 u dall'eroe e gli spalti nel quadro a circa 60 u, quindi la loro quota di nebbia era 0. Di sera, poi, la nebbia prendeva il blu notte della palette: luminanza 0,07, saturazione 0,62. Scuriva gli spalti invece di velarli.
- **Correzione (src/12, rosso `__CPM_NO_G2112V`).** Con la nebbia: near 22, far 140, colore grigio di foschia illuminata (notte 0x4c545e, tramonto 0x5e5862, giorno 0xc2c8ce).
- **Misura.** Guardiano `nebbia-2112`. Spalti più vicini nel quadro a 60,6 u: quota 0,33 (soglia ≥ 0,25). Porta a 48,3 u: 0,22 (soglia ≤ 0,45, resta leggibile come chiede FOG-1). Colore: luminanza 0,326, saturazione 0,11. Notte asciutta invariata (near 95). Il rosso dà quota 0 e il colore blu, ed esce 1. Costo nullo: cambiano solo due numeri e un colore.
- **Foto.** `nebbia-prima-dopo.jpg` (highlight e vista larga). Nella vista larga di sera la curva lontana sfuma nel grigio: è voluto, perché è nebbia.

## Pezzo 24 — sul telefono i giocatori hanno l'ombra, e di notte quella dei quattro riflettori

- **Difetto misurato.** In un highlight a 412 px c'erano 766 maglie dei corpi, nessuna con castShadow: sul telefono le ombre vere dei corpi sono spente per costo. Nessun disco d'ombra: quello del 7.529 sta nella fabbrica CH38 e i corpi CGTrader nascono altrove. Da vicino l'eroe galleggiava sul prato, mentre il pallone l'ombra ce l'ha.
- **Correzione (src/12, rosso `__CPM_NO_G2112W`).** Solo sul telefono, due InstancedMesh (`ombre2112`). La prima è un'ombra di contatto fra i piedi di ogni corpo visibile. La seconda è un'ombra a sagoma umana per ogni luce, dalla parte opposta: di notte una per ognuna delle quattro SpotLight dei riflettori (la stella d'ombra della TV), di giorno e al tramonto una dal sole. La lunghezza è 1,8 u diviso la tangente dell'elevazione della luce, fra 0,7 e 3,6 u: più lunga sembrava una stella nera. Quando il corpo salta, l'ombra si stringe. Sul PC restano le ombre vere. Testimone `__CPM_OMBRE2112`.
- **Misura.** Guardiano `ombre-2112`, con camera ortografica a piombo sull'eroe e corpi nascosti, render con e senza ombre.
  - Notte: 5 corpi, 5 ombre di contatto e 20 ombre lunghe; scurimento entro 0,4 u dai piedi 0,18-0,22; 4 bracci d'ombra fra 1 e 2 u.
  - Giorno: 5 ombre di contatto e 5 ombre lunghe; scurimento 0,12.
  - Il rosso dà 0 ed esce 1. tunnel-285 è verde: le ombre non sono superfici ferme.
  - Costo: 2 chiamate di disegno e ~130 matrici per fotogramma.
- **Foto.** `ombre-prima-dopo.jpg`.

## Pezzo 25 — sui calci piazzati l'arbitro c'e'

- **Misura** (`__CPM_VOLA366`, punizione gi13, 412 px, corpi accesi): in ogni highlight senza fallo l'arbitro stava a x -90, fuori dallo
  stadio (regola 3DV-10 «non bloccare l'azione»). Punizione, rigore e corner si giocavano senza arbitro.
- **Correzione** (src/12, ramo `else if(isHL)` dell'arbitro): sui piazzati d'attacco ha il posto vero, lontano dalla traiettoria.
  Punizione: 6,5 u verso la porta e 5 u di lato dalla retta pallone-porta, dal lato della linea laterale (accanto alla barriera, fuori dal
  cono del tiro). Rigore: fra dischetto e limite, 7 u di lato. Corner: sul limite dell'area dal lato opposto alla bandierina. Entra col
  taglio di scena, poi passo d'uomo (6 u/s). Nelle altre scene resta fuori come prima. Testimone `__CPM_ARB2112`. Rosso `__CPM_NO_G2112X`.
- **Costo:** nessuno (una posizione).

## Pezzo 26 — il rigore si batte dal dischetto

- **Misura** (`__CPM_PPOS`, rigori gi5/gi58): la scena metteva l'eroe sul dischetto (89, 51), ma un passo dell'inseguimento del gioco
  fluido (intervallo di `playing` in src/15), gia' in coda prima che React rendesse la fase della scena, lo riportava sulla linea del
  reparto col tetto della difesa: eroe e pallone a (82, 53,5), sul limite dell'area, a 16 m dalla porta, sotto «Rigore! Sul dischetto».
- **Correzione** (src/15): se la scena ha gia' messo in posizione l'eroe (`stagedRef45`, regola 7.999.45) quel passo non lo riscrive.
  Rosso `__CPM_NO_G2112Y`. Vale per ogni piazzato messo in scena dal battito (sul banco anche per la punizione: pallone 27 → 28).
- **Guardiano** `npm run arbitro-piazzati-2112` (pezzi 25 e 26 insieme, righe MAPPA src/12|13 e src/15): punizione gi13 = arbitro sul
  posto (< 1 u), in campo, >= 3 u di lato e davanti al pallone; rigori gi5/gi58 = eroe a x >= 87 e arbitro in campo >= 4 u di lato.
  Verde 3/3 (lato 5,0 · eroe 89/88 · lato 6,3); rosso 0/3 (arbitro a -90, eroe a 82) ed esce 1. `rigore-posti-2112` verde.
- **Foto:** `arbitro-rigore-prima-dopo.jpg` (rigore: pallone dal limite al dischetto), `arbitro-punizione-prima-dopo.jpg` (arbitro accanto
  alla barriera).

## Stabilità (giro 1165 / PO-1391) — tre rossi della carriera erano del banco, non del gioco

- **Misura:** toast-intervista-247 rosso anche su main (3a3ab311): nessun toast dopo l'intervista. La foto del controllo mostra la modale
  «Dieci anni di te» (giro 1137, PO-447) aperta sopra tutto: il salvataggio di prova `save-190-s12-ovr93.json` (usato da 236 guardiani) e'
  alla stagione 12 con `seasonClosedAt` 11, quindi il riassunto nasce all'avvio e la modale ferma la coda dei toast (regola giro 26).
  Nel gioco e' giusto (un salvataggio vecchio la vede una volta); sul banco copriva ogni schermata.
- **Correzione (src/18):** come «Bentornato» (giro 1138) la modale che appare da sola resta spenta sotto `?cpmtest=1` salvo
  `__CPM_V447`; il riassunto nasce lo stesso e «Rivedi» dal Profilo funziona. `dieci-anni-447` accende `__CPM_V447` (verde, rosso esce 1).
- **toast-256:** chiusa la modale, gli avvisi delle sfide da grande (PO-390, giro 1137) accodati all'avvio escono prima di quello del
  caso; il controllo ora aspetta fino a 12 s l'avviso dell'investimento invece del primo toast che passa. Verde a 412 e 360, rosso visibile.
- **intervista-231:** verde (club e Nazionale, i due rossi si vedono). toast-intervista-247 verde, rosso visibile.
- **Ombre sul telefono (pezzo 24):** corsa Actions 50917489426 con memoria-938, fps-249, ombre-2112, volano-366, tunnel-285 tutti verdi:
  nulla da alleggerire.

## Candidato scartato — portiere steso oltre il palo sul tiro largo

Rivisto il fotogramma del censimento (tramonto, seme 2021, highlight 5): il portiere si tuffa verso un tiro che esce di poco a destra
e atterra appena fuori dal palo, poi si rialza. È la «parata mancata convincente» voluta (5.47.10), non un salto. Sul banco
(misura-367 con teatro acceso, sei tiri fuori) il portiere non scavalca mai il punto d'uscita del pallone. Nessuna correzione.
Rivisto anche il foglio del tramonto con esiti falliti (seme 31): primo piano del portiere sulla presa ai piedi e rinvio lungo,
nessun difetto nuovo.

## Stato del giro

Sei pezzi sul ramo `claude/project-thread-gyn9z4` (bdcc1a3, 399ee11, ad4b066, 81d3568, fae8fec, 6e62739), ognuno col suo guardiano
verde + rosso (abbraccio-2112, testo-fuori-2112, presa-2112, riquadro-parata-2112, rimessa-2112) e la sua riga nella MAPPA.
Pronto per il treno.

