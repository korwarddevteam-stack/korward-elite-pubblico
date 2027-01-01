# Giro 4071 · PO-4298 — Sul cross chi riceve non è più tagliato dal bordo

**Difetto.** Cross vicino (scena 17) giocato dopo un'altra scena: il compagno parte più lontano e, mentre il pallone arriva, sta sul bordo sinistro o fuori (1,01-1,13 del mezzo schermo) per circa 0,2 s, fino al colpo. Visto 4 volte su 4; GitHub lo segnava a 0,89 di presenza nel quadro.

**Correzione** (src/12, rosso `__CPM_NO_G4071`). La regola del 3121, lo sguardo a metà fra pallone e chi riceve, valeva solo oltre il secondo palo. Ora scatta anche sugli altri cross quando chi riceve sta uscendo dal quadro, col pallone a meno di 16 u dal punto di caduta, e resta fino all'arrivo. Nessuno scatto: lo sguardo ci va scorrendo. Misurato: 0,68-0,77. Costo: in quella scena il compagno è alto 0,145 dello schermo invece di 0,17 (limite 0,14).

**Prove**
- cross-vicino-1808: nuovo caso 4071 (verde fino a 0,9, rosso oltre 0,93), e il momento giudicato è il primo arrivo del pallone. Verde 3 volte su 3.
- cross-lungo-2116: ora l'eroe corre da chi ha segnato, quindi anche col rosso la camera torna, ma più tardi. Si giudica l'attesa dopo la rete: verde 1,3 s, rosso 2,1 s.
- deviato-dritto-2956: la deviazione provocata cerca fra sei punti di tiro, perché su GitHub i difensori partono da posti diversi. Il verde vale in tutti i punti provati.

# Giro 4072 · PO-4299 — Lo stesso sui cross dal fondo, e il compagno resta grande

GitHub ha mostrato due limiti del 4071: in scena 17 il compagno scendeva a 0,138 dello schermo (limite 0,14) e il rosso ballava. Cercando un caso fermo è uscito il difetto grosso: **sui cross dal fondo (92,12 e 92,88) chi riceve era del tutto fuori quadro** (1,58-2,06 del mezzo schermo).
Ora lo sguardo parte prima (quando chi riceve è a metà strada dal bordo), l'ottica si apre solo se pallone e compagno non ci stanno insieme, e dopo il colpo si richiude più in fretta. Otto punti di cross: bordo 0,77-0,92, altezza 0,146-0,175 (misurati con la chiusura a 4/s; la consegna usa 2,5/s, più prudente sul bordo: scena 17 0,81 e 0,168; dal fondo 0,88-0,90 e 0,135-0,141).

**deviazione-804**: su GitHub una deviazione su cinque non si vedeva, ogni volta in una partita diversa. Il difensore parte da 2,1 a 3,7 u, al limite della corsa vera fissata dal 3943; appena oltre il 3D rinuncia, ed è giusto. La prova rigioca una volta la sola partita con una rinuncia «lontano»; ogni altro motivo resta rosso.

# Giro 4073 · PO-4300 — cross-area-1281 provoca i suoi cross (solo prova)

Su GitHub (corsa 53085542953) la partita vera col seme 7 è finita senza nessun cross: «non giudicato», dopo nove minuti. Due ore prima, stessa prova e quasi stesso codice, era verde. Ora la prova provoca tre cross riusciti (gi16, gi17, gi46) e gira anche il braccio rosso: 50 secondi. Soglie invariate; il compagno si giudica fino a un secondo dopo il suo colpo, perché dopo la camera segue il pallone in rete.

## Giro 4074 (PO-4301)

**Gioco** (rosso `__CPM_NO_G4074`, guardiano `portiere-265`, caso nuovo «scelta scaduta»): se si lascia scadere la scelta su un'azione defilata, l'esito «Troppo tardi» risolve l'azione peggiore, che non
è un colpo di testa né un tiro né un cross: le tre regole che tengono il portiere fra i pali non valevano e lui correva a z 5,39, quasi due metri oltre il palo, a 3,2 u/s. Ora resta entro ±2,9 (misurato 0,78 u/s al calcio).

**Prove** (censimento di 28 su GitHub, corsa 53102960293):
- diciotto prove sceglievano mentre la scena era ancora in introduzione: la scelta veniva scartata e il caso restava «non giudicato». Ora aspettano la fase di scelta.
- `portiere-265`: nei tiri il tempo per scegliere non scade più prima della scelta della sonda.
- `consegna-1861`: finestra più lunga, la rincorsa (3888-3890) fa partire il calcio più tardi.
- `marcatore-nominato-3599`, `piedi-portiere-2029`, `tiro-subito-3697`, `volo-fuori-1624`, `parata-705`: tempo di scena e non di parete, oppure una seconda prova dichiarata quando la scena non è stata giudicata.
- `caricamento-1201`: il braccio rosso spegne anche il 2756, che lo copriva. `piede-598`: nel braccio rosso si accetta anche la mediana con almeno due scarti larghi.

## Giro 4075 (PO-4302) — solo prove

Censimento di 20 prove (cross, tiri, difesa, duelli) sulla 851, corsa GitHub 53142045955: 15 verdi, 5 rosse. Il gioco non cambia.
- `duello-testa-3670`: chiedeva una quota assoluta (1,95 u). Nel seme 582 ora salta un giocatore più basso, che sale di 0,45 u e arriva a 1,91. Ora si misura quanto sale (verde ≥ 0,3, rosso ≤ 0,22).
- `primo-passo-3179`: dal 3959 l'uscita insieme passa per uno stacco di camera, letto come uno scatto di 160 cm. Il fotogramma dello stacco non si giudica, i due bracci spengono il 3959 e la ripresa dura 15 s.
- `riparte-2784`: il rosso non separava perché 3202 e 3289 liberano già l'eroe. Il rosso li spegne e si giudica solo nel seme 68; il verde resta su tutti e due. Controprova: con 3202 e 3289 spenti ma il 2784 acceso l'eroe riparte (10,3 u).
- `tiri-2189`: «in volo» vuole due fotogrammi di fila, perché in gi116 una finta prima del tiro contava come tiro. Il verde KO ora stampa chi sta sulla linea e si ripete una volta.
- `sguardo-pallone-2325`: verde sul banco, su GitHub la scena 31 non era stata giudicata. Non toccata.

**Residuo nel gioco, non corretto**: in gi6, circa una volta su sei a macchina carica, un difensore fermo contro il palo (x 48,9 z 3,2) non può scostarsi e il pallone che entra gli passa a 0,2 u dalla scarpa. Mandarlo verso il centro lo farebbe correre davanti al portiere.
