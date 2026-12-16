# Rapporto giro 1022 — PO-1211 «migliora tutti gli highlights, rendili sempre più realistici possibile»

Ramo `claude/project-thread-oegsdt`, base 7.999.363 (repo pubblico). GAME_VERSION non toccata, docs/governo non toccata.
Lavoro a pezzi: questo rapporto cresce a ogni pezzo.

## Passo 1 — Elenco dei difetti di realismo (misurato, non a occhio libero)

Sonda nuova `tests/visual/misura-1022-filmini.mjs` (sonda, non guardiano): partite vere dal salvataggio S12, pilota automatico,
**corpi accesi**, schermo **412×915**, teatro acceso. Durante le fasi `hl_*` fotografa lo schermo e annota tipo d'azione, esito,
pallone, eroe e portiere. Sei partite (semi 1234, 99, 7, 2021, 55, 808), **39 highlight** filmati.
Limite dichiarato: in headless i fotogrammi sono radi (uno ogni ~0,6 s reali, il tempo di scena scorre lento); il movimento fine
(piedi che scivolano, scatti di camera) non si giudica qui. Nessun gol dell'eroe, nessun rigore e nessuna punizione nel campione:
per quei tipi non ho misura, quindi non li metto in elenco.

Ordinati per impatto visivo (il più evidente in alto):

| # | Tipo | Difetto visto | Dove (seme, highlight) | Stato |
|---|---|---|---|---|
| 1 | Cross parato | «Il portiere esce e blocca il cross», ma il portiere resta sulla linea, il pallone cade a terra 2,7 m davanti a lui e rotola verso il campo fino a 5,6 m: testo e 3D si contraddicono | 1234 h4 (68') | **corretto, pezzo 1** |
| 2 | Dopo ogni esito non-gol (muro, parata, respinta, contrasto) | il pallone resta fermo nel cerchio della zona e i 22 stanno immobili per 9-22 s reali: nessuno va sul pallone vagante | 1234 h1/h6/h7, 55 h5, 99 h2 | **falso allarme** (vedi sotto) |
| 3 | Contrasto finito in fallo | la scivolata parte lontano dal portatore, il pallone se ne va da solo, nessuno cade: fallo fischiato senza contatto visibile | 1234 h1 (7') | da riverificare (filmato col teatro spento) |
| 4 | Colpo di testa murato | il difensore «mura» un colpo di testa con una scivolata a terra: gesto incoerente con l'altezza del pallone | 1234 h6 (88') | **corretto, pezzo 3** |
| 5 | Conclusione di prima murata | prima del muro il pallone sale a campanile sopra la testa dell'eroe e poi riappare a terra fra i piedi del difensore | 1234 h7 (93') | da riverificare (filmato col teatro spento) |
| 6 | Cross dalla fascia | l'eroe e il suo marcatore si compenetrano nel gesto del cross (due corpi uno dentro l'altro) | 1234 h4 | **non confermato**: misura 0,56 u minimo, è contatto, non compenetrazione |
| 7 | Cross e testa, camera | dopo il cross la regia resta sull'eroe lontano: la presa/parata in area si vede piccola o non si vede | 1234 h4, 55 h5 | confermato col teatro acceso, prossimo |

## Pezzo 1 — La presa del portiere sul cross finisce in mano (rosso `__CPM_NO_G1022`)

**Causa misurata.** Sul cross parato col gesto della PRESA (`gk_catch`, non il tuffo che il testo chiede col giro 23) l'arco arrivava
alla quota del prato (0,22) 1 u davanti al portiere, il post-arco gli dava un rimbalzo (`deflect`, VY 0,8) e il pallone rotolava
verso il campo; il portiere si spostava solo di lato e chiudeva le mani sul vuoto. Guardiano col braccio rosso: pallone a terra
(quota 0,22) a **7,3 · 7,6 · 7,4 · 7,8 u** dal portiere, 0 fotogrammi su 57 «in mano».

**Cosa cambia (src/12):**
1. All'armo della presa: il portiere **esce** di 2,2 u verso il cross (mai oltre 3,2 u dalla linea), l'arco arriva a quota 1,42
   (mani, come la presa del portiere di casa del 7.238) 0,5 u davanti al punto d'uscita.
2. Nell'ultimo tratto del volo il pallone converge sulle **mani vere** del corpo (stesso blocco «Presa del portiere» del portiere di
   casa, ora usato anche per quello avversario).
3. Niente respinta dopo l'arrivo.
4. Per il resto della scena il pallone resta fra le mani (mani vicine) o al petto (clip finita), ultimo scrittore prima del disegno,
   firmato `presa1022` (codice scrittore 34). Testimone solo-sonde `__CPM_W1022`.

**Cosa NON cambia.** Il tuffo sul cross quando il testo dice «tuffo», le parate sui tiri, il portiere di casa, gli esiti, i testi, la
camera. A corpi spenti (banco del gate) non cambia la posizione del pallone durante il volo se non per la quota d'arrivo.

**Misure.**

| braccio | scene | pallone «in mano» (quota ≥ 0,6 e entro 0,9 u) | distanza mediana | quota mediana | portiere fuori dalla linea |
|---|---|---|---|---|---|
| rosso `__CPM_NO_G1022` | gi16 · gi83 · gi100 · gi93 | 0/19 · 0/17 · 0/21 · 0/22 | 7,3-7,8 u | 0,22 | — |
| verde | gi16 · gi83 · gi100 · gi93 | 21/21 · 21/21 · 21/21 · 22/22 | 0,27-0,35 u | 0,95 | 2,0-2,1 u |

Foto prima/dopo: `docs/sviluppo/giro1022/presa-prima-dopo.jpg`.

**Controlli.**
- `npm run presa-1022` (nuovo guardiano, riga nella MAPPA `src/12|src/13`): verde 3/3, rosso vede il difetto 3/3.
- `npm run portiere-295` (regola «la parata si chiude al portiere», tocca lo stesso ramo): verde col verde, rosso col rosso.
- `npm run test:logic`: verde. `npm run mappa-unica`: verde.
- **Non girati qui** (pesanti, li gira il treno su Actions): gate `validate-situations`, `partita-vera`, `replay`, `career-critical`,
  `save-compat`. Il gate gira a corpi spenti: la presa cambia solo quota d'arrivo e coda della scena del cross parato forzato.

## Correzione dell'elenco: la sonda aveva la costruzione spenta
`misura-1022-filmini.mjs` apre il gioco con `?cpmtest=1` e senza `__CPM_CINE`: così la costruzione dell'azione e il «vincitore
dell'esito» del giro 31 (`_post31`) sono spenti, e il pallone dopo un contrasto restava di nessuno. Rifatte le misure con
`CPM_FLAG=__CPM_CINE` (partite 1234, 2021, 7, 55):
- **difetto 2 (pallone abbandonato)**: falso allarme. Sui contrasti persi il vincitore prende il pallone (giocatore più vicino a
  0,1-0,2 u nella coda della scena). Nessuna modifica.
- **difetto 6 (corpi compenetrati)**: non confermato. Distanza minima eroe–avversario 0,56-0,6 u su 21 highlight (un pavimento di
  separazione esiste): è contatto, non un corpo dentro l'altro. Nella foto del seme 1234 h4 il marcatore è DIETRO l'eroe, coperto.
- **difetti 4 e 7**: confermati anche col gioco completo. **3 e 5** da rifilmare (non ricapitati nei semi rifatti).
La sonda ora annota anche `hd` (avversario più vicino all'eroe); `misura-1022-corpi.mjs` misura lo stesso sul banco (5 cross: 1
contatto a 0,58 u).

## Pezzo 3 — Il colpo di testa si mura in piedi (rosso `__CPM_NO_G1022B`)
**Causa.** Il muro del giro 41 (`src/12`, esito «blocked» su tiro e testa) mette il difensore più vicino al punto del muro in
`opp_tackle` e gli suona la clip `tackle`; finito il gesto del canale `_mateFx`, il ripiego dei gesti (`oppActType==='opp_tackle'`)
rimonta la scivolata. Sul colpo di testa il pallone passa al muro a 0,7-1,5 u d'altezza: il difensore gli scivolava sotto.
**Correzione.** Solo sulla testa (`t==="header"`): il gesto del muro è la clip `header` (la stessa della reazione di reparto
7.519) e il difensore è marcato `_tst1022` per la scena, così il ripiego non rimonta la scivolata. Passo e punto del muro
(giri 41/343, `_slideSpd10`) invariati; tiro invariato. Gancio di sola lettura `__CPM_GESTI1022(r)` (clip e peso degli avversari
vicino al pallone, letti dagli avatar disegnati).
**Guardiano `npm run testa-1022`** (corpi accesi, 412×915, pagina nuova per scena, esito forzato «blocked»), MAPPA nella riga di
src/12-13. Misure:
- verde 5/5 scene (gi1, 41, 55, 88, 124): 0 fotogrammi di scivolata vicino al pallone, colpo di testa del difensore in tutte,
  pallone a 0,72-1,54 u d'altezza mentre il difensore la prende;
- rosso (`CPM_ROSSO=1`) 3/3: scivolata in tutte (4-11 fotogrammi), nessun colpo di testa.
Foto `docs/sviluppo/giro1022/testa-prima-dopo.jpg` (gi53: a sinistra la scivolata, a destra il difensore in piedi).
**Controlli:** testa-1022 verde+rosso · difesa-343 verde (e rosso vede) · nomi-scrittori-696 verde (aggiunto il nome del codice 34
«presa1022» del pezzo 1, che mancava) · test:logic verde · mappa-unica verde. Non girati qui: gate, partita-vera (al treno).

## Difetto 7 (camera dopo il cross): misurato, lasciato
Sonda `misura-1022-camera.mjs` + gancio di sola prova `__CPM_ALTEZZA1022` (altezza apparente di portiere ed eroe). Cross parati sul
banco (gi16, gi67): all'arrivo del pallone portiere e pallone sono in quadro, il portiere alto 0,05-0,06 dello schermo contro
0,11-0,13 dell'eroe in primo piano. Si legge (foto: eroe in primo piano che si dispera, presa in fondo). Stringere o spostare la
regia è una scelta del PO (il 7.509 ha bocciato lo zoom stretto): non toccato. Nota: il riquadro «PRESA ALTA DEL PORTIERE» in alto
può coprire la presa.

## Nuovi filmini col gioco completo (semi 99, 808, `CPM_FLAG=__CPM_CINE`)
- Tiro murato di prima (ex difetto 5): col teatro acceso nessun campanile; il difensore scivola sulla linea e mura. Dopo il muro il
  raccoglitore 7.618 arriva a 1,2 u dal pallone e si ferma (sonda `misura-1022-murato.mjs`, 4 tiri: coda 1,1-1,3 u; in partita
  vera 1234 h7 resta a 4,3 u). Piccolo, non urgente.
- **Candidato prossimo pezzo:** 808 h4 (89'), cross riuscito «Palla perfetta per HUGHES, ma il portiere gli chiude lo specchio»:
  il pallone passa a 3,8 u d'altezza sopra il compagno (`hd` 0,9 u in pianta) e il portiere para un pallone che nessuno ha
  colpito; poi uno stacco ravvicinato sul portiere a terra, il compagno fuori quadro. Sul banco l'esito «riuscito» del cross non si
  forza con `__CPM_FORCE_OUTCOME=ok` (escono out/intercepted/saved): serve un'altra via per provocarlo.

### Prima misura sul banco del cross riuscito (sonda `misura-1022-ricevente.mjs`, `__CPM_FORCE_OUTCOME='success'`)
Scene di 8 s, 5 cross: due escono «chance». gi16: il pallone arriva al compagno a 0,52 u e 0,85 d'altezza, poi rotola via
(1,9 u dopo 0,8 s); gi87: il compagno più vicino resta a 1,14 u col pallone a 2,5 d'altezza, poi il pallone cade e si allontana
fino a 2,3 u. In nessuna delle due il compagno conclude entro la finestra: da capire se sul banco la conclusione del compagno è
spenta o se è il difetto visto in partita (808 h4). Le altre tre scene non hanno un esito leggibile (kind nullo).

## Cosa resta aperto
Prossimo: il cross «palla perfetta» che deve arrivare al compagno alla sua altezza e finire in una conclusione vista.
Da rifilmare: 3 (fallo senza contatto).

## Pezzo 4 — i gesti da fermo tengono i piedi (segnalazione PO 16/12 «si muovono sul posto senza senso»)
Misura a tappeto (misura-1022-posto.mjs, 7 tipi di highlight, corpi accesi): nessun corpo va avanti e indietro senza motivo (radice che oscilla 0,9% in lettura, 3,2% nell'esito) e nessuna corsa sul posto (ferma-455: 0,0%). Il movimento «sul posto» che si vede e' dei PIEDI che scivolano mentre il corpo e' fermo: peggiore il gesto di disperazione dell'eroe dopo il tiro sbagliato (clip `miss`, scivola 87,5%) e la sua coda (91,8%).
Correzione (src/12, `_passi469`): durante il gesto `miss` e la sua dissolvenza la regola dei passi del giro 469 resta accesa (piedi piantati, passo se serve). Rosso `__CPM_NO_G1022C`.
Guardiano `npm run piedi-1022` (famiglia tiro, verde contro rosso sulle stesse scene): rosso scivola 66,7%, verde 16,7% (soglie: rosso >= 50%, verde <= 0,6 x rosso). ferma-455 resta verde (scivola a radice ferma 17,7% → 15,7%). Foto non fatte: il difetto e' un movimento, i numeri sono per piede-fotogramma.
Aperto: le cerimonie e le altre scene 3D fuori dagli highlight non sono in questa misura (guardiano comune del giro 1029).

## Pezzo 5: piedi che scivolano nei momenti da fermo, verso lo zero (16/12, sopra main 7.999.385 col giro 1029)
Misura: sonda pattinamento-451, corpi accesi, famiglie tiro · difesa · piazzati, corpi a radice ferma, cause «da fermi» (riposo, disappunto, pressing, chiamata, conduzione).
Prima: corpi vicini alla camera 20,9% dei piede-fotogrammi che scivolano (lod0), tutti 12,3%.
Cause trovate e corrette (src/12, `_passi469`):
- pressing, chiamata e conduzione montati a radice ferma: la clip è una corsetta, il corpo fermo «correva sul posto» (65-100%). Piedi piantati alla quota del piede più basso, passo solo se la posa si allontana davvero (rosso `__CPM_NO_G1022C`).
- il piede piantato prendeva beccheggio e rollio dalla posa: la punta strisciava (era la causa maggiore, 65-77% → 16% sul pressing). Ora il piede piantato a terra tiene tutta la sua direzione (rosso `__CPM_NO_G1022D`).
- isteresi: chi è piantato si scioglie solo oltre 0,6 m/s (la «lascia» a radice ferma scivolava 56-100%).
Dopo (con il giro 1029 di main): corpi vicini 4,7%, tutti 4,1%. Guardiano `npm run piedi-1022` ora sui momenti da fermo di tiro+difesa: verde 3,8%, rosso 12,4% (soglie verde <= 6%, rosso >= 8% e >= 1,5 x verde). Verdi anche ferma-455, volano-366, portatore-286, test:logic.
Provato e tolto: limite di velocità di rotazione dei corpi fermi (nessun guadagno misurabile, piazzati peggio).
Restano: corpi che ruotano su se stessi (+gira 7-36%), disappunto nella sua coda (idle<miss 44%), scivolate e tuffi (movimento voluto).
Foto: un fotogramma fermo non mostra uno scivolamento e nelle scene forzate l'eroe è in movimento (6 fotogrammi di gi128 guardati): i numeri sono per piede-fotogramma.

## Pezzo 6: sull'occasione il cross va al compagno che deve concludere (filmino 808 h4)
Misura (misura-1022-ricevente, cross con esito «occasione sprecata, para il portiere», `__CPM_SPRECA174=saved`, corpi accesi, 8 scene): la consegna dopo il cross puntava sempre a goal-6. In 2 scene su 8 (gi99, gi148) il compagno restava a 2 u o più, nessuno toccava il pallone e dopo l'attesa di riserva (7.605) partiva la conclusione: il portiere parava un pallone mai colpito (gi148: pallone 2,6 sopra il compagno, poi fermo 4-5 s davanti al portiere).
Correzione (src/12, ramo `cross_goal`): solo sull'occasione, il bersaglio della consegna è il compagno che la attacca; si incontrano, lui la colpisce (di testa a 1,9) e parte l'esito deciso dal motore. Firma scrittore 35 `consegna1022`. Rosso `__CPM_NO_G1022F`.
Guardiano `npm run consegna-1022`: verde 8 occasioni su 8 col tocco, rosso 2 senza tocco. Verdi cross-218, testa-380, nomi-scrittori-696. Limite: in gi148 il compagno è lontano e la testata parte da ~30 u dalla porta (il cross della scena cade lontano da tutti: non toccato).
portiere-715 (cross forzati a gol, ramo non toccato dalla correzione): 1 scena su 5 rossa in due corse, ogni volta una scena diversa, quella col portiere che parte a z 1,1 (guadagno 0,6 u); sulla base senza modifica la stessa corsa è uscita verde con partenze diverse. Lo segnalo come instabile, da far giudicare al treno.

## Pezzo 7 — mani, dita e guanti del portiere (16/12 sera, richiesta PO «occhio alle mani, al numero di dita»)

**Misura.** Nuovo gancio di sonda `__CPM_MANI1022` (solo `cpmtest`): angoli delle tre falangi di ogni dito, lunghezza, scala, e
primo piano 256 px di ogni mano dal fotogramma vivo. Sonda `misura-1022-mani.mjs` (corpi accesi, notte, tiro/cross/testa/contrasto,
lettura · gesto · coda).
- **Eroe**: 5 dita su 5 su tutte le 24 mani misurate, pose naturali (falangi 9-60°, nessuna iperestensione, scala sana). Le dita
  non hanno chiavi nelle clip: restano nella posa rilassata del modello in tutte le fasi (non è un difetto visibile, dichiarato).
- **Portiere**: guanti «a schegge». Causa misurata: la mano CGTrader è un pezzo a sé (261 vertici, 304 triangoli) ritagliato dalla
  TRASPARENZA della texture della pelle (alphaTest 0,5, doppia faccia); il guanto del giro 201 era un materiale a tinta piatta senza
  texture, quindi mostrava le schegge di poligoni che la pelle scarta. In più le facce di confine restavano color pelle e il
  polsino correva lungo gli spigoli (zig-zag).

**Correzione** (`_guanti201`, src/12): il guanto tiene texture e ritaglio della pelle, con le pieghe (luminanza) sotto il suo colore;
le facce del polso stanno in entrambi i gruppi e il guanto si ferma dove il peso delle ossa della mano scende sotto metà (attributo
`mano1022`), con un polsino leggermente più scuro. Rosso `__CPM_NO_G1022G` = il guanto di prima. Il testimone `__CPM_GUANTI201`
conta come prima (stesse 3.412 facce sul corpo intero).

**Guardiano** `npm run guanti-1022` VERDE: verde 12 mani 5/5 dita, 6 guanti con ritaglio e polsino; rosso 0 su 6.
Foto prima/dopo: `giri/giro1022/guanti-prima-dopo.jpg`.

**Non girati / noti.** `guanti-201` è ROSSO anche sul codice di prima (quote per pezzo identiche col rosso 1022: 0,281 · 0,374 ·
0,342 contro tetto 0,30): le braccia nude sono pezzi piccoli a sé, e lì la mano è più di un terzo delle facce. Il tetto era tarato
sul corpo intero; da riguardare col treno (non abbassato né alzato qui). Gate e partita-vera lasciati al treno.

## Pezzo 8 — il fallo dell'eroe si vede (difetto 3, rifilmato col teatro acceso)

**Rifilmato** (seme 1234 h1, teatro e costruzione accesi): il contatto della scivolata ora si vede (l'eroe arriva sui piedi di
Mitchell), ma il riquadro diceva «FALLO · Cartellino meritato» mentre l'avversario restava in piedi e ripartiva palla al piede.
**Causa:** con chiave «foul» il descrittore difensivo (`resolveDefensiveOutcome`) era quello di un intervento qualunque; il 3D non
sapeva del fallo. **Correzione:** src/15 manda al 3D `kind:"foul"`; src/12 lascia il pallone un passo avanti a chi lo aveva e quel
corpo cade al contatto (inciampo → a terra → si rialza, i gesti della caduta 7.999.8) restando dove è stato toccato (canale
`_vit1022`). Rosso `__CPM_NO_G1022H`. **Guardiano** `npm run fallo-1022`: verde 3/3 scene con caduta, spostamento a terra 0;
rosso 0/3. Foto: `giri/giro1022/fallo-prima-dopo.jpg` (sopra prima, sotto dopo). test:logic verde, mappa-unica verde.
Non girati: gate, partita-vera.

### Pezzo 8b — il pallone del fallo resta lì
Filmato gi128: chi subiva il fallo cadeva, ma il pallone rotolava a 6-10 u e lui, rialzato, ripartiva palla al piede.
Cause: la regola «vincitore» del giro 31 (sulla fallita elegge il portatore e gli dà il pallone 2,5 u oltre l'eroe) e il tetto
«pallone 4 u dietro» delle fallite difensive. Sul fallo (kind "foul") nessuna delle due si applica più (rosso `__CPM_NO_G1022H`).
Misura (fallo-1022, ora controlla anche la distanza pallone-vittima a 4,5 s di scena): prima 5,7-6,3 u, dopo 3,1-3,4 u (soglia 4).
Verde gi31/gi128/gi137 cade e si rialza, spostamento 0; rosso nessuna caduta. test:logic verde.

### Misura dopo il pezzo 8b (ferma-455, tiro+difesa, solo verde/rosso 455)
Verde: corsa sul posto 0,0% · scivola 16,6% (rosso 7,6%/19,6% prima del giro). «+gira» (corpi che ruotano) residuo: 5,7% + 4,9% + 4,9% delle cause, non piu' in testa.
Il salto «g:miss lod0 presa» (7 fotogrammi, 8 m) visto in 2 corse su 7 non si riproduce: misura-469 su gi0/50/55 (successo e fallimento) nessun salto dell'eroe, pattinamento tiro x4 (con e senza la correzione provata) miss a 0-8 cm.
Correzione provata (passo invece dello scatto quando la presa si stacca nel disappunto) TOLTA: senza un difetto riprodotto non si spedisce (No Blind Fix).
Resti principali: corpi lontani (lod2) col riposo e la radice che striscia fra 0,3 e 0,6 m/s («idle lod2 libero:moto»), e i gesti di caduta/rialzo dei corpi lontani (il piede si sposta perche' il gesto lo chiede).
