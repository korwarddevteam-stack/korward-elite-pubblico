# Giro 1019 · PO-1208 — La firma del contratto nell'ufficio del presidente

Scena S2 del questionario del giro 1012, scelta da te il 15/12. Il 16/12 hai chiesto scene 3D «dettagliate e di qualità».

## Cosa vede il giocatore
Quando firmi (trasferimento accettato, rinnovo trattato o rinnovo da offerta) parte una scena di circa 11 secondi, con «Salta» sempre in alto a destra. Poi si torna dove si era (dopo un trasferimento, la presentazione del club).

1. **Campo largo**: l'ufficio del presidente, voi due seduti ai lati della scrivania. Il presidente dice una frase (tre varianti per il trasferimento e tre per il rinnovo, scelte in modo fisso da club e stagione).
2. **Primo piano**: la tua mano tiene la penna e firma sulla riga «Firma del calciatore». L'inchiostro resta sul foglio.
3. **Stacco nero, poi la foto ufficiale**: in piedi davanti alla scrivania tieni tesa la sciarpa del club (nome del club e colori) e il presidente ti sta accanto. Il fotografo scatta tre volte con il flash.

La stanza è disegnata apposta, senza file nuovi: parquet a spina di pesce, tappeto, boiserie, soffitto a cassettoni, vetrina con coppe e libri, stemma del club in cornice dorata, finestra sullo stadio con tende nel colore del club, pianta, lampada a stelo. Sulla scrivania ci sono sottomano in pelle, targa «PRESIDENTE», lampada verde, portapenne, cartellina e gagliardetto. Tutti e due indossano la tuta (non l'abito del pacchetto). Pelle e capelli vengono dalle figurine: l'eroe dalla sua, il presidente dalla stessa figurina che compare nella carriera.

Foto: `giri/giro1019/firma-tre-momenti.jpg` nei file del progetto (vista telefono 412×915, corpi accesi).

## Le tue regole, e come sono misurate
- **Chi è seduto sta fermo.** A ogni fotogramma ogni corpo viene ridisegnato da una posa fissa, quindi non ci sono gambe che camminano sul posto. Misurati bacino, polpacci e piedi: il presidente in tutta la parte da seduti e l'eroe nella foto si spostano di **0 mm**. Da seduto si muove solo la mano che firma. Si girano solo le teste (sguardi).
- **Le mani non attraversano la scrivania.** Ognuno resta nella sua metà: le mani dell'eroe tra z +0,12 e +0,30, quelle del presidente tra −0,30 e −0,12. Nessun polso e nessuna punta delle dita va sotto il piano: punto più basso dell'eroe +0,2 cm, del presidente +2,2 cm. Su 19 controlli, **0 sconfinamenti e 0 punti sotto il piano**. La misura è fatta sulle ossa (polso e punte delle dita). Sulla pelle non l'ho misurata: non posso confermarlo al millimetro.

## Cosa cambia nel codice
- `src/16-scene-3d-cerimonie.jsx`: `FirmaScena1019` / `FirmaStage1019`, più due funzioni nuove. `_mano1019` è la stessa cinematica delle mani del mister, ma vale a qualunque rotazione del corpo. `_presa1019` chiude le dita sulla penna. Ci sono anche il gancio da banco `__CPM_APRI1019`, il testimone `__CPM_F1019` e la luce della pelle `RESA240.firma`, copiata dall'ufficio e non tarata a parte.
- `src/18-career-app.jsx`: lo stato `firma1019` (mai salvato) parte dopo i tre punti di firma. La scena è montata sopra la presentazione del club e sopra la carriera.
- Sotto `?cpmtest=1` la scena parte solo con `window.__CPM_FIRMA1019`, così gli altri guardiani che firmano non trovano un velo. Senza corpi 3D (`glb=0`) non parte.

## Cosa NON cambia
Termini del contratto, soldi, salvataggio (nessun campo nuovo), ufficio del mister (`_maniScrivaniaUff` non è toccata), presentazione del club. La prima firma da professionista (schermata di passaggio dall'U18) non apre la scena: resta aperto.

## Controlli
- `npm run firma-1019` (nuovo, riga nella MAPPA su src/16): **verde** A-H. Corpi 2, figurine 2, mani 0/0, fermi 0 mm, 15 tratti di inchiostro, sciarpa 0,62 m fra le mani, 3 lampi, «Salta» 44 px, chiusura da sola, 0 errori di pagina, il trasferimento vero apre la scena. **Rosso** `__CPM_NO_G1019`: nessuna scena, né dal banco né dal trasferimento.
- `ufficio-862`: verde (verde e rosso).
- `test:logic`: verde. `save-compat`: 15/15 verde.
- `career-critical`: 11 passi su 12 verdi. `playing-mdref` è **rosso anche su main senza le mie modifiche** («il riferimento sopravvive all'uscita dal pre-partita»), quindi non viene da questo giro.
- `mappa-unica`: **rossa anche su main** (la mirata non prende l'unione delle righe), non viene da questo giro.
- Non girati qui: gate completo e partita-vera (la partita non è toccata) e la catena completa: li lascio al treno su GitHub Actions.

## Cosa resta aperto
- La luce sulla pelle della scena (`RESA240.firma`) non è tarata col metro di pelle-240: usa quella dell'ufficio. A occhio le facce sono giuste, ma non è misurato.
- La prima firma da professionista non apre la scena.
- Il presidente ha la stessa faccia in ogni club: la figurina usa la chiave della carriera, che oggi è uguale per tutti i club.

## Seguito sulla 7.999.379: ordine firma → visite → presentazione
Unita all'infermeria (giro 1018), dopo un trasferimento la firma e le visite mediche partivano **nello stesso momento**: due scene 3D una sopra l'altra, con lo stesso livello (10001). Ora la firma porta con sé le visite (`poi`) e alla sua fine le apre nello stesso aggiornamento, così la presentazione sotto non si vede fra le due scene. Senza la scena della firma (rosso o corpi spenti) le visite partono come prima. Il guardiano `firma-1019` ha un controllo nuovo (I), con l'infermeria armata: lo schermo campionato dà **F>I>P** e **0 momenti con due scene insieme**. Con il rosso dà I>P. `infermeria-1018` è verde (verde e i due rossi).
