# Giri 3927-3930 · PO-4154-4157 · la cura dei dettagli, primo gruppo di scene

Antonio, 30/12: «cura nei dettagli tutte tutte le scene!».

## Cosa vede il giocatore
- **Colloquio col mental coach** (3927): libreria, finestra sul giardino con le tende, poltrone imbottite, tappeto, lampada, caraffa e bicchieri, taccuino sulle ginocchia. Tre stanze diverse per i tre livelli (stanzino, studio, studio moderno).
- **Sala dei test** (3928, preparatore e nutrizionista): tappeto con pedane, tasti, cordino d'emergenza, borraccia e asciugamano; orologio, manifesti, elastici, manubri, kettlebell, condotta dell'aria, bilancia, laboratorio del terzo livello.
- **Riunione tecnica** (3929): doghe di legno o liste di luce, foto, casse, controsoffitto, veneziane, borracce e borsoni; in albergo stucchi, quadri, tende e lampadario.
- **Salotto dell'investimento** (3930): divano coi cuscini e il plaid, tavolino vissuto, tende, piante, libreria, lampade accese; tre case diverse.

## Le persone (seconda nota)
- Mental coach: dodici secondi che girano. Parla lui (mano sinistra, bocca) e l'eroe annuisce; risponde l'eroe e lui ascolta, poi scrive sul taccuino con la penna in mano.
- Salotto: l'eroe sta seduto sul divano, piegato verso il portatile. Se guadagna: due pugni stretti e due scosse, o un pugno tirato indietro, poi si rilassa. Se perde: mani alla testa, o la mano sul viso e poi scuote il capo.
- Riunione: sei posture diverse. Uno prende appunti, uno sta coi gomiti sulle ginocchia, due si girano e si dicono qualcosa, uno pensa col mento sul pugno, l'eroe si piega in avanti ogni tanto.
- `_pose3927` (pose di chi sta seduto: busto e mani, con `scrive` per la penna), `_miste3927` (pesi), `K3927` (le pose), `PUGNO3927` (dita chiuse): riusabili in ogni scena con `A.salva`. Le mani sono state guardate da vicino da piu' lati.

## Come e' fatto (src/16)
- `_dett3927` = arredi riusabili da ogni scena che ha la lista `F` (pezzi fusi in una maglia sola); una tela dipinta di 16 caselle (`_carta3927`) per quadri, poster, riviste, orologi; ombre a terra in una maglia; `luce` scrive la luce nei punti di muri, soffitto e pavimento.
- Nessuna luce vera in piu': la pelle delle persone non cambia, niente da ritarare. Le tute della riunione restano uguali per tutti.
- `colloquio3927`, `salaTest3928`, `salaRiunione3929`, `salotto3930`. Rosso unico `__CPM_NO_G3927` = le quattro scene di prima.

## Misure sul banco (bracci alternati V-R-R-V due volte, pagina nuova, velo alzato)
| scena | prima | dopo | chiamate | triangoli |
|---|---|---|---|---|
| colloquio 2 | 6,8 s | 6,8 s | 29 -> 31 | 34k -> 61k |
| sala dei test 1 | 7,9 s | 8,8 s | 34 -> 40 | 31k -> 46k |
| salotto 2 | 5,5 s | 5,3 s | 20 -> 23 | 18k -> 35k |

Riunione: 96 -> 99 chiamate, 168k -> 184k triangoli. Fotogrammi al secondo del banco: differenza dentro la variazione fra due prove (8,0 contro 7,1 in media sulle tre scene, col disegno fatto dal processore). Telefono vero non misurato.

## Controllo
`npm run dettagli-3927` (verde 12 scene: carte, ombre, luce, nessun arredo davanti alle teste, limiti di costo, mani che si muovono almeno 8 cm, almeno quattro posture diverse in riunione · rosso 4 scene spoglie). Nella MAPPA alla riga di src/16. Foto: `node foto-dettagli.mjs scena[,scena]` (ogni scena 3D fuori dalla partita, a velo alzato, tre schermi).
Nota: nel laboratorio (prep 3) il tecnico al banco sta dietro la macchina anche col braccio rosso.
Video a tempo fermo: `node film-dettagli.mjs uscita.mp4 '{"tipo":"mental","liv":2}' 10`.

## Chiusura per la stabilizzazione (30/12, 14:21 UTC, Antonio: «chiudi il prima possibile tutti i lavori, c'è bisogno di stabilizzazione»)
Si consegna SOLO questo primo gruppo (3927-3930).
- Catena del giro 18/18 verde. `riunione-2789` verde. `memoria-2576` verde: 36 aperture, 36 chiusure, 24 MB e 409 oggetti fermi per tre giri.
- `staff-2576` si aspettava l'eroe in piedi con le braccia a V; ora l'eroe esulta seduto, quindi il controllo misura le nocche che salgono (due pugni +28 cm, pugno tirato +13 cm) e poi tornano sulle gambe. Verde.
- `prova-2579` ROSSO («dopo 18 settimane: il secondo test del preparatore (niente)»), ma e' rosso identico sul main 823 senza questo lavoro: non viene da qui. Da guardare nella stabilizzazione: il secondo test potrebbe non comparire piu'.
- Tempi di apertura rifatti oggi su cinque scene, due prove per braccio, col banco occupato da altri controlli: in media 8,7 s contro 8,0 s. Con la macchina piu' libera (tabella sopra) la differenza era 0,3 s. Scheda grafica simulata, telefono vero non misurato. Se sul telefono si sentisse, `__CPM_NO_G3927` riporta le stanze di prima.

### Pronto ma NON consegnato
Pacchetto git `giri/dettagli-scene/da-riprendere/gruppi-2-3.bundle` nei file di progetto (parte da 1b45afc7):
- 3931-3934: notte della finale, ultima notte di mercato, sala stampa, zona mista. Controllo `dettagli-3931` verde 8/8; mancano la catena e i controlli di sala stampa e zona mista.
- 3935-3938: campo del preparatore personale, accademia (anche negli anni e contestazione), murale, campetto. Guardate solo in foto; mancano controllo, catena e alleggerimento (accademia 68 mila -> 129 mila triangoli, campo del preparatore 21 mila -> 73 mila, contestazione 236 mila).

### Scene ancora da curare
Autografi, bordo campo, ristorante e case, spot, infermeria e fisioterapia, convocazione nel salotto, addio e ritorno, estate, presentazione, gala, Natale e conforto. Montagna, lungomare, addio e ritiro vanno prima concordati col lavoro «Rendere naturali ritiro e passeggiata». Cena, formazioni prepartita, scambio maglia e ritiro estivo hanno gia' il loro lavoro.

## Secondo gruppo: giri 3931-3934 (PO-4158-4161)

- 3931 notte della finale, 3932 ultima notte di mercato: tende coi lacci, boiserie, quadri, luci da lettura, scarpe, scatole, contratto sul tavolino; nella notte di mercato l'eroe sta chinato e parla con le mani.
- 3933 sala stampa: due telecamere vere (corpo, obiettivo, paraluce, monitorino, testa fluida, treppiede a due sezioni), bandiere del club, piante, caraffa, cuffie, fogli e cartelle, gradino della pedana. L'eroe muove la bocca e apre una mano, poi l'altra, sopra il tavolo.
- 3934 zona mista: la stessa telecamera, porta degli spogliatoi, foto, bacheca, estintore, panca coi borsoni, tavolino dell'acqua, cartello appeso; sul campo comunale panchina di legno, borsone, borracce, cassetta. Chi chiede muove la bocca, l'eroe risponde con le mani.
- Rossi: __CPM_NO_G3927 spegne tutto; __CPM_NO_G3933 e __CPM_NO_G3934 le due interviste.
- Guardiano dettagli-3931: 8 scene su 8, braccio rosso 4 su 4. Costo: sala stampa livello 1 da 59 a 62 chiamate, zona mista livello 1 da 44 a 48 (36.750 -> 58.746 triangoli).
- Sonda foto-interviste.mjs: foto ferme e filmato con l'orologio a mano (CPM_FILM). Tempi e memoria sul telefono non misurati.
- Catena del giro 18/18 verde. Verdi anche mercato-2805, sala-1187, zona-mista-2048, zona-2237, viso-zona-2665 e notte-2804 (nove aperture, 19-19,5 MB per giro; le pose della notte erano state corrette perche' i polsi piegavano troppo).
- Video `giri/dettagli-scene/secondo-gruppo.mp4`, tavola `secondo-gruppo-prima-e-dopo.jpg`.
- I controlli dettagli-3927 e dettagli-3931 stavano nella riga della MAPPA della partita (src/12-13): spostati in quella delle cerimonie (src/16).

## Correzioni: giri 3961-3964 (PO-4188-4191)
Antonio, 30/12 16:41 UTC: «a tutte le scene 2D, 3D, alle schermate devono essere tutte super curate e di qualità». Guardate ingrandite tutte le scene 3D fuori dalla partita (esclusi bambini, uscita dallo spogliatoio, cena, formazioni, scambio maglia, ritiro, montagna, lungomare, addio: hanno il loro lavoro) e corretto quello che era brutto o sbagliato.
- 3961 le invitate bionde avevano i capelli verde oliva e le rosse la pelle grigiastra (`_donna3927`).
- 3962 al mare ombrellone, sdraio e cespugli avevano le gambe nell'acqua: riva spostata, dune ferme (`ambienteMare2570`).
- 3963 nuvole della scuola calcio con l'orlo tagliato e due buchi; foglie seghettate in tutte le scene all'aperto con le fronde (`alphaToCoverage`).
- 3964 tenuta: cipressi bucati a cavatappi, ora colonne piene; triangoli della scena da 443.989 a 249.509.
- Rossi `__CPM_NO_G3961` .. `__CPM_NO_G3964`, uno per giro. Guardiano `npm run dettagli-3961`: verde 4 su 4, braccio rosso 0 su 4.
- Controlli delle scene toccate: scuola-1770, scuola-1172, alberi-terra-3340, nozze-finestra-2575, braccia-vita-2570, vita-2570, nozze-2922 verdi (gli ultimi due rossi a banco carico, verdi da soli). casa-2356 ROSSO sul punto B (teste in memoria), rosso uguale sul main 823 senza questo lavoro. alberi-1756 ROSSO solo sui fotogrammi del bordo campo (26,7 su 32,1, soglia 0,85), rosso uguale sul main 823 senza questo lavoro (26,4 su 31,7): le foglie nuove non costano fotogrammi.
- Tavola `giri/dettagli-scene/correzioni-prima-e-dopo.jpg`. Telefono vero non misurato.

## Terzo gruppo: giri 3935-3938 (PO-4162-4165), le scene all'aperto
Prima: cielo sfumato con ovali chiari, palle verdi per alberi, prato vuoto. Ora cielo dipinto con cumuli morbidi, colline, alberi con tronco e foglie, ciuffi d'erba e oggetti veri; niente luci in piu', la pelle non cambia.
- 3935 campo del preparatore personale: porta, panchina, ostacoli, sagome, paracadute; il campo e' lungo quanto lo scatto (prima la corsa finiva oltre la rete).
- 3936 accademia (anche vivaio, fantacalcio e contestazione, che stanno allo stesso cancello): siepi, aiuole fiorite, lampioni, bacheca, biciclette, gesso per terra; finiti gli applausi l'eroe posa la mano sulla spalla del ragazzo. I bambini non sono toccati.
- 3937 murale: festoni, finestre fiorite, scala, secchi, bombolette, schizzi. 3938 campetto: alberi oltre il muro, canestro, fontanella, panni stesi.
- Alleggerite prima della consegna: i fiori erano sfere da 252 triangoli. Accademia 184 -> 140 mila triangoli (88 prima dei dettagli), contestazione 236 -> 189 (157), murale 128 -> 119 (101), campetto 82 (72), preparatore fino a 115.
- Apertura sul banco, con altri controlli in corso: in media 5,7 s contro 5,1 s (sette scene, una prova per braccio, prima dell'alleggerimento). Fotogrammi al secondo del banco: accademia 10 contro 12,5, le altre entro 1,7. Telefono vero non misurato.
- Rossi `__CPM_NO_G3935` .. `__CPM_NO_G3938` (e `__CPM_NO_G3927` che spegne tutto). Guardiano `npm run dettagli-3935`: verde 8 su 8, braccio rosso 4 su 4 scene spoglie.
- Verdi: accademia-981, trainer-288, campetto-2816, contesta-2808, fanta-3737, murale-piedi-2874, vivaio-piedi-2837, mani-attesa-3152, staff-2576, memoria-2576. mani-staff-2873 rosso a banco carico, braccio verde riuscito da solo (mediana 11,4, limite 12); il braccio rosso da solo non e' stato rifatto fino in fondo. murale-pronto-3257 e vivaio-stacco-2875 ROSSI, rossi uguali sul main 823 senza questo lavoro.
