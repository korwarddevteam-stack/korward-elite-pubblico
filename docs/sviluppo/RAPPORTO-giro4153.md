# Giro 4153 · PO-4380: la Locandina per chi ha già una carriera

**Richiesta** (Antonio, 1/1/2027): «La schermata iniziale non mi convince proprio», «Il menù è pure diverso». Scelta sulla scheda: «1 Locandina, subito».

**Causa.** Chi comincia da zero vedeva già la schermata nuova (giro 3019); chi ha una carriera vedeva ancora quella vecchia, con lo stadio a forme piatte, tasti di un altro stile e la barra in basso solo di testo.

**Cosa cambia** (src/17 `MenuCarriere`, `Titolo3019`; src/19 `HomeNavBar`)
- La stessa locandina per tutti. L'ultima carriera giocata sta in una scheda coi colori del club, con «Continua» e cestino; le altre sono righe come in Opzioni.
- Sotto: Nuova carriera, Salva una copia, Crediti. Barra in basso con le icone, come in carriera. Italiano / English in alto.
- Posti pieni: «Nuova carriera» chiede quale carriera sostituire.
- Invio da tastiera apre la carriera della scheda.
- La data dell'ultimo salvataggio non si vede più.
- Nessuna foto nuova: si usa quella già nel pacchetto. I salvataggi non cambiano (nessun bump di SAVE_VERSION).

**Interruttore:** `__CPM_NO_G4153` rimette la schermata di prima.

**Guardiano:** `npm run locandina-4153` (misure a 384x758, 360x640 e 1366x768 con 1 e 3 carriere nelle due lingue, testo al 200 %, apertura, eliminazione, copia, crediti, salvataggio non leggibile, Indietro). Il rosso fa cadere le sei misure.

**Avvio** (processore rallentato 4 volte, 7 aperture per braccio alternate, tempo fino a «Continua» a schermo): mediana 3,58 s con la Locandina, 3,70 s con la schermata di prima.

**Guardiani adattati**
- `titolo-1535`: la testata che si stringe vive solo nella schermata di prima, il rosso la rimette.
- `data-3861`: la data sta solo nella schermata di prima, il controllo la apre.
- `indietro-4069`: riconosce il menu da «Nuova carriera» invece che da «Elimina».

## Seguito, 2/1 (da consegnare al treno)

- **Opzioni oltre lo schermo**: causa la riga «Lingua» aperta con la 7.999.858 (95 px: prima pagina 785 su 741 a 412x915, ultima voce a 833 su 758 a 384x758). La lingua ora sta nella testata delle Opzioni, come nel menu iniziale; col testo grande o sotto i 380 px le etichette sono IT / EN. Misurato: 741 su 741 e ultima voce a 727 su 758. `opzioni-3757` verde, con due controlli in più (la lingua c'è, il titolo non va a capo).
- **Tre carriere piene**: prima la vecchia carriera era già al sicuro fino alla scelta del club (`onChoose`, src/19, è il solo punto che riscrive il posto), ma mancava la conferma. Aggiunta «Sostituire <nome>?» con Annulla e Sostituisci. `locandina-4153` prova: conferma col nome, Annulla, conferma e creazione aperta con la vecchia ancora salvata, gioco chiuso a metà creazione con le tre carriere intatte.
- Verdi anche: lingua-3410, lingua-avvio-3411, mappa-unica, coerenza-2943, test:logic, save-compat, tema-unico, volto-salvataggio, design-system, indietro-4069. `righe-perse-3321` non giudicabile su un clone parziale.

## Seguito del 2/1/2027: scorrimento, tasti e barra

Parole di Antonio: «ma non è meglio a scorrimento? altrimenti la scritta sale e viene coperta la copertina?», «i pulsanti sono uguali come stile a quelli del gioco?», «soprattutto la barra in basso».

- **Barra in basso.** Il componente `BarraVoci` (src/17) e' usato sia dalla carriera (src/18) sia dal menu iniziale (`HomeNavBar`, src/19). Chi cambia la barra la cambia li', una volta sola. Le regole che la rendevano trasparente sulla Locandina sono tolte.
- **Carriere a scorrimento** (`CaroselloCarriere`). Una scheda alla volta, la prima e' l'ultima giocata, il bordo della vicina spunta, puntini da 44 px. Dito, puntini, scheda che spunta, frecce da tastiera; Invio apre la scheda in vista. Le schede sono alte uguali: con 1, 2 e 3 carriere il logo sta nello stesso punto.
- **Lingua** con `Scelte3757` (la forma delle scelte di Opzioni), i tre tasti con `Btn v="secondary"`.
- **Guardiano** `locandina-4153`, sezioni nuove: V (logo fermo e sotto il volto con 0-3 carriere a 384x758, 360x640, 412x915), B (barra uguale a quella della carriera), A (dito, puntini, scheda che spunta, frecce, Invio).
- LEZIONE: `Input.synthesizeScrollGesture` non muove uno scorrimento orizzontale su questo banco; il dito si prova con `Input.dispatchTouchEvent`.
- Non girati: gate completo, sentinelle. Gia' rossi su main: prima-partita-237, tocco-213.

## Seguito: la copertina (2/1/2027)

Parole di Antonio, 01:10 di Roma: «spingi sull'immagine di copertina della schermata iniziale, è il biglietto da visita iniziale». Fra tre copertine montate nella schermata vera (1 rovesciata, 2 il 10 di spalle, 3 primo piano) ha scritto «2» alle 01:27, poi «Cura i dettagli!».

- File nuovo `assets/apertura/locandina-<impronta>.webp`, 864x1728, circa 79 KB (la foto di prima, `foto-3.jpg`, ne pesa 124 e resta al filmato d'apertura). L'impronta nel nome serve perché `sw.js` non riscarica un nome uguale.
- Calciatore, curva e stadio sono girati nel 3D del gioco (partita vera, notte, esultanza «arms_up»); fari, fumo, coriandoli, sfocatura e vignettatura sono aggiunti al montaggio. Il volto non si vede, quindi vale per qualsiasi calciatore.
- Dettagli corretti dopo averla ingrandita: controluce troppo bianco su maglia e gambe, contorni a scalini (calciatore girato al doppio e ridotto), nome sulla maglia incurvato dalle braccia alzate e ora quasi dritto, coriandoli con bordo scuro, rettangoli rossi grandi dei coriandoli del gioco tolti, corpo all'86% così con le carriere le mani stanno sotto i tasti della lingua a 384x758.
- Limite: a 360x640 con le carriere le mani restano in parte dietro i tasti.
- Se il file non arriva torna `foto-3.jpg`. Interruttore rosso `__CPM_NO_COPERTINA4153`.
- `locandina-4153` ha due prove in più (K): il file nuovo si vede, e senza file torna la foto di prima.
- Non girati: gate completo, sentinelle, griglia-mobile (cambia una sola immagine).
- Voce nuova: copertina della schermata iniziale. Il numero lo assegna il treno.
