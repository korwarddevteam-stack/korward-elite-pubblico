# Giro 3528 (PO-3755) — Gli stadi dei grandi club seguono quelli veri

Voce nuova: gli stadi dei 32 grandi club hanno capienza, copertura e angoli presi da quelli veri.

Antonio 28/12 17:05 UTC «È corretto lo stadio?» (München), poi sulla scheda 17:13 UTC «Tutti i 31 grandi club, adesso». Nella tabella sono 32: l'elenco era stato contato male.

## Causa misurata
Forma e capienza uscivano dall'hash dell'id del club (`stadiumKind46`, `profileCapacity`). München: ferro di cavallo da 68.000 con una curva scoperta. 17 grandi club su 31 con una curva scoperta estratta a sorte; 8 capienze lontane dal vero oltre il 20%.

## Cosa cambia
- `src/10`: tabella `STADI_VERI_3528` (posti, modello, angoli, copertura, tinta), letta da `stadiumConfigFor`. La capienza è la base: ampliamenti e promozioni ci si sommano come prima. Inter/Milan e Roma/Lazio hanno lo stesso impianto. Primavera e Nazionali escluse. Nessun campo nuovo nel salvataggio.
- `src/11`: uno stadio vero coperto solo sulla tribuna principale resta così (Valencia, Siviglia); Newcastle ha la Est più bassa; in tutte le arene gli angoli salgono al livello delle tribune, sotto un tetto e un muro continui (prima all'80% e col cielo dietro).
- Rosso `__CPM_NO_G3528`.

## Fonti (lette il 28/12/2026)
Capienze: stadiumdb.com (pagina di ogni stadio) e Wikipedia «List of European stadiums by capacity». Dove le due non coincidono è stata scelta una sola cifra (West Ham 62.500 dalla pagina London Stadium; Feyenoord 51.117 da stadiumdb, Wikipedia 47.500). Barcellona: 62.652 posti aperti (Wikipedia, licenza 10/03/2026) e nessun tetto, che si monta dall'estate 2027 (en.ara.cat, 10/10/2026).

## Non confermato dalle fonti lette
- Copertura completa di Porto, Sporting, Beşiktaş, Napoli, Fenerbahçe (tribuna principale), Feyenoord (40.000 posti coperti su 51.117): messi coperti su tutti i lati.
- Angoli di Liverpool e Chelsea: lasciati aperti. Tinte di struttura e seggiolini: scelta di resa, non misura.
- Sul telefono restano al massimo due anelli (limite di prima): il terzo di München, San Siro o Bernabéu non si vede. Nessuna pista d'atletica (bocciata in passato).

## Verifiche
- `stadi-veri-3528`: verde e rosso (81 difetti). Costruisce tutti gli stadi e conta tetti, angoli e posti.
- Verdi: retro-2260, conca-2297, insegna-2262, stadi-1239, crescita-2567, led-appoggiato-2732, pullman-1401, folla-1312, schermo-2295, career-invariants, mappa-unica, test:logic.
- Ritoccati due guardiani: `stadi-1239` spegne gli stadi veri nel braccio rosso (il mondo di prima non li aveva); `led-appoggiato-2732` non conta come copertura ciò che sta a meno di un'unità dal punto di vista (un punto cadeva a 4 cm dietro l'insegna, dentro la tribuna).
- Prestazioni, budget-1631 di giorno a bracci alternati (3 giri col nuovo, 3 senza): programmi 65 contro 64-67, memoria 105-108 contro 105-109 MB, tempo per fotogramma dentro la stessa oscillazione. Stadio München: 28.426 triangoli contro 26.474.
- Non girati: gate completo, partita-vera, mappa intera, telefono vero.

## Seguito del 28/12 sera: lo stadio di Salerno

Antonio, 28/12 21:54Z: «lo stadio arechi di Salerno, fallo please».

- Prima: modello `storico_it` con angoli pieni e coperture su tutti i lati, 36.000 posti usciti dall'hash.
- Fonti: 37.180 posti, quattro tribune senza raccordi negli angoli, nessuna pista e quindi spalti vicini
  (it.wikipedia.org/wiki/Stadio_Arechi, copia del 08/04/2025); tribune scoperte, a due anelli, con «a much larger upper tier» e varchi
  negli angoli (stadiumdb.com/designs/ita/stadio_arechi).
- Ora: riga `sal` in `STADI_VERI_3528` (angoli aperti, nessuna copertura, `dist` 0,95) e campo nuovo `altoGrande`: in `buildStadium` i confini dei
  due anelli stanno in `_an3528`; senza il campo i numeri sono quelli di sempre. La tela della folla riceve le file in proporzione e
  bandiere e sciarpe della curva (src/12, `_surf185`) seguono gli stessi confini.
- Peso: 21.532 triangoli e 233 oggetti contro 25.120 e 296 di prima.
- E' l'impianto del 1990. Dal 2026 la Curva Nord e' in demolizione (salernonotizie.it, 03/12/2026) e il progetto prevede anello unico, angoli chiusi e copertura:
  da rifare quando il nuovo sara' pronto.
- Non confermati dalle fonti: colore dei seggiolini e forma delle torri faro. Restano quelli del gioco.
- Interruttore `__CPM_NO_G3528` e guardiano `stadi-veri-3528`, lo stesso del giro (33 stadi, piu' il controllo degli anelli).

## Seguito del 28-29/12: tutti gli altri stadi (219 club, 252 su 252)

Antonio, 28/12 23:10Z: «riesci a fare tutti gli stadi?».

- `src/10`: una riga di testo per club (id, posti, modello, angoli, tribune coperte lato per lato, tinta, anelli). `src/11`: `_roofFor` legge i lati nominati
  (`tetti3528`) prima delle regole di sagoma. `src/16`: la facciata all'arrivo del pullman viene dalla stessa riga (prima dalla modernità estratta a sorte).
- Per uno stadio vero il minimo di 9.000 posti non vale più (Bolzano 5.539, Pau 4.031). Per i club con la riga il resto dell'affluenza è invariato.
- Impianti condivisi: Marassi (`sam`, `gen`), Jan Breydel (`club`, `krc`).

### Posti: fonti lette il 28/12/2026
en.wikipedia.org, tabelle «Stadiums» delle stagioni 2026–27 di Serie A, Serie B, Premier League, Championship, La Liga, Segunda División, Bundesliga, 2. Bundesliga, Ligue 1,
Ligue 2, Primeira Liga, Eredivisie, Belgian Pro League, Süper Lig; per i club fuori da quei campionati «List of football stadiums in Italy / England / Spain / France / Portugal /
the Netherlands / Belgium / Turkey / Germany». Singole: Pendik 4.105, Niort 10.886, Leicester 32.262, Luton 12.056, Bilbao 53.331, Betis 60.721, PSV 35.119 (pagine Wikipedia), Zaragoza 20.071
e Cittadella 7.623 (stadiumdb.com). Cifre in conflitto: Cremona 15.191 (it.wikipedia, dopo i lavori 2022) contro 20.641; Mallorca 23.142 contro 27.142; Villa Park 43.205
a impianto intero (36.887 nel 2026-27 con la North Stand chiusa per lavori); Middlesbrough 34.742 contro 33.746; Wolfsburg 30.000 e West Bromwich 26.850 dalle tabelle.

### Coperture e angoli confermati da una fonte
Coperture: Firenze, Torino, Bologna (tribuna), Udine, Sassuolo, Genova, Verona, Monza, Parma (curve scoperte, angoli chiusi), Cremona, Modena, Palermo, Catanzaro, La Spezia, Bari, Venezia,
Frosinone, Cesena, Cosenza, Brescia, Como (it./en.wikipedia), Cittadella (stadiumdb), Leicester (coperto, angoli chiusi), Middlesbrough (coperto, tre angoli chiusi), Ipswich (coperto), Braga
(due tribune coperte), Malaga, Cadice, Getafe, Girona, Mallorca, Zaragoza. Angoli: QPR, Norwich, Burnley, PSV chiusi.

Gli elenchi completi degli stadi esteri sono nella sezione qui sotto. Per gli italiani non nominati sopra restano a memoria tetti e angoli.

### Verifica della notte del 29/12: 189 stadi esteri (codici dei club come in `src/02`; `krc` gioca nello stadio di `club`)

Angoli, dalle piante degli edifici di OpenStreetMap (Overture Maps, pubblicazione 2026-12-16.0, strati «land_use» e «buildings»), guardate una per una. Dove sono chiusi due angoli su quattro
il gioco puo' solo scegliere: e' rimasta la forma che c'era (per esempio Vigo, Stoke, Bristol, Liegi, Waregem, Volendam, Kasimpasa).
- Confermati 158: avl, bha, eve, lei, wol, cry, ful, bre, nfo, bou, mid, cov, swn, shu, ips, lee, bur, nor, wba, bri, milw, bla, pre, car, wat, sto, qpr, vill, rsoc, bet, osa, cel, ath, ray, mall, get, las, alm, esp, dep, real2, lev, tene, vld, bur2, zgz, mir, alb, elx, mal, snd, ovi, cad, alm2, cor2, rbl, b04, fra, fre, wob, mgb, stu, aug, hof, kol, wer, dsc, boc, ber, hbu, han, nub, kar, kil, kaa, duf, fur, s04, mag, pad, ros, brn, sar, dre, stp, mon, lyon, nice, lille, len, str, nan, rei, tou, lor, bre2, cle, hac, metz, gre, nic2, val2, pau, cae, lav, dun, gui, rod, aja2, aux, que, bra, vsc, rioave, bav, estoril, fama, morei, vize, chav, farense, psv, az, utr, twe, vita, gron, heer, wil, nec, her, gor, spa, exc, cam, volen, club, and, genk, gent, std, ant, cha, mec, kor, stu2, wes, zul, eup, tra, ada, siv, kas, ant2, kay, hat, riz, kag.
- Corretti 15: gir, hue, fer, mai, arm, osn, ren, mtp, ami, soch, bas2, gviz, emm, ohl, bch. Rennes, Magonza e Montpellier anche con un testo (fr. e de.wikipedia).
- Non confermabili 16 (pianta assente, incompleta o poco chiara): tro, ann, ala, ank, bas, kon, pen, sam2, aroca, casa, scar, aves, usj, ser, lut, con2.

Tetti, dai testi (es./de./fr./pt./en.wikipedia, copie fra 08/04/2025 e 07/12/2026) o dalle coperture segnate come tali in OpenStreetMap.
- Confermati 39: lei, mid, ips, bra, mal, cad, get, gir, mall, zgz, dep, ber, ros, kaa, dre, han, mgb, nub, dsc, fur, arm, kil, soch, ren, bav, nec, val2, kag, cle, eup, avl, fre, wob, b04, str, exc, emm, las, bet.
- Corretti 7: Ferrol «todas ellas a cubierto»; Braunschweig «24.406 überdachte Plätze»; Dunkerque «4 933 places assises et couvertes»; Brest, solo la Plein Ciel e' scoperta (il lato e'
  dedotto dalla pianta); Montpellier, «la tribune d'honneur est la seule tribune non couverte»; Barcelos «todas cobertas»; Osnabrück, tetto della tribuna est tolto nell'estate 2024 (e' dietro una porta: nel gioco la curva di casa).
- Non confermabili 143: bha, eve, wol, cry, ful, bre, nfo, bou, lut, cov, swn, shu, lee, bur, nor, wba, bri, milw, bla, pre, car, wat, sto, qpr, vill, rsoc, osa, cel, ath, ray, alm, esp, real2, lev, tene, vld, hue, bur2, mir, alb, elx, snd, ovi, alm2, cor2, rbl, fra, stu, aug, mai, hof, kol, wer, boc, hbu, kar, duf, s04, mag, pad, sar, stp, mon, lyon, nice, lille, len, nan, rei, tou, lor, hac, metz, gre, nic2, pau, cae, lav, ann, tro, ami, gui, rod, aja2, bas2, aux, que, con2, vsc, rioave, estoril, fama, morei, vize, chav, aroca, casa, scar, aves, farense, psv, az, utr, twe, vita, gron, heer, wil, her, gor, spa, cam, volen, club, and, genk, gent, std, usj, ant, ohl, cha, mec, kor, stu2, wes, ser, zul, bch, tra, bas, ada, siv, kas, ank, ant2, kon, kay, hat, riz, ala, pen, sam2. I testi letti non dicono quali tribune sono coperte. Almeria: OpenStreetMap segna un tetto su tutto l'anello, nel gioco e' coperta solo la
  tribuna principale; nessun testo lo chiarisce, lasciato com'era.

Karagümrük all'Olimpico Atatürk: confermato (en.wikipedia, 26/10/2026), con due coperture sui lati lunghi. Modelli e tinte restano a memoria per tutti.

Facciata all'arrivo del pullman: Barcelos tiene quella di prima (`fac=catino`), altrimenti il vetro superava il 25% dei club e `pullman-1401` era rosso.

Prima della consegna, verdi: stadi-veri-3528 (252), stadi-1239, pullman-1401, mappa-unica, insegna-2262, conca-2297, career-critical. Non girati: gate completo e partita-vera (li fa il treno).

Prove: una partita intera a Monaco (75.024 posti) e una a Deventer (10.000), finite al 90' senza errori, sei momenti salienti ciascuna. Ingresso in campo (dall'avvio della partita al gioco, banco, 5 giri
a bracci alternati, col nuovo e con `__CPM_NO_G3528`): Monaco 53 s prima e 52 s ora, Deventer 49 e 45 (mediane).

### Limiti noti
- Il gioco costruisce sempre quattro tribune dritte: Braga (due tribune e una parete di roccia) e Vallecas (un fondo senza tribuna) sono solo avvicinati.
- Lecce: copertura integrale in montaggio, fine lavori prevista a dicembre 2026 (calcioefinanza.it, 06/10/2026): messo coperto. Betis: impianto suo, anche se ora gioca alla Cartuja. Karagümrük: Olimpico Atatürk
  da 77.563 posti, a memoria (pagina del club non letta).
- Molti stadi portoghesi piccoli si somigliano (una tribuna coperta, circa 5.000 posti).

### Verifiche
- `stadi-veri-3528`: 252 stadi costruiti, posti, tetti lato per lato, angoli; quattro pagine insieme; `CPM_FOTO=cartella` scrive la foto dall'alto di ognuno. Guardati tutti.
- Ritoccati: `stadi-1239` (la regola di assegnazione si misura senza la tabella, nei due bracci) e `pullman-1401` (la collina di Braga è dichiarata dalla sua riga).
