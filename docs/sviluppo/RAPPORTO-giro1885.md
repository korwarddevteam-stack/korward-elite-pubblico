# Giro 1885 / PO-2112 — le conclusioni dei compagni

Richiesta di Antonio (24/12 08:14): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».

## Misura
Sonda `tests/visual/misura-1885.mjs` (copia di film-1700 a passo fisso 33 ms, corpi accesi): per ogni fotogramma dell'esito registra i gesti dei corpi diversi dall'eroe (clip, peso, tempo). Banco gi16, gi25, gi26, gi47, esito riuscito.

Difetto trovato in 4 scene su 4: il compagno che conclude fa la clip del calcio con un piede (`kick~m`, destro) e subito dopo, a pallone già partito, la rimonta con l'altro piede (`kick`, sinistro) per 3 fotogrammi. Causa: la richiesta del gesto (`_mateFx`, 0,55 s) vive più della clip; il rilascio di fine clip lasciava un fotogramma vuoto e quello dopo la richiesta ancora viva la rimontava.

## Correzione
`src/12-three-match-view.jsx`, scelta dei gesti dei corpi: finita la clip chiesta, la richiesta del compagno è spesa (`_mfx.s1885`). Rosso `__CPM_NO_G1885`.

## Esito
- Guardiano `npm run doppio-calcio-1885`: verde 1 calcio in ognuna delle 4 scene; rosso 2 calci in 4 scene su 4.
- Verdi: finalizzatore-415, testa-380 (braccio verde), frozen-mate, gate (vedi commit).
- Non girato: braccio rosso di testa-380 (riguarda __CPM_NO_G380, non toccato).

## Visto e non fatto
- Il tiro del compagno avviene spesso lontano dalla camera, che resta sull'eroe: il compagno è piccolo e la conclusione poco leggibile (regia: area del thread degli highlights WOW).
- gi26: il compagno tira quasi dalla linea di fondo, angolo strettissimo.

# Giro 1886 / PO-2113 — nessuno salta di testa col pallone lontano

## Misura
Con la stessa sonda (che ora registra anche il pallone), banco gi16, gi17, gi46 (cross riusciti e sbagliati): nel fotogramma in cui l'eroe calcia il cross, il difensore più vicino al punto d'atterraggio montava il colpo di testa (reazione di reparto 7.519, coda del giro 343) col pallone a 16-21 u da lui. Restava in posa di stacco per tutto il volo, proprio accanto al compagno che poi conclude: 3 scene su 3, con l'esito riuscito e con quello sbagliato.

## Correzione
`src/12-three-match-view.jsx`: sul cross la reazione va in attesa (`_x1886`) e si esegue solo col pallone entro 3,2 u, la stessa soglia del finalizzatore. Se il cross ha un compagno che lo attacca (`crossRcvMesh`), il pallone è suo e il difensore non salta, perché il canale `_mateFx` è uno solo. Rosso `__CPM_NO_G1886`, testimone `__CPM_X1886`.

## Esito
- Guardiano `npm run testa-vuoto-1886`: verde, nessun colpo di testa partito oltre 5 u (resta solo quello vero del compagno a 0,6 u su gi46). Rosso: 18,5 · 16,2 · 21,4 u.
- Verdi: squad-react (la reazione sul cross c'è ancora dove non c'è il compagno: 0,8 u), reazione-252, difesa-343, gate PASS 00001505.
- Foto: giri/giro1845/testa-vuoto-prima-dopo.jpg (Okoro: prima è fermo in posa di stacco, dopo corre).

# Giro 1887 / PO-2114 — il piede del compagno arriva al pallone

## Misura
Sonda `tests/visual/misura-1887.mjs` (misura-1885 + ossa dei piedi del corpo disegnato, foot/toe/ball, senza le ossa ik). Sono state misurate tutte le 211 azioni d'assist con esito riuscito. La clip del calcio del compagno (`kick`, 0,458 s, piede avanti a metà clip) partiva nel fotogramma in cui partiva il pallone. Al colpo il pallone era già a 3-10 u dal piede: mediana 3,8 u, 138 calci su 164 oltre 1,5 u.

## Correzione
In `src/12-three-match-view.jsx` (`sr.current._p1887`):
- chi chiede il calcio dichiara quanto manca alla partenza del pallone;
- la clip sta sulla sua fase, cioè contatto meno il tempo che manca;
- sul tiro dopo lo stop il calcio parte durante lo stop;
- sui calci col pallone che parte subito (ripiego senza stop, cross del compagno all'apertura, avversario che calcia il pallone in arrivo) la clip comincia dal contatto.

Rosso `__CPM_NO_G1887`.

## Esito
- Sulle 211 azioni la mediana scende a 0,43 u e restano 3 calci su 163 oltre 1,5 u (gi84 e gi87 a 1,7-1,8 u, gi96 a 2,8 u). Sono tutti calci su cross basso, dove il pallone arriva al compagno. Ho provato a farli cominciare dal contatto: gi16 e gi17 peggiorano, quindi la prova è stata tolta.
- Guardiano `npm run piede-pallone-1887`: verde 0,32-0,58 u su 7 scene; rosso 1,7-9,4 u, con 5 scene oltre 2 u.
- Verdi anche doppio-calcio-1885, finalizzatore-415 e frozen-mate.

# Giro 1888 / PO-2115 — il compagno tira da un punto credibile e il tiro va dritto

## Misura
Con la stessa sonda:
- **Punto di tiro.** Il compagno riceveva sul fondo, a x 42-43 e 11-21 u di lato, cioè a 6 u dalla linea di porta. Da lì vedeva la porta sotto 5-14 gradi (gi19, 46, 64, 66, 89, 95, 176). La palla convergeva sulla z del ricevente, che corre dritto avanti.
- **Traiettoria.** Il tiro che segna aveva la x che arrivava subito a 2 u dalla rete (AWAY_GOAL_X-2) e la z che calava piano. Il pallone correva parallelo alla linea di porta e poi entrava, con uno scarto dalla retta fino a 4,4 u.

## Correzione
In `src/12-three-match-view.jsx`, consegna al ricevente: quando il tocco sarà un tiro (incontro a x>=22, non sulla fascia), la palla gli va incontro dentro un cono verso la porta. Il limite è |z| <= 0,75 × la distanza dalla linea, mai sotto 6, e il ricevente la insegue tagliando verso il centro.

Il tiro che segna va verso la linea di porta e verso un punto dentro i pali (un quarto della z di partenza, al massimo 2,2), con lo stesso passo sulle due coordinate. Il tratto in rete usa lo stesso punto. Esito e probabilità non cambiano.

Rosso `__CPM_NO_G1888`.

## Esito
- Guardiano `npm run tiro-compagno-1888` (8 scene): verde, con angolo minimo 10,9 gradi da lontano e 14,3 vicino alla porta e scarto massimo 1,7 u. Il rosso ha 6 scene fuori regola: angoli di 8,2 gradi dal fondo e scarti di 3,5-4,3 u.
- Gate PASS 14/14, fingerprint 00001505, con 1887 e 1888 insieme.
- Non girati: outcome-not-goal e goal-postarc (il tratto in rete cambia solo nella z di arrivo).

## Visto e non fatto
- Il portiere sta a x 41 (7 u fuori dalla porta) sui tiri del compagno e il suo tuffo viene rimontato più volte (gi61, gi69). Il portiere appartiene a un altro thread.
- Dopo il gol il pallone fa un piccolo scatto verso il palo, a z ±3,3 dentro la rete.

# Giro 1889 / PO-2116 — chi è in scena non sparisce

## Misura
Ho guardato il tiro del compagno a figura intera con una telecamera di prova ravvicinata (di lato, di fronte, da dietro; gi47, gi176, gi64), corpi accesi. Il controllo, la gamba che carica, il colpo e lo slancio sono coerenti fra loro e col pallone. Il difetto vero sta subito dopo: nel fotogramma in cui finisce il gesto, il compagno che ha appena tirato **sparisce a schermo in pieno quadro**, col nome sopra. Il roster degli highlight disegna solo l'eroe, il portiere, i tre più vicini al pallone e chi sta facendo un gesto. Col pallone in volo verso la porta lui non è più fra i tre.

La sonda `sparisce-1889` conta i corpi che erano disegnati al fotogramma prima, stanno ancora nel quadro e ora sono spenti. Su 7 scene (47:0, 176:0, 57:0, 64:2, 29:0, 89:0, 95:2) le sparizioni sono 3-9 per scena, in tutte e 7.

## Correzione
`src/12-three-match-view.jsx`, roster degli highlight, prima della regola del giro 1714. Nello stesso highlight chi era disegnato resta disegnato finché sta nel quadro: al massimo 8 corpi in più, i più vicini al pallone, già al dettaglio più leggero. Esce solo quando lascia il quadro, con 3 u di margine perché il fotogramma disegnato allarga l'ottica della regia (giro 241). Una prima stesura con 4 corpi e margine 1,2 lasciava 3 scene su 7 con sparizioni. Rosso `__CPM_NO_G1889`.

## Esito
- Guardiano `npm run sparisce-1889`: verde con 0 sparizioni su 7 scene. Il rosso (`CPM_ROSSO=1`) ha sparizioni in 7 scene su 7.
- punizione-1272 verde (16 e 19 corpi disegnati, barriera 4/4).
- budget-1631, con e senza la correzione sulla stessa macchina: chiamate di disegno e triangoli uguali entro il 5% in tutte le 12 misure. Il guardiano è rosso in tutti e due i bracci (24 sfori senza la correzione, 17 con) per i tempi JS: col processore rallentato 4 volte questa macchina fa 45-120 ms contro una base di 47-54. Non è un effetto della correzione.
- Gate PASS 14/14, fingerprint 00001505.

# Giro 1890 / PO-2117 — il pallone dell'incornata del compagno parte dalla fronte

## Misura
Ho aggiunto a `misura-1887` il campo «ph», che porta la distanza fra l'osso della testa del corpo disegnato e il pallone, più le due quote. L'ho girato su 30 cross d'assist riusciti, con 7 secondi per scena.
- In 13 scene su 13 con l'incornata di un compagno, al distacco la testa era a 0,65-0,75 u dal pallone. Il pallone restava fermo a quota 1,57, 0,6 u davanti al corpo logico, mentre la clip di testa alzava la fronte fino a 1,74-1,9: il pallone partiva dal mento. Si vede bene nelle foto ravvicinate di lato (gi46, gi100).
- Metà dello scarto in quota non veniva dalla sospensione: il richiamo a terra («y rest 0.22», src/12 ~10028) lavorava anche durante la sospensione e abbassava il pallone da 1,9 a 1,57 a ogni fotogramma. L'ho trovato mettendo un setter sulla quota del pallone, con un gancio solo per la prova, poi tolto.

## Correzione
`src/12-three-match-view.jsx`, sospensione dell'incornata (`_cgHold`). Col corpo disegnato il pallone segue la fronte: l'osso della testa, che sta alla base del cranio, +0,14 in alto e +0,18 nella direzione in cui il compagno guarda. In quel fotogramma il richiamo a terra non lo tocca (`_pin1890` sul contatore `_fr295`). Il calcio basso del giro 364 resta com'era. Rosso `__CPM_NO_G1890`.

## Esito
- Guardiano `npm run testa-fronte-1890` (6 scene): verde con 0,34-0,44 u al distacco e pallone 0,07-0,15 sopra l'osso della testa; il rosso sta a 0,67-0,72 u in 6 scene su 6.
- testa-380 verde 6/6 e il suo braccio rosso boccia 6 scene. testa-vuoto-1886 verde.

## Visto e non fatto
- (Ritirato.) Avevo scritto che in 3 scene su 6 il pallone si staccava prima del salto. Era lo strumento: il guardiano cercava il distacco come «passo del pallone oltre 0,25 u», e col pallone attaccato alla fronte quel passo lo fa anche il corpo che avanza. Ora il distacco è il fotogramma dopo il quale la distanza dalla testa cresce di oltre 0,3 u: in 6 scene su 6 il pallone parte con la testa a 1,73-1,79, cioè in cima al salto. Guardiano rifatto: verde e rosso come prima.
- Nei cross gi50 un difensore avversario fa la clip di testa col pallone che cade a 1,2-1,9 u da lui. Non è un compagno e non l'ho toccato.
- Gate PASS 14/14, fingerprint 00001505.

# Giro 1891 / PO-2118 — lo stop del compagno sull'assist è sul suo piede

Mandato del coordinatore (24/12, dalla frase di Antonio sulle chiusure): guardare da vicino i difensori che chiudono e i compagni che passano, stoppano e crossano.

## Misura
Con `misura-1887` ho girato 14 passaggi e cross intercettati, 20 cross respinti forzati e 16 assist riusciti, tutti coi corpi accesi.
- **Stop del compagno.** Nel beat di controllo (src/12, `_rcvCtl`) il pallone veniva messo a 0,7 u in +x dalla radice logica. Quando lo stop comincia il pallone è ancora a circa 2 u, quindi salta in un solo fotogramma di 1,0-2,6 u (7 scene su 8). Se il compagno arriva di corsa di lato, a fine stop il pallone gli resta accanto, a 0,7-0,9 u dal piede più vicino (gi187, gi52, gi188). Col compagno fermo e girato verso la porta la distanza era già 0,2 u.
- **Cross respinto (muro del giro 1287/1596).** Il pallone arriva quando la clip della scivolata è al 21-35% e il piede è a 0,7-0,9 u (gi72, gi93, gi94 in una corsa). Rifatta con l'esito forzato, la stessa lista dà 0,05-0,3 in metà delle scene: il dato cambia fra una corsa e l'altra. Ho provato ad anticipare la clip fino a gamba distesa all'arrivo: due scene peggioravano (2,0-2,2 u), quindi ho tolto la prova.

## Correzione
`src/12-three-match-view.jsx`, beat di controllo del ricevente. Col corpo disegnato, per tutta la durata dello stop il pallone rotola verso il piede più vicino, 0,15 u davanti a terra: al più 14 u/s rispetto al compagno e senza scatti. Quando parte il calcio del giro 1887 il pallone resta dov'è rispetto alla radice. Senza corpo vale la regola di prima. Rosso `__CPM_NO_G1891`.

## Esito
- Guardiano `npm run stop-1891` (6 scene, braccio rosso compreso).
  - Verde: passo del pallone all'apertura 0,36-0,55 u e piede-pallone a fine stop 0,12-0,33 u.
  - Rosso: passo 1,01-2,58 u e piede-pallone fino a 0,92 u, tutte e 6 le scene fuori soglia.
- Foto di lato prima e dopo, gi52: `stop-compagno-prima-dopo.jpg`.

## Visto e non fatto
- Il cross respinto descritto sopra, perché non è stabile.
- Nella clip `mx-soccer-tackle-3` dell'intercetto il difensore finisce a terra con una gamba alzata verso il cielo (gi160). È una clip di scivolata, quindi è del thread delle braccia in partita.
- Nel tiro del compagno dopo lo stop, al distacco il piede è a 0,5-1,0 u in 3 scene su 8 (gi148, gi113, gi26), sia prima sia dopo la correzione. È la misura del giro 1887, presa qui con un criterio di distacco diverso: non l'ho toccata.

# Giro 1892 / PO-2119: sulla seconda consegna dell'assist qualcuno tocca il pallone

Segnalazione del thread della camera, 24/12: dopo un assist riuscito con seconda consegna (assist_recv, poi cross_goal, poi in_net) su gi28, gi29 e gi122 il pallone entra in porta senza che nessuno lo tocchi.

## Misura
Testimone `__CPM_G1892`, che registra la distanza fra il terzo uomo e il pallone quando parte la conclusione. Le scene giudicate sono gi28 con scelta 1 e gi29 con scelta 0, con esito riuscito. Su gi122 e gi28 con scelta 0 l'esito era «occasione», già coperto dal giro 1022F.
- Il terzo uomo d'emergenza (`_cgRun`) era il compagno più vicino al pallone, a 14-20 u. Quando scattava l'attesa di riserva (`_cgLate`) si trovava a 14,5-27,8 u dal pallone, e il pallone entrava in porta da solo.
- Ho registrato la sua corsa fotogramma per fotogramma: su gi28 avanzava a 0,7 u/s, perché aveva due guide. Lo muoveva la sua corsa (animOne in cross_goal) e lo riportava indietro anche il suo posto di reparto, cioè il driver dei fuori palla. È lo stesso difetto del giro 1722.

## Correzione (src/12)
1. L'uomo della consegna d'emergenza non riceve più la guida di reparto né la separazione dei corpi.
2. Sul gol l'uomo diventa il compagno più vicino al punto di caduta (goal-6). Il pallone va al punto d'incontro, cioè il punto di caduta se lui ci arriva nel tempo della consegna, altrimenti il punto della sua corsa dove ci arriva a 8 u/s. La consegna dura quanto serve a lui (tetto 2,6 s). Se l'uomo è a meno di 10 u dal pallone, prima dell'attesa di riserva ci sono 1,4 s in più.
3. Se si incontrano a più di 16 u dalla linea di porta, il pallone arriva a terra e lui lo calcia col tiro del compagno (assist_shot, giri 1887-1888). La prima prova senza questo passo faceva un colpo di testa da 30 u, con il pallone che poi rotolava in rete.

Sull'occasione resta la regola del giro 1022F. Rosso `__CPM_NO_G1892`.

## Esito
- Guardiano `npm run consegna-1892`: col verde l'uomo è a 2,99 e 3,16 u dal pallone alla conclusione, col rosso a 27,8 e 24,9 u.
- Gate 14/14 con impronta 00001505. Sono verdi anche tiro-compagno-1888, testa-fronte-1890, piede-pallone-1887 e stop-1891.
- Foto: `seconda-consegna-dopo.jpg`.

## Rimane
- Su gi29 il compagno parte curvando (z da −10 a −16) e il pallone lo aspetta circa 1,5 s sul punto d'incontro.
- La conclusione parte comunque da 30 u, perché in queste scene non c'è nessun compagno in area.

## Tiro murato
Su main 2e358214, con il giro 1855 dell'altro thread, il pallone arriva sul difensore a 0,55-0,65 di quota e il piede lo tocca a 0,15-0,6 u in 9 scene su 10, quindi non l'ho toccato. Sul mio ramo prima di quel giro arrivava a 1,2-1,7 di quota. Il caso che resta, gi113 scelta 1 con il difensore a 6 u di lato, l'ho mandato a quel thread.

`misura-1887`: le ossa dei piedi si cercano di nuovo se il corpo non era disegnato al primo fotogramma, perché prima su 7 corpi su 10 il campo pd restava vuoto.

## Giro 1893 · PO-2120 — il compagno che passa nella costruzione dell'azione calcia

**Difetto (misurato).** Nella costruzione dell'azione (beat pass/give/through/cross di un compagno, src/12 esecutore tlSeg) il pallone partiva dai piedi del compagno senza nessun gesto: sul banco (113:1, 18:2, 150:2, 162:1, esito fail, tiro murato) nei fotogrammi prima dell'arco dell'eroe nessun corpo non eroe aveva un gesto montato. L'unico gesto del build-up era la finta (gambe585).

**Correzione.** Mezzo secondo prima della partenza (fine del beat precedente) il compagno che passa chiede la clip «pass» (`_mateFx`) e `_p1893` tiene la clip sulla fase del contatto (36% della clip del pacchetto, 0,458 s, misurato sul corpo in campo: il piede che calcia e' piu' veloce fra 0,14 e 0,20 s), come il calcio del giro 1887. Se il beat del compagno e' il primo, la clip parte gia' sul contatto. Gli esiti non cambiano.

**Misura.** Piede-pallone minimo con la clip montata: 0,10 / 0,11 / 0,09 u (113:1, 18:2, 162:1); col rosso nessun gesto (0 fotogrammi). Su 150:2 il passaggio cade dentro uno stacco nero.

**Guardiano.** `npm run passaggio-1893` (verde + rosso `__CPM_NO_G1893`). Verdi: gate 14/14 (fingerprint 00001505), stop-1891, piede-pallone-1887, ricevente-1284, frozen-mate.

## Giro 1894 · PO-2121 — nel gol a tre tocchi un compagno attacca l'area

**Difetto (misurato).** Negli assist con seconda consegna (passaggio dell'eroe → ricevente → terzo uomo, gi28 scelta 1, gi29 scelta 0) nessun compagno era in area quando il ricevente serviva: il punto d'incontro cadeva oltre 16 u dalla porta e il terzo uomo tirava da 29,2 / 29,7 u (testimone `__CPM_G1892`).

**Correzione (src/12).** `_run1894`: dal volo del passaggio dell'eroe fino alla seconda consegna, il compagno più vicino al punto goal-6 corre verso di esso con una guida sola (fuori dal driver di reparto e dalla separazione, timbro `_t1894.fr` sul fotogramma), senza mai passare il penultimo avversario né il pallone, quindi in gioco quando parte la consegna. Lontano dalla porta la seconda consegna è un filtrante: la corsa può durare fino a 2,6 s (a ~7 u/s), non solo il volo del pallone. Esiti invariati.

**Misura.** Distanza dalla porta della conclusione: gi28 8,6 u (incornata vicina, era tiro da 29,2) · gi29 19,5 u (era 29,7). Col rosso 29,2 / 29,7.

**Guardiano.** `npm run area-1894` (verde + rosso `__CPM_NO_G1894`). Verdi: gate 14/14 (00001505), consegna-1892, tiro-compagno-1888, ricevente-1284, compagno-1807. Avvisato prima il thread della camera degli highlights.

## Giro 2138 · PO-2365 — nel contropiede i compagni corrono avanti

**Difetto (misurato).** Esito riuscito, 5 s, posizioni logiche dei 22 per fotogramma (misura-1887 + registratore). Scene misurate: gi22 k0 «Sprint e tiro», gi22 k1, gi47 k0, gi125 k0, gi125 k1 «Avanza col pallone di corsa» e gi29 k0 «Lancia il contropiede».
- I compagni avanzavano in media da 0,5 a 6,7 u, e in gi125 k1 5 su 9 restavano fermi.
- Davanti all'eroe c'erano 1-2 compagni.
- In gi22 k0 la punta tornava indietro di 13 u.

Le cause sono due.
1. Nell'esito i bersagli di reparto leggono il pallone logico della scena (`P.ballX`), che resta fermo al punto di partenza mentre l'azione corre avanti. In più il possesso vale «pallone oltre metà campo», quindi gi29 (che parte a 42) risultava una squadra in difesa.
2. `mapCineActors` sceglieva come compagno del copione che serve l'eroe da dietro (MATE1 a sx-8) il compagno più vicino all'eroe, cioè la punta, che doveva tornare indietro.

**Correzione (src/12).** Vale nell'esito di un'azione d'attacco con intento progression o through, pallone logico sotto x 70 e niente piazzati. Il riferimento diventa il fronte vero: l'eroe, oppure il pallone se non è in volo, con tetto a 84.
- Le punte attaccano su tre corsie (26/50/74; quella dell'eroe resta a lui) fino al penultimo avversario, e chi è già avanti e in gioco aspetta.
- Gli esterni salgono larghi, il mediano accompagna dalla parte libera e la difesa sale in linea, larga.
- Chi finisce a meno di 8 u da eroe o ricevente si sposta di lato.
- Anche il ricevente nominato (`_r99`) attacca la corsia.
- In `mapCineActors` il compagno del copione che parte dietro l'eroe è il più vicino al suo punto.

**Misura (verde → rosso).**

| Scena | Avanzata media | Compagni davanti all'eroe |
|---|---|---|
| 22:0 | 22 u (rosso 0,1) | 3 |
| 47:0 | 20,7 u (rosso 7,4) | 5 |
| 125:1 | 16,6 u (rosso 7) | 2 |
| 29:0 | 16,1 u (rosso 3,8) | 5 |

In nessuna scena qualcuno torna indietro. La distanza minima fra compagni a fine esito sale da 1,7-6,2 m a 5-13 m, tranne gi125 k0: 3,3 m fra ricevente e punta all'arrivo del lancio.

**Guardiano.** `npm run contropiede-2138` (verde + rosso `__CPM_NO_G2138`).

**Rimane.** Gli avversari restano ammassati attorno al pallone e non rincorrono verso la propria porta (fatto nel giro 2139).

## Giro 2139 · PO-2366 — nel contropiede gli avversari rientrano

**Difetto (misurato).** Stessa sonda e stesse quattro scene del giro 2138. Gli avversari di movimento si spostavano verso la loro porta di 1,1-2,8 u in media mentre l'eroe ne correva 25. Solo 2-4 su 10 rientravano di oltre 3 u, e in gi125 k1, a fine esito, nessuno stava fra l'eroe e la porta. Restavano coppie di avversari a 2-2,5 m.

**Correzione (src/12, dentro il blocco del 2138).** Chi non è il primo pressatore né l'eletto alla contesa corre verso la sua porta restando fra pallone e porta (non torna mai verso il pallone):
- i difensori in linea 6-9 u davanti al fronte, su quattro corsie strette verso il centro;
- i centrocampisti all'altezza del fronte su tre corsie;
- gli attaccanti che rincorrono fino a 12 u dietro.

In più, due passate allontanano a 5 m chi è troppo vicino. Gli esiti non cambiano: si muove solo chi non recita la scena.

**Misura.**

| Scena | Verso la loro porta (verde) | Rientrati (verde) | Verso la loro porta (rosso) | Rientrati (rosso) |
|---|---|---|---|---|
| 22:0 | 8,6 u | 10/10 | 1,1 u | 3/10 |
| 47:0 | 11,3 u | 9/10 | 1,6 u | 2/10 |
| 125:1 | 7,4 u | 7/10 | 2,3 u | 4/10 |
| 29:0 | 13,6 u | 9/10 | 1,9 u | 4/10 |

Fra l'eroe e la porta, a fine esito, restano 5-10 avversari. Distanza minima fra avversari a fine esito: 6,2-7,2 m in 47:0 e 29:0, 2,9 m e 1,7 m in 22:0 e 125:1 (coppie con chi recita: pressatore e difensore del copione).

**Guardiano.** `npm run rientro-2139` (verde + rosso `__CPM_NO_G2139`; `__CPM_NO_G2138` spegne anche questo).

## Giro 2140 / PO-2367 — nell'assist di testa il pallone non si ferma davanti al portiere

Segnalato dal thread della camera (gi108, gi126, assist di testa riuscito). Misurato con misura-1887 (esito riuscito, 9 s): l'eroe serve di
testa il compagno, che serve il terzo uomo (consegna cross_goal). Il pallone avanzava con un avvicinamento esponenziale, poi restava quasi
fermo per 43-44 fotogrammi aspettando l'uomo, e scendeva fino a -0,57 sotto il prato. Cause: l'uomo partiva con la velocita' della corsa di
prima (giro 1894) puntata all'indietro, col bersaglio commesso ancora sul punto vecchio (correva 2 s nel verso sbagliato), e la corsa 1894
continuava a guidarlo insieme a quella del giro 1892.
Ora (src/12, rosso `__CPM_NO_G2140`): partita la seconda consegna l'uomo ha una sola guida, parte verso il punto d'incontro (bersaglio
commesso sul punto, componente all'indietro della velocita' tolta), il pallone avanza col suo avanzamento verso il punto (passo massimo per
fotogramma) e negli ultimi 5 u va all'uomo; la parabola segue lo stesso avanzamento e non scende sotto 0,22. Esiti invariati (gol in tutte
e due le scene).
Guardiano `npm run consegna-2140`: fermata piu' lunga 0 e 4 fotogrammi (rosso 43 e 44), quota minima 0,22 (rosso -0,57).
Verdi: consegna-1892, area-1894, tiro-compagno-1888, testa-fronte-1890 (verde e rosso), gate.

## Giro 2141 / PO-2368 — il compagno che sbaglia la conclusione non resta impalato

Guardate 14 azioni in 5 partite vere (film-1700, politica «assist», notte, semi 220-224). Il difetto piu' visibile sui compagni: dopo un tiro
parato (seme 223 highlight 2 «Filtrante») o fuori (seme 221 highlight 1 «Uno-due») il compagno restava fermo nella posa di riposo per 2-3 s
mentre il pallone rotolava via. Ora (src/12, rosso `__CPM_NO_G2141`) sull'occasione sprecata, 0,3 s dopo la fine del suo gesto di
conclusione, il compagno fa il disappunto (mani alla testa), lo stesso gesto dell'eroe (_gDisapp, scelto anche per i compagni in
_scegliGesto23). Esiti invariati.
Guardiano `npm run compagno-sbaglia-2141`: disappunto in 9 fotogrammi su 65 e 9 su 41 (rosso 0 e 0). Verdi doppio-calcio-1885, frozen-mate, gate.
Visti, non toccati: nell'«Uno-due» deciso dal motore il compagno tira invece di restituire (e' l'esito del motore); il difensore resta
accucciato in guardia 2 s dopo il tiro; il portiere non si muove sul tiro fuori.

## Giro 2142 / PO-2369 — «Spazza via il pericolo» è una spazzata, e solo dove c'è un pericolo

Mandato del coordinatore (24/12 22:41): sistemare «Spazza via il pericolo» riuscito (seme 227, highlight 3), con l'eroe che calcia davvero e il pallone che si allontana dalla porta; controllare gli altri interventi riusciti dell'eroe che parlano di rinvio; esiti invariati.

- **Misurato** (film-1700, seme 227 notte, politica «first», h3 «Chiusura immediata» riuscita): il titolo è l'ultima voce di `HL_OVERLAY_POOLS.tackle` (src/05), scelta dal seme. Il pallone stava a **84 su 100**, sulla trequarti avversaria: non era davanti alla nostra porta. L'eroe teneva palla (conduzione del giro 1494/1498) e l'avversario gli tornava addosso.
- **Altri interventi che parlano di rinvio:** nessuno. Nelle etichette delle azioni e negli altri titoli d'esito le parole spazza/rinvio/allontana non compaiono (solo righe di cronaca BG_MATCH, non toccate).
- **Correzione 1 (src/15):** con il pallone oltre la metà campo il titolo prende un'altra voce dello stesso gruppo (seme invariato). L'esito non cambia.
- **Correzione 2 (src/12, blocco `_post31`):** se il titolo parla di spazzata (vicino alla nostra porta) l'eroe vincitore si ferma sul pallone, monta il calcio (`_g2142` nella scelta dei gesti dell'eroe) e il pallone parte al contatto (fase della clip ≥ 0,45, letta dal mixer). Vola 24 u in avanti e 9 verso la fascia, con un campanile di 6,5, poi rimbalza e rotola per 3 u. L'eroe accompagna di un passo e si ferma, senza inseguire il pallone. Il 3D ora riceve il titolo (`hlOvl`).
- **Guardiano** `npm run spazza-2142`:
  - A, banco gi138:1 e gi31:0 riusciti col titolo forzato `__CPM_OVL2142`. Verde: pallone via di 25,5 u, eroe 1,4 u, partenza alla fase 0,58. Rosso: 0 u, nessun calcio.
  - B, partita vera seme 227 h3. Verde: titolo «Spazza via» in 0 fotogrammi su 19. Rosso: 9 su 19.
  - Il rosso è `__CPM_NO_G2142`.
- **Controlli:**
  - Gate verde, 00001505.
  - `recupero-1494` verde, sia col verde che col rosso.
  - `conduzione-1498` verde, sia col verde che col rosso.
- **Visto e non fatto:** il calcio parte circa 1 s dopo la presa, perché prima si chiude il gesto «allungo» della chiusura; a schermo l'eroe controlla e poi spazza. La camera finale (thread regia) resta sull'eroe e non segue il pallone.

## Giro 2143 / PO-2370 — Il difensore che mura il tiro del compagno è davanti a lui quando calcia

Terza passata sulle partite intere (mandato del coordinatore 24/12 21:42): ho guardato cinque partite con la sonda film-1700, semi 228-232, politica «assist», notte, tre highlight per partita.

- **Visto:** due volte, seme 230 h2 e seme 231 h2 «Uno-due con HOWARD» con il tiro del compagno murato. Mentre il compagno controllava nessuno gli stava davanti. Al calcio il difensore del muro (giro 726: il più vicino, quasi sempre alle spalle) entrava in scivolata da fuori quadro, 4-9 u di lato o da dietro, quando il pallone era già partito.
- **Correzione (src/12, prima del blocco `_post31`):** con un esito «occasione» e il tiro del compagno deciso murato (`hlMate298==="blocked"`), dal passaggio dell'eroe fino al tiro il difensore di movimento più vicino al punto di chiusura (2,2 u davanti al ricevente, verso il centro della porta, 0,5 u dal suo lato) ci va col canale `_carry526`. Al tiro è già lì, e il muro del giro 726 sceglie lui, a un passo. Esito invariato. Il rosso è `__CPM_NO_G2143`, che viene spento anche da `__CPM_NO_G726` e `__CPM_NO_ASSIST298`.
- **Guardiano** `npm run muro-compagno-2143`: misura, nel fotogramma del calcio, la distanza del difensore più vicino dal punto davanti al tiratore.
  - Verde: 0,39 e 1,48 u (soglia 2).
  - Rosso: 8,71 e 5,62 u.
- **Controlli:** gate verde (00001505); verdi anche tiri-726 (murato mostrato come deciso) e muro-735.
- **Visto e non mio:**
  - Il portiere resta a terra con il pallone libero a 2 u (seme 228 h3): thread parate.
  - I tiri dell'eroe murati e parati (semi 229-230): thread tiri.
  - La camera resta 3 s sul portiere dopo la parata (seme 231 h1): thread regia.

## Giro 2144 / PO-2371 — chi aspetta il cross basso non scappa dal pallone

- **Visto** (segnalato dal thread fluidità): partita vera, seme 6, scena 1 «Cross a rientrare». Il pallone arriva sul piede del compagno a 0,8 u e continua a venirgli incontro; il suo punto (1,6 u dietro il pallone, ramo `else` del ricevente del cross in src/12) gli finisce alle spalle e lui scivolava all'indietro di 0,6-0,7 u in 4 fotogrammi (4,5 u/s, con la clip di corsa in avanti), poi il calcio lo inchiodava in un fotogramma.
- **Correzione:** col pallone entro 2,4 u il ricevente non arretra (x tenuta), calcia dove sta. Esito invariato. Rosso `__CPM_NO_G2144`.
- **Guardiano:** `npm run cross-basso-2144` (testimone `__CPM_G2144`): verde arretramento 0 u su 5 fotogrammi, rosso 0,71 u.
- **Controlli:** gate verde (00001505); fasce-364 rosso una volta su un cross diverso a ogni corsa anche col 2144 spento (instabile), verde rifatto.

## Giro 2145 / PO-2372 — sul contrasto perso il portatore corre col pallone

- **Visto** (test critico 7.999.700): partite vere, seme 4 h1 «MITCHELL ti punta a centrocampo: fermalo!» e seme 1 h2 «LANE esce palla al piede». Sul contrasto perso il pallone d'esito partiva da solo, 4-5 u oltre l'eroe in 0,4 s, col portatore piantato dietro che partiva da fermo (1,4 u nello stesso tempo).
- **Correzione** (src/12): (1) mentre l'esito aspetta il contatto il portatore va incontro all'eroe col pallone al piede, fino a 1,8 u da lui; (2) durante l'arco del contrasto perso il vincitore (il portatore) corre 0,7 u dietro il pallone lungo il verso del tocco, con un passo in più di al più 11 u/s di scena sopra la sua corsa (`_tw2145`, dopo il canale `_carry526`). Esito invariato. Rosso `__CPM_NO_G2145`.
- **Guardiano:** `npm run portatore-2145` (seme 4 h1): distanza massima pallone-portatore in corsa verde 1,89 u, rosso 4,37 u.
- **duello-perso-1593:** col 2145 anche il rosso del 1593 prende il pallone (fermo 0,15 s, non separava piu'); il suo rosso ora spegne anche `__CPM_NO_G2145` (vincitore fermo 2,8 s che non prende mai il pallone: il difetto al massimo).
- **Controlli:** gate verde (00001505), perde-palla-1594, duello-perso-1593, allungo-605 verdi.

## Giro 2146 · PO-2373 — Sul duello perso in attacco il difensore scivola solo se il testo lo dice

**Difetto (test critico 25/12, partite vere su 7.999.700):** quattro duelli persi su quattro col difensore in scivolata e poi disteso,
anche con «La finta non inganna il difensore: legge il cambio di passo e ti porta via il pallone» o «entra pulito… niente fallo».

**Causa misurata:** nel ramo del dribbling perso (src/12, `fireConclusion`) e nella corsa a chiudere del giro 665 il difensore riceveva
sempre `_mateFx` «tackle» (clip slide-tackle); finita quella, `opp_tackle` rimontava da solo la scivolata di ripiego.

**Correzione:** `_gestoPersa2146` sceglie il contrasto in piedi (`contrasto582`) se la frase d'esito non nomina scivolata/tackle/falciata;
il difensore porta `_g2146` e la scivolata di ripiego di `opp_tackle` non riparte per lui. Rosso `__CPM_NO_G2146`; `__CPM_TX2146`
forza la frase sul banco.

**Misure:** banco gi30 k0 fail: verde contrasto582 una volta sola (prima: slide-tackle); con la frase «entra in scivolata» slide-tackle;
rosso slide-tackle. Partita vera seme 5 scena 1 (la frase del test critico): nessun difensore a terra. chiusura-665 verde 5/5 (il suo braccio
rosso non separa gia' sul commit 9a2b6a25, prima di 2145/2146: duello 2,51 u). Gate PASS 00001505.

**Guardiano:** `npm run duello-piedi-2146` (tre bracci: verde · testo · rosso).

## Giro 2147 · PO-2374 — Nel duello perso dall'eroe il difensore interviene una volta, al contatto, e in piedi

**Difetto (rifilmato sulla 7.999.702/703, seme 5 scena 1, seme 6 scena 3, seme 3 scena 4):** il difensore entra ancora in scivolata.

**Causa misurata:** il motore della partita consegna l'evento `contrasto` (modo «scivolata» se il difensore e' nella sua trequarti) gia'
in `hl_choose`, e `BRAIN_GESTI` montava mx-soccer-tackle 1,2 s prima del contatto; poi il canale della scena (giro 2146) suonava un
secondo intervento. Registro `__CPM_SCENA23`: montati `tackle` (hl_choose) poi `contrasto` (hl_result) sullo stesso corpo.

**Correzione (src/12):** `_salta2147` — l'evento di scena con l'eroe come vittima (`su.eroe`) negli `hl_*` non monta gesti dal motore: lo
suona solo il canale della scena, al contatto, con la regola della frase. `_modo23` segue la frase; la scivolata di ripiego di
`opp_tackle` non riparte per il difensore del 2146 neppure col modo «piedi». Rosso `__CPM_NO_G2147`.

**Misure:** seme 5 scena 1: verde contrasto582 una volta; rosso mx-soccer-tackle poi contrasto582. Seme 3 scena 4: un solo contrasto582.
duello-piedi-2146 verde. Gate PASS 00001505.

**Guardiano:** `npm run duello-motore-2147` (partita vera, verde + rosso).

## Giro 2318 · PO-2545 — Sul tiro che passa oltre il difensore non si butta in scivolata nel vuoto

**Difetto (test critico, «capriola dopo il muro», seme 1 scena 1):** il difensore cade all'indietro a gambe alte. Sul mio ramo la scena e'
un gol: non c'e' muro, la scivolata parte col pallone gia' in rete.

**Causa misurata:** la reazione di reparto 7.519 (`_dif343` «519», src/12) al contatto del tiro monta `tackle` sul difensore entro 9 u
anche quando nessuno devia (giro 628: `_arma628` null). Clip mx-soccer-tackle / -2, fotogrammi 162-189, dopo l'ingresso in rete.

**Correzione:** senza deviazione il gesto e' `contrasto` (contrasto582 in piedi, la gamba allungata); con la deviazione resta la scivolata.
Rosso `__CPM_NO_G2318`.

**Misure:** seme 1 scena 1: verde contrasto582, rosso mx-soccer-tackle-2. squad-react e difesa-343 verdi. Gate PASS 00001505.

**Guardiano:** `npm run tiro-passato-2318` (partita vera, verde + rosso).

## Giro 2319 · PO-2546 — I gesti d'azione del motore non partono prima della scena

**Difetto (seme 5 scena 2 «Uno-due con Russell», visto cercando il «murato» segnalato):** al fotogramma 78, in `hl_choose`, il compagno
calciava e il difensore scivolava col pallone a 15 u; poi la scena li rigiocava al loro momento (ricezione 156, calcio 165, muro 174).

**Causa misurata:** P1-b (7.999.142) monta negli `hl_*` i gesti degli eventi di scena del motore; il motore li consegna gia' nelle fasi
di lettura, prima della scelta. Come il portiere del giro 525, nelle fasi di lettura i gesti d'AZIONE (tiro, passaggio, cross, contrasto,
murato, intercetto, recupero, spazzata, ricezione, controllo) dei corpi non eroe non si montano dal motore; restano quelli d'attesa.
Rosso `__CPM_NO_G2319`.

**Misure:** verde nessun gesto d'azione nei primi 18 fotogrammi di hl_result (poi receive, kick, slide-tackle); rosso kick e slide-tackle
dal fotogramma 81. gesti-scena-p1b verde 10/12 (0,83), rosso 0,58. Gate PASS 00001505.

**Guardiano:** `npm run anticipo-2319` (partita vera, verde + rosso).

**Russell murato, il resto della segnalazione:** sul ramo il tiro si vede e la camera resta su Russell fino al riquadro; sulla 7.999.704
seme 5 scena 2 e' un'altra azione: non riprodotto, chiesti seme e scena nuovi.

## Giro 2320 / PO-2547 — il compagno arriva sul passaggio col pallone, non prima

**Sintomo** (partita vera, seme 88, nome 88, scena 3): l'eroe serve il compagno con un passaggio a scavalcare (volo ~1,9 s). Il compagno
arrivava sul suo punto, a 1,7 u dal portiere, col pallone ancora a 9 u, e restava fermo in attesa (0,7-0,8 s col pallone in volo).

**Causa**: il driver del ricevente (src/12, `_runToX/_runToZ` dopo il passaggio riuscito) lo portava al punto a piena corsa, senza
guardare quanto volo restava.

**Correzione**: il bersaglio di guida sta a v·0,6 s lungo la strada, con v = strada / tempo di volo che resta (`(1-u)·ballArcDur`). Il
compagno corre per tutto il volo e arriva col pallone. Rosso `__CPM_NO_G2320`, testimone `__CPM_G2320`.

**Misura**: la striscia più lunga da fermo col pallone a più di 1 u, dal primo fotogramma dell'esito alla ricezione: verde 0 s, rosso
0,69-0,79 s. Guardiano `npm run arriva-col-pallone-2320` (verde ≤ 0,3 s, rosso ≥ 0,6 s). Verdi area-1894, stop-1891, finalizzatore-415.
Il braccio rosso di finalizzatore-415 non separa (7/12 senza questa modifica, 6/12 con): è un difetto del guardiano, già presente prima.

## Giro 2321 / PO-2548 — un gesto per ogni intervento difensivo dell'eroe

**Sintomo** (collaudo 7.999.706, 5 partite vere, corpi accesi): «Contrasto pulito senza fallo», «Chiusura immediata», «Anticipo» e il
duello perso mostravano tutti lo stesso affondo, col busto a 20-30 cm da terra (5 contrasti su 5, foto 21 del rapporto di collaudo).

**Causa misurata**: le quattro scelte della scena difensiva costruita dal motore (P6_DIFESA in src/04: chiusura, contrasto, anticipo,
raddoppio) stanno tutte nella famiglia «lunge», che monta allungo582 (gamba d'appoggio piegata fino in fondo, calf_l −112°). Visto in
partita vera con un testimone del gesto montato: semi 1/2 e 5/2 «Contrasto pulito», 2/2, 3/1 e 4/1 «Chiusura immediata», tutti allungo582.
Peggiorato rispetto alla 703 perché dalla 704 la scena difensiva del motore compare più spesso. È un'ipotesi, non verificata a fondo:
nelle chiavi di allungo582 e nelle smussature non è cambiato niente.

**Correzione** (src/12, `_scegliGesto23` + `_difesa582`): a intervento RIUSCITO dell'eroe, contrasto → contrasto582 in piedi; chiusura e
raddoppio → chiusura582 (nuovo, di traverso sulla linea, gamba aperta di lato, busto alto); anticipo → anticipo582 (nuovo, passo lungo in
piedi davanti all'avversario). A intervento FALLITO resta l'allungo (si allunga e non ci arriva). La scivolata resta solo dove la scelta la
dice. I tre gesti in piedi passano dall'attesa del giro 605, quindi il piede arriva sul pallone (0,17-0,30 u). Rosso `__CPM_NO_G2321`,
testimone `__CPM_G2321`.

**Misura**: guardiano `npm run gesti-difesa-2321`. Verde: seme 1/2 contrasto582, seme 2/2 chiusura582. Rosso: allungo582 in tutte e due.
contrasto-1690 verde. allungo-605 rosso sul «pallone basso» di gi31 e gi54 falliti: è già così sulla 706 senza questa modifica (13/15).

## Giro 2322 / PO-2549 — dopo il dribbling perso l'eroe si gira e rincorre

**Sintomo** (collaudo 7.999.706, partita vera seme 5 scena 1 «Finta e cambio di passo» fallita): finita la finta l'eroe restava fermo 2,4 s
(disappunto, poi fiato con le mani sui fianchi) mentre Okoro gli portava via il pallone: distanza da 2,6 a 13,3 u.

**Causa**: l'inseguimento del battuto (giro 1495) vale solo negli highlight difensivi (`_hold31`). Sul dribbling d'attacco fallito la guida
dell'eroe lo teneva sul punto, e il disappunto e il fiato sono pose da fermo.

**Correzione** (src/12, guida dell'eroe): su un dribbling fallito, quando un loro ha il pallone (entro 2,5 u) e l'eroe ha finito il gesto,
l'eroe punta 2,2 u dietro il portatore, al più 9 u dal punto in cui si è fermato. Mentre insegue non monta né il disappunto né il fiato.
Rosso `__CPM_NO_G2322`, testimone `__CPM_G2322`.

**Misura**: guardiano `npm run insegue-2322`. Verde: strada 9,96 u nella seconda metà dell'esito, pallone a 4,1 u alla fine. Rosso: 0 u e
14,4 u. fiato-2121 verde, braccio verde di disappunto-1590 verde.

## Giro 2428 / PO-2655 — dopo la conclusione i vicini seguono il pallone

Mandato del 25/12 (realismo e fluidita' dei movimenti, corpi senza palla nel quadro). Censimento su 8 scene di partite vere (film-1700):
nell'esito, seme 4 scena 3 (punizione parata) aveva 15-21 corpi su 22 immobili per tutto l'esito, seme 3 scena 3 (palo) 7-17, le altre
1-2 corpi fermi per 1-4 s. Causa misurata: i bersagli di reparto (`_tg`, src/12) leggono il pallone LOGICO (`P.ballX`, fisso per la
scena), non quello disegnato; col pallone parato o respinto altrove il reparto resta dove la scena lo aveva messo.

Correzione (src/12, blocco 2428 prima del ciclo dei giocatori, ramo generico di `animOne`): nell'esito, a volo finito, se il pallone
disegnato sta a oltre 6 u dal logico, chi e' entro 18 u ha un compito. Dei due piu' vicini per squadra chi attacca va sul pallone (fermo
a 2,4 u, 5 se e' nell'area del portiere) o si offre di lato a 6 u; chi difende si mette fra pallone e porta (1,8 e 5 u). Gli altri
accorciano (attacco) o rientrano verso la loro porta (difesa) di un terzo, max 4 u, col piccolo giro d'attesa del 334. Rampa 0,6 s, spento
col pallone in rete. Chi ha un canale suo (ricevente, raccoglitore, portatore, reazione 252, portieri, barriera ferma fuori dai 18 u) non
cambia. Testimone `__CPM_G2428`, rosso `__CPM_NO_G2428`.

Guardiano `npm run vicini-seguono-2428`: quota mediana dei corpi di movimento entro 14 u dal pallone fermi e senza gesto, per fotogramma
d'esito. Verde 0,17 (seme 4) e 0,13 (seme 3), soglia 0,33; rosso 0,56 e 0,67, soglia 0,45. Gate PASS 00001505; contropiede-2138 e
rientro-2139 verdi (verde e rosso).

## Giro 2429 / PO-2656 — il muro non fa la capriola

Visto in partita vera (film-1700, seme 1 scena 1, `__CPM_FORCE_KIND=blocked`): il difensore che mura il tiro (canale del muro 241, `_src598`
«muro») suonava `mx-soccer-tackle`, che dopo la scivolata cade all'indietro con una gamba e un braccio al cielo e, con la traslazione tolta
dal giro 1996, lo fa sul posto: una capriola. Poi restava disteso sulla schiena.

Correzione (src/12, `_scegliGesto23`): sul muro di questa scena si pesca solo `mx-soccer-tackle-2`, la scivolata che finisce di fianco a
terra; poi si rialza. Palla persa, fallo e cronaca non cambiano. Testimone `__CPM_G2429`, rosso `__CPM_NO_G2429`.

Guardiano `npm run muro-capriola-2429`: verde mx-soccer-tackle-2 e mai mx-soccer-tackle; rosso torna mx-soccer-tackle. Gate PASS 00001505,
muro-1596 e scivolata-1996 verdi.

## Giro 2430 / PO-2657 — l'intercetto parte al passaggio, non all'armo

Uno-due intercettato al banco (misura-1887, esito fallito): gi27 «Triangolazione perfetta» azione 1 «Dai e vai» e gi121 «Triangolo veloce»
azione 1 «Dai e vai subito». Il difensore dell'intercetto (canale opp_tackle, src/12) scivolava nel fotogramma in cui l'arco si arma, a 8-11 u
dal pallone ancora fermo ai piedi dell'eroe (~1,8 s prima del passaggio), e restava a terra ad aspettarlo. Ora la scivolata va nella coda
del giro 343 (`_dif343`) e parte al contatto; il volo era gia' dosato perche' lui ci arrivi (7.999.10). Il «murato» addosso al passatore
resta all'armo. Rosso `__CPM_NO_G2430`.

Guardiano `npm run intercetto-2430`: anticipo della scivolata sul pallone verde 2 campioni su entrambe, rosso 21. Gate PASS 00001505,
intercetto-credibile verde (mediana 6,7 m/s, 3% sopra 10). filtrante-intercetto rosso anche sulla base senza la correzione (pallone che
arretra 7,4 u), il braccio rosso di intercetto-credibile e' cieco (0 intercetti misurati): difetti dei guardiani, non di questo giro.

## Giro 2431 / PO-2658 — l'allungo non si siede

Collaudo 7.999.709 (partita vera seme 32, highlight 1, «Contrasto pulito senza fallo» perso): l'eroe suonava allungo582, che il giro 2321
lascia all'intervento fallito, con la gamba d'appoggio piegata a 106-112 gradi e il busto proteso di 68: seduto sul tallone. Ora le due
chiavi distese di allungo582 (src/12, `_alza2431` dopo `_ritocca1696`) tengono l'appoggio a 76-80 gradi e il busto a ~45, coi due piedi
alla stessa quota perche' `_terra582` non lasci un piede per aria. Vale per ogni allungo582 (eroe e compagni). Rosso `__CPM_NO_G2431`.

Guardiano `npm run allungo-2431`: bacino del corpo disegnato sopra la radice, punto piu' basso in allungo582 su quota in piedi. Verde 0,76
(0,748 su 0,983), rosso 0,57 (0,558).
difesa-582: soglie dell'allungo riscritte sul gesto nuovo (bacino giu' fra 15 e 32 cm, misurato 23,6/27,2), verde; allungo-629 e gesti-difesa-2321 verdi. Gate PASS 00001505.

## Passetti laterali dopo un duello perso (punto 3 del mandato): non riprodotti

Partite vere seme 5 h1 (duello perso, OKORO salta l'eroe) e seme 6 h3, corpi accesi, ogni 2 fotogrammi: gli spostamenti di lato dei corpi
senza palla sono il 5-7% dei passi, a ~1 u/s (marcatura). Nel seme 6 la corsa laterale sta tutta nella barriera della punizione (thread
dei piazzati). Dopo il giro 2428 nessuna correzione da fare qui.

## Giro 2432 / PO-2659 — ogni compito ha il suo gesto

Dopo il 2428 i vicini del pallone vanno al loro posto nell'esito, tutti con la stessa corsa: nessun gesto. Ora (src/12, accanto al blocco
2428, canale per corpo `sr.current._g2432` letto per ultimo nella scelta delle clip) una volta per scena chi si offre di lato chiama palla
(chiamata582, 1,4 s, a 4-8 u dal pallone) e chi chiude fa il pressing (pressing582, max 1,2 s, mentre arriva da 2,2-8 u). Visto in foto
(seme 4 h3: il compagno al limite alza il braccio, il difensore chiude curvo verso il pallone). Rosso `__CPM_NO_G2432`.

Guardiano `npm run compiti-2432` (semi 4/3 e 3/3): verde chiamata 21/15 e pressing 16/13 fotogrammi; rosso chiamata 0/0 (il pressing resta
8 fotogrammi nel seme 3 da un altro canale, per questo il rosso giudica la chiamata).
Gate PASS 00001505, vicini-seguono-2428 verde e rosso.

## Giro 2529 / PO-2756 — due controlli riparati

- `filtrante-intercetto` era rosso anche sulla base senza il giro 2430: l'«arretramento» di 7,4-7,6 u e' la conduzione del raccoglitore
  del giro 1263 (voluta), come lo era la ripartenza del 7.999.92. Spegnendola in entrambi i bracci (`__CPM_NO_G1263`): verde 0-0,7 u,
  rosso 2,1 u col taglio al 25% della linea.
- Il braccio rosso di `intercetto-credibile` era cieco per colpa del mio giro 2430: il testimone leggeva `oppMesh._slideToX` all'armo
  dell'arco, che ora e' in coda fino al contatto. Il bersaglio in coda resta in `sr.current._w2430` e il testimone lo legge da li'.
  Rosso: 30 intercetti misurati, mediana 11,7 m/s, 63% sopra 10 (rosso come atteso).
Gate PASS 00001505, intercetto-credibile verde (mediana 6,5 m/s).

## Giro 2530 / PO-2757 — anche l'anticipo non e' un affondo

Collaudo 7.999.711 (seme 31 highlight 2, «Anticipa sul primo controllo» riuscito, foto 37): anticipo582 (giro 2321) apriva una spaccata
di ~1,3 gambe con la gamba dietro piegata e la coscia tirata indietro, bacino a 0,80 della quota in piedi. Ora (src/12, `_alza2530` dopo
`_alza2431`) e' un passo di ~1,0 gambe coi piedi alla stessa quota e il busto meno proteso: visto in foto, il passo deciso davanti
all'avversario. Rosso `__CPM_NO_G2530`. Guardiano `npm run anticipo-2530` (stesso strumento di allungo-2431): verde 0,95, rosso 0,80.
Gate PASS 00001505, difesa-582 e gesti-difesa-2321 verdi.

## Giro 2531 / PO-2758 — l'allungo sta più dritto

Collaudo 712: sul contrasto perso (seme 32, highlight 1), visto da dietro, l'eroe restava rannicchiato anche dopo la 2431.
Nuove chiavi dell'allungo (in `_alza2431`, src/12; ramo vecchio col rosso `__CPM_NO_G2531`): bacino più alto, busto -8/-12/-6,
appoggio 28/-64 e 26/-60, gamba che si allunga 42/-6 e 40/-6 (il piede deve ancora arrivare lontano: la prima stesura più corta
faceva rosso `allungo-629`, piede fuori 0,48-0,53 u contro 0,55).
Misure: bacino in allungo 0,83 della quota in piedi (solo 2431: 0,76; rosso: 0,57) · allungo-629 verde 5/5 (piede fuori 0,56-0,68 u,
pallone mai toccato) · difesa-582 verde con soglie riscritte (avanti >= 40, bacino giù 8-32, busto >= 2) · gesti-difesa-2321 verde ·
gate PASS 00001505. Guardiano `allungo-2431` con soglia verde alzata a 0,80.

## Giro 2532 / PO-2759 — il filtrante va al compagno nominato

Segnalato dal thread degli highlights su 7.999.713: «Filtrante per SPENCER» ma riceve e tira OLIVARES (seme 157 h2), «Filtrante per
RUSSELL» ma riceve HOWARD (seme 154 h3). Misura col testimone B4 (`__CPM_B4REC`): il motore nomina il ricevente (9 e 6), il giro 99 lo
porta al suo punto davanti all'eroe (x 37,8 col 157), poi `mapCineActors` lo prende come attore del copione del build-up (il più vicino
all'eroe) e gli fa fare una corsa di sostegno dietro: al passaggio sta a x 26,9 con l'eroe a 32,8, il ramo del passaggio lo scarta
(dietro la palla) e serve un altro. Correzione (src/12, `mapCineActors`): il ricevente nominato resta fuori dal copione e tiene il suo
punto. Rosso `__CPM_NO_G2532`. Guardiano `ricevente-2532` (due partite vere): verde usato 1, scartato 0, al lancio 9 (motore 9) e 6
(motore 6); rosso al lancio 8 e 7.

## Giro 2533 / PO-2760 — dopo la finta l'eroe non torna indietro

Censimento a fotogrammi interi su semi nuovi (240-241, politiche assist e dribble), con conta automatica per corpo di giravolte, scatti
e corse di schiena (posizioni ogni 0,1 s di scena). Il difetto più visibile: seme 241 highlight 2 «Finta e cambio di passo» riuscita,
l'eroe a fine finta torna indietro di 2,1-2,4 u in un fotogramma. Trappola sul setter della x dell'eroe: lo scrive il blocco 7.999.92
(chi riparte col pallone dopo un esito chance), che prende il punto di partenza all'elezione; per 0,3 s il corpo lo muove ancora il suo
driver (24,2 → 26,7) e la prima scrittura lo riporta a 24,2. Ora, finché non scrive, il blocco segue corpo e pallone. Rosso
`__CPM_NO_G2533`. Guardiano `balzo-2533` (salti all'indietro 0,8-6 u in hl_result): verde 0 su 439 scritture, rosso 1 (26,67 → 24,22).
Visti e lasciati: lo stop secco di tutti all'apertura della scelta cade dentro lo stacco d'apertura (non si vede); l'avversario che
dopo un recupero passa a 5 u dalla camera (seme 55 h1) non dipende dal giro 2428 (stessa distanza col rosso).
Verifiche: gate PASS 00001505 · scatti-2212 verde · filtrante-intercetto rosso una volta (7,6 u) e verde rifatto (spegne il blocco 92: non
dipende da questo giro) · daievai-92 KO anche col rosso `__CPM_NO_G2533` (pallone fermo 528-761 ms su gi152/gi179, a caso fra le corse):
rosso già sulla base, non di questo giro.

## Giro 2698 / PO-2925 — sul calcio d'angolo l'eroe stacca di testa

Mandato del 25/12: calci d'angolo e mischie. Prima ho guardato 14 angoli forzati al banco (a favore, contro, corto, lungo, col gol e
senza) e i due angoli veri usciti in cinque partite (semi 300-304). Il difetto più visibile è nelle partite vere, seme 301 highlight 4,
«CALCIO D'ANGOLO: IL PALLONE SPIOVE IN AREA», scelta «Colpo di testa in corsa». Per l'eroe quella scelta è la variante header_diving,
il tuffo di testa: il pallone arriva alla quota del tuffo (1,31) e il pre-stacco solleva il corpo di 0,08. Ma il corpo CGTrader non ha
una clip di tuffo: colpisce in piedi con la clip 'header', e così il pallone gli passava sotto il mento (pallone 1,49, osso della testa
1,67). Ora, sull'angolo che nasce dal motore (`_ORIG26.at` 'corner'), il colpo di testa in corsa diventa uno stacco: il pallone arriva
alla quota del colpo di testa, il pre-stacco balistico porta la testa all'apice quando arriva il pallone e non vale più la regola del
tuffo (`_angolo2698` in src/11). Rosso `__CPM_NO_G2698`. Guardiano `testa-angolo-2698` (film-1700, seme 301 highlight 4): verde stacco
0,376 e pallone 0,15 sopra l'osso della testa (cioè sulla fronte), rosso stacco 0,079 e scarto -0,18. Controllato a mano anche il seme
303 highlight 6 (angolo di Thornton): stacco 0,37, pallone 1,92 sulla testa a 1,97.

## Giro 2699 / PO-2926 — la frase del gol nomina il colpo giusto

Negli angoli del catalogo chiusi di testa e in gol (gi76 «Colpo di testa sul primo palo»), visti con la costruzione vera accesa, la riga
dell'esito diceva «Destro perfetto — nessuna speranza!». È una delle otto frasi del gol (OUTCOME_TX.goal) e usciva per qualunque gol:
anche di testa, anche coi mancini. Ora, sul colpo di testa la frase diventa «Stacco perfetto», col piede sinistro «Sinistro perfetto».
Rosso `__CPM_NO_G2699`. Guardiano `testo-gol-2699` (banco gi76:2 e gi6:0 in gol, frase imposta con `__CPM_OUTTX_FORZA`): verde
«Stacco» su entrambe, rosso «Destro». misura-1887 ora legge i testimoni `CPM_LEGGI` anche sulle scene forzate (campo `v`).
Il caso del mancino non ha un guardiano: il salvataggio di prova è di un destro.
Verifiche: gate PASS 00001505.

## Giro 2700 / PO-2927 — l'angolo lo batte chi lo batte nel motore

«Chi colpisce davvero rispetto al nome scritto». Nella partita vera seme 301 highlight 4 il motore dichiara l'angolo con crossatore
SPENCER, ma nel 3D andava sulla bandierina e calciava il compagno più vicino al punto, THORNTON. Lo staging del battitore (src/15,
`_bi402`) non sapeva chi aveva crossato. Ora l'origine del motore lascia il nome in `cross2700Ref` (accanto a `_ORIG26`) e, sugli angoli,
va sul punto il compagno con quel cognome. Rosso `__CPM_NO_G2700`. Guardiano `battitore-2700` (testimone `__CPM_BATT2700`, armato da
`__CPM_BATT2700REC`): verde SPENCER che calcia, rosso THORNTON. `testa-angolo-2698` resta verde sulla stessa scena.
Visto e lasciato: il nome dell'assist sul gol dell'eroe lo decide il motore quando risolve la scena (giro 437). Non ho trovato in
questi semi un gol di testa da angolo con l'assist mostrato, quindi non l'ho toccato.
Verifiche: gate PASS 00001505 · testa-angolo-2698 verde.

## Giro 2701 / PO-2928: sulla palla che balla il portiere ci va sopra

**Difetto** (segnalato dal test sulla 7.999.721, foto 74). Scena gi50 «Triangolo e cross», esito riuscito «il compagno non riesce a concludere: palla che balla». Il pallone moriva a 2-3 u dal portiere e a un metro dal compagno che l'aveva mancato (22 Bailey). I due restavano fermi a guardarlo fino al finale sull'eroe. Il pallone lo veniva a prendere un difensore partito da 8 u.

**Causa.** Il raccoglitore del 7.618 esclude il portiere, e la raccolta del giro 1687/2660 (il portiere scatta, raccoglie il pallone a terra e lo porta al petto) valeva solo sul parato.

**Correzione** (src/12):
- La consegna mancata del cross (cross_goal con esito occasione, che diventa deflect) arma `_ch2701`.
- Il blocco 1687 la tratta come una respinta: il portiere raccoglie subito se il pallone è entro 2,3 u, altrimenti scatta (regola 2660) se è entro 6 u. Qui il motore ha già deciso che il compagno non segna, quindi l'attaccante più vicino non gli toglie il pallone.
- La chiusura della scena (cineBusy) e il finale dei cross sull'eroe (giro 1802) aspettano la presa, al massimo 1,2 s di raccolta, poi partono.

**Misura** (film-1700, seme 42, 384×758):
- Prima: portiere fermo (1,3 u di strada), pallone mai in mano.
- Dopo: 4,4 u di strada e pallone in mano al fotogramma 170. Il finale sull'eroe arriva dopo la presa, sempre a nero pieno.

**Guardiano:** `npm run palla-che-balla-2701`, rosso `__CPM_NO_G2701`.

**Verifiche:**
- cross-finale-1802 verde, con lo stacco di gi17 spostato da 148 a 197.
- Gate 14/14 PASS, fingerprint 00001505.

## Giro 2702 / PO-2929: nella mischia in area il pallone non resta davanti a chi l'ha mancato

**Difetto** (segnalato dal test sulla 7.999.721, foto 73). Scena gi14 «Cross basso teso», esito «mischia in area». Dopo il tocco mancato l'attaccante (16 Russell) restava accanto al pallone che rotolava piano finché non arrivava il difensore (30).

**Causa.** Il raccoglitore del 7.618 si arma solo 0,5 s dopo l'inizio del deflect, poi impiega altri 0,8 s ad arrivare.

**Correzione** (src/12): sulla consegna mancata del cross (`_ch2701`) il raccoglitore parte al tocco, dopo 0,08 s. Se poi il pallone lo prende il portiere (giro 2701), il raccoglitore viene spento come prima.

**Misura** (film-1700, seme 42, 384×758): fotogrammi col pallone libero entro 2,5 u da chi l'ha mancato.
- Prima: 15-18.
- Dopo: 1-4.

**Guardiano:** `npm run mischia-2702`, rosso `__CPM_NO_G2702`.

**Verifiche:**
- palla-che-balla-2701 e cross-finale-1802 verdi.
- pallone-libero-2660 esce «non giudicato» anche senza questa modifica (preesistente).
- Gate 14/14 PASS, fingerprint 00001505.
