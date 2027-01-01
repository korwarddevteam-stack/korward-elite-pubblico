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
