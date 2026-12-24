# Giro 1925 / PO-2152 — I marchi veri sul petto

Richiesta di Antonio, 24/12 10:07: «migliora la grafica degli sponsor, in particolare sulla maglia».

## Cosa c'era
Lo sponsor sul petto era il nome in stampatello Arial, bianco o nero, in una fascia di 20 x 5 cm: uguale
per tutti e quattordici i marchi. Sembrava una scritta, non uno sponsor (foto «prima», riga in alto).

## Cosa cambia (src/12)
- Ogni marchio di `CLUB_SPONSOR_POOL` ha il suo logo (`_MARCHI1925`, `marchio1925`): un simbolo nel suo
  colore (fulmine, skyline, torre, pixel, scia, monti, triangolo, cometa, arco, quadrifoglio, onde,
  cristallo, anello, vela), un carattere suo (corsivo, graziato, largo, stretto, due pesi per VELATOUR) e,
  per FORTEZZA, NORDIK, TITANIO e CRISTALLA, il riquadro pieno come le maglie vere. Tutti inventati.
  Un nome che non e' nella tabella (salvataggi vecchi) riceve un logo fisso ricavato dal nome.
- La tela delle scritte passa da due a tre canali (bordo, scritta, simbolo): il terzo colore e' quello del
  marchio, scelto da `accento1925` perche' stacchi dalla maglia, dalle righe o dal riquadro (schiarito o
  scurito, altrimenti il colore della scritta).
- La fascia sale da 20 x 5 a 26 x 7,8 cm (`_FASCIA1925`), scendendo: il bordo alto resta sotto lo stemma
  del giro 1838 (1,288 contro 1,3035).
- Cognome e numero non cambiano. Rosso `__CPM_NO_G1925` = scritta Arial di prima su due canali.

## Misure
- Guardiano `npm run sponsor-1925` (entra nella riga src/12 della MAPPA): 14 marchi con simbolo a colori,
  tutti diversi, dentro la fascia; 7.056 prove colore (ogni marchio sulle maglie di tutti i club): 0 senza
  stacco. Verde; rosso col flag (14 marchi senza simbolo).
- `stemma-1838` verde (busti in partita, tute, scene fuori campo, arbitro senza stemma).
- Catena grafica: test:logic, save-compat, design-system, griglia-mobile, career-critical verdi.
- Foto: `sponsor-1925-prima-dopo.jpg` (sopra prima, sotto dopo; busti in partita, corpi accesi).
- Sonda `foglio-marchi-1925.mjs` (FOTO=file.png): i 14 marchi su quattro maglie.

## Non fatto / dopo
- Gli altri posti dove compaiono gli sponsor (cartelloni dello stadio, sala stampa, scheda Club): giri
  1926-1929, i cartelloni da accordare col thread degli stadi.
- La strada senza WebGL2 (decalco 1588 e trama 256) resta con la scritta di prima.

# Giro 1926 / PO-2153 — Lo stesso logo fuori dalla maglia

- `disegnaMarchio1926` / `logoSponsor1926` (src/12): il disegno del 1925 coi colori veri (stessa funzione
  `_marchioCore1925`, la tela della maglia resta identica: guardiano verde).
- Scheda Club, «Sponsor di maglia» (src/18): il logo al posto del nome scritto (alt = nome).
- Sala stampa (src/16): il logo sulla parete dietro (step-and-repeat) e sul fronte del tavolo, anche in
  trasferta (sponsor del club di casa) e per gli sponsor delle coppe (logo ricavato dal nome).
- Rosso `__CPM_NO_G1926` (nome scritto come prima). Guardiano: `sponsor-1925` parte D (14 loghi coi colori
  veri), ora anche nelle righe src/16 e src/18 della MAPPA. Verdi sala-1360, sala-1187, sala-1751,
  design-system, griglia-mobile, test:logic.
- Foto `sponsor-1926-club-sala.jpg`: scheda Club prima (nome) e dopo (logo), sala stampa in trasferta.

# Giro 1927 / PO-2154 — Il simbolo sui cartelloni a bordo campo

- `simboloCartellone1927` (src/12): il simbolo del marchio (`marchio1925`) davanti al nome sui cartelloni dei lati
  lunghi (`_mkBrandTex74`) e su quelli «nome + motto» e «riquadro» (`_mkBrandTexRaw`). Colore del marchio se stacca
  dal fondo del cartellone di almeno 110 (visto da lontano serve piu' stacco che sul petto), altrimenti quello della
  scritta. I marchi non della maglia (BANCA MERIDIA, OLIMPO...) hanno un simbolo fisso ricavato dal nome.
- Blocco cartelloni lasciato a questo thread da «Migliorare la grafica degli stadi» (24/12 10:31).
- Rosso `__CPM_NO_G1927`. Guardiano `sponsor-1925` parte E (verde e rosso provati); verdi `cartelloni-1674`
  (nessuna scritta coperta, peso trame 7,7 MB) e `bagnato-2112` (riflesso del prato bagnato).
- Foto `sponsor-1927-cartelloni.jpg`: a sinistra prima, a destra dopo (trame dei cartelloni di uno stadio moderno).

# Giro 1928 / PO-2155 — Il controllo sponsor-1588 misura di nuovo, e la serata ha il logo nuovo

- MISURATO: `sponsor-1588` era rosso dal giro 1742 perche' cercava il decalco 1588, che non si monta piu' dove le scritte sono
  nello shader della maglia (partita, spogliatoio). Ora «senza scritta» = la stessa maglia con la trama delle scritte nera (uniform
  `t1742`, letta da `renderer.properties`, nessun gancio nel gioco); «vista» = la sola maglia disegnata; contano solo i pixel che
  cambiano anche con la sola maglia (i fuochi della serata cambiavano fra due disegni: larghezze 1,3-1,5 false).
  La maglia del club dell'eroe deve portare lo sponsor. Rosso: `FL=__CPM_NO_G1090` (scene: scritta 0 px) e `__CPM_NO_G1588N`
  (partita: Nazionale col marchio), due corse separate perche' il primo toglie anche il marchio della Nazionale.
- Il controllo ha trovato un posto rimasto vecchio: nella serata di presentazione le maglie usano ancora il decalco 1588, con
  la scritta semplice. `_decalTex1588` (src/12) ora disegna il logo del giro 1925 coi colori veri (scritta e bordo come nello
  shader, simbolo nel colore del marchio con `accento1925`). Rosso `__CPM_NO_G1928`; `sponsor-1925` parte F (verde e rosso).
- Misure verdi: spogliatoio larghezza 0,46 · presentazione 0,51-0,52, contrasto 83-85, nitidi 0,97-1 · partita 0,51-0,53.
  Verdi anche `stemma-1838` e `scritte-1742`.
- Foto `sponsor-1928-serata.jpg`: serata prima (scritta) e dopo (logo).

# Giro 1929 / PO-2156 — Il simbolo nelle offerte di sponsor e scarpini

- `simboloSponsor1929(n)` (src/12): icona 66x66 col simbolo del marchio (stesso disegno del giro 1925, colore che stacca dal fondo
  scuro). Nella scheda «Lo sponsor dello scarpino» prende il posto dell'emoji accanto al nome; nell'offerta di sponsor personale sta
  prima del nome. Il logo intero non e' adatto: i marchi personali hanno nomi lunghi («Concessionaria Del Corso») e diventava minuscolo.
- DIFETTO TROVATO (dal giro 1925): `marchio1925` per i nomi fuori dal pool usava `>>` su un hash che puo' superare 2^31: indice
  negativo, niente simbolo ne' colore (misurato: «Aurea Sportswear», «Vela Group» vuoti). Ora `>>>`: i nomi che funzionavano danno lo
  stesso logo (hash sotto 2^31), quelli rotti ora hanno simbolo e colore. Su 400 nomi di prova: 0 senza simbolo.
- Rosso `__CPM_NO_G1929`; `sponsor-1925` parte G (verde e rosso). Verdi `cartelloni-1674`, `design-system`, `test:logic`, `save-compat`, `griglia-mobile`, `career-critical`.
- Cercato e NON toccato: il cartellone con lo sponsor dello stadio (`_spMat`, src/11) non compare nella serata di presentazione (nessuna
  trama 512x74 in scena), quindi non l'ho cambiato senza poterlo vedere. Restano col solo nome: etichetta della bottiglietta in sala
  stampa (3 px), spot, firma del contratto, post social, pullman (da cercare).
- Da segnalare: fra i marchi personali (src/08) ci sono «Kappa Ridge» e «Nexon Worldwide», che richiamano marchi veri (Kappa, Nexon).
- Foto `sponsor-1929-offerte.jpg`.

# Giro 1970 / PO-2197 — Nomi di marchi inventati che non ricordano marchi veri

Scelta del coordinatore (24/12 11:08, reversibile, la comunica lui ad Antonio). Cambiano solo i nomi, non cifre, durate o pesi.
- Sponsor personali (src/08 `_SPON_TIERS`): «Kappa Ridge» → «Crinale Sport» (Kappa, abbigliamento sportivo), «Nexon Worldwide» →
  «Lumera Worldwide» (Nexon), «Banca Adria» → «Banca Vallaurea» (esiste una Banca Adria Colli Euganei), «Volt Energy» → «Ventara Energia».
- Sponsor di maglia e cartelloni (pool `CLUB_SPONSOR_POOL`, `_MARCHI1925`, `AD_BRANDS`, stesso ordine: stesse assegnazioni ai club):
  «PIXEL+» (la TV, Pixel Plus) → «TESSELLA», «RAPIDO» → «LESTOVIA», «QUADRIFOGLIO» (auto ibride col quadrifoglio verde) → «ROSAVENTO»,
  che ha un simbolo nuovo (rosa dei venti) al posto del quadrifoglio, tolto anche dai simboli dei nomi generati.
- Salvataggi: `migratePlayer` (src/17) rinomina i contratti vivi (sponsor personali e scarpino, sponsor di maglia, offerte pendenti) con
  `MARCHI_RINOMINATI1970` (src/06); diario e registro restano come scritti. Idempotente, nessun bump. Rosso `__CPM_NO_G1970`.
- Guardati e lasciati: gli altri 11 marchi del pool e i marchi locali (Panificio La Torre, Ottica Vidale, Concessionaria Del Corso),
  Aurea Sportswear, Vela Group, Caffè Milleluci, Vortex Boots, Falco Nove. Fuori ambito ma da guardare: «LUNACOLA» (bibita «…cola»)
  e «Vesta Assicura» (src/16, esisteva una Vesta Insurance).
- `sponsor-1925` parte H (verde e rosso). Verdi: audit-copyright, save-compat, test:logic, career-critical, salvataggi-1516, cartelloni-1674.

# Giro 1971 / PO-2198 — Nomi verificati sul web

Richiesta del coordinatore (24/12 11:19): verificare con una ricerca LUNACOLA, Vesta Assicura e i nomi nuovi del giro 1970.
- «Vesta Assicura» → «Portolargo Assicura» (src/16 `_SPONSOR947`): Vesta e' un assicuratore vero (Vesta Forsikring AS, poi TrygVesta,
  snl.no/Vesta_Forsikring_AS). Nome derivato dall'id del club, non salvato: nessuna migrazione.
- «Lumera Worldwide» → «Orizzalba Worldwide»: LUMERA e' un marchio registrato (Lumera Displays Inc., Lumera Corporation, trademarks.justia.com).
- «TESSELLA» → «VIVISCHERMO»: Tessella era una societa' di software (Regno Unito). `MARCHI_RINOMINATI1970` porta anche i nomi intermedi.
- «Focolare Assicura» scartato prima del commit (risultati di agenzie assicurative col termine «focolare»).
- Lasciati: LUNACOLA (nessuna bibita con quel nome trovata), Crinale Sport, LESTOVIA, ROSAVENTO, Banca Vallaurea, Ventara Energia, Orizzalba,
  Vivischermo, Portolargo (nessun risultato). Una ricerca senza risultati non prova che il nome non esista: riduce il rischio.
- Verdi: sponsor-1925 (parte H col nuovo elenco), save-compat, audit-copyright, sala-1360, cartelloni-1674.

# Giro 1972 / PO-2199 — Il marchio dello spot pubblicitario

- Sul set dello spot (impegni 863, src/16) il fondale e le scatole di scarpe mostravano il marchio inventato (MARCHI863: Altrevia,
  Kavrel Sport, Nordalpa) come anello + barra + nome. Ora `disegnaMarchio1926`, lo stesso disegno degli sponsor di maglia: simbolo nel
  colore del marchio, scritta che stacca dal fondo (fondale chiaro; scatola nel colore del club, scritta chiara o scura secondo la luce).
- Nomi verificati sul web: nessun marchio vero trovato con quei nomi.
- Rosso `__CPM_NO_G1972` (fondale e scatole come prima). Verdi `spot-1773`, `spot-1171`, `impegni-863` (spot).
- Cercato, niente da fare: il pullman (1020/1180) non porta sponsor. Firma del contratto e post social: da guardare nel giro successivo.
- Foto `sponsor-1972-spot.png` (banco spot-1773, corpi accesi).

# Giro 1973 / PO-2200 — Il simbolo anche sullo shooting dello sponsor

- La scheda «shooting» dello sponsor personale (src/18) ha l'icona `simboloSponsor1929` davanti al nome, come le offerte (giro 1929).
  Stesso rosso `__CPM_NO_G1929` (la funzione rende null), stesso guardiano `sponsor-1925` parte G.
- Cercati e lasciati: la firma del contratto nell'ufficio del presidente non mostra sponsor; nei post social lo sponsor e' solo citato
  in una riga di testo del Profilo («l'offerta di X vale +N%»), dove un'icona non aggiunge nulla.
- Verdi: design-system, test:logic, griglia-mobile, career-critical, save-compat.

# Giro 1974 / PO-2201 — I loghi da lontano: misurati, nessuna correzione necessaria

- Sonda e guardiano `sfarfallio-1974` (partita vera, highlight forzato, corpi accesi, 412x915): maglie di fronte, camera a 8, 16 e
  28 m con ottica di 30 gradi, spostata di lato a passi di un decimo di pixel per 12 fotogrammi. Confronto con la stessa trama senza
  mipmap (impostato dalla sonda), che e' come sfarfalla un logo.
- MISURATO (mediane): 8 m logo largo 45 px, tremolio 0,072 (senza mipmap 0,114) · 16 m 22 px, 0,060 (0,237) · 28 m 11 px, 0,069 (0,392).
  Il tremolio resta lo stesso con la distanza: le riduzioni fatte a mano del giro 1742 e il filtro trilineare fanno il loro lavoro.
- Leggibilita': a 16 m la scritta e' larga 22 px sul telefono, a 28 m 11 px. A quella distanza si riconoscono il simbolo e il colore
  del marchio, non le lettere (come in tv). Ingrandire la fascia toccherebbe lo stemma (vincolo del giro 1838).
- Verde: tremolio <= 0,5 x riferimento a 16 e 28 m. Entra nella riga della MAPPA di src/12|13 (mappa-unica verde).
