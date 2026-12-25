# Giri 2588-2592: il presidente parla alla squadra (PO-2815 … PO-2819)

Richiesta di Antonio, 25/12 13:05: «Il dirigente o il presidente che in momenti particolari della stagione oppure nel periodo natalizio parla con la squadra per festeggiare oppure rincuorare la squadra oppure ringraziare la squadra del lavoro svolto, sempre come scene 3D spot.»

Ramo `claude/project-thread-2tedza`, base main 7.999.712.

Voce nuova: PO-2815 brindisi di Natale 3D (settimane 18-19, anche Primavera).
Voce nuova: PO-2816 tre ambienti secondo il club (mensa, sala del club, sala elegante).
Voce nuova: PO-2817 il presidente rincuora la squadra nello spogliatoio.
Voce nuova: PO-2818 il grazie di fine stagione a tavola.
Voce nuova: PO-2819 parole da fatti veri, senza ripetizioni, con effetti.

## Cosa cambia
- `src/03`: `stato2588`, `momento2588`, `dati2588`, `applica2588`. Un momento per tipo a stagione. Natale 18-19; conforto da pro fra la 7ª e la 34ª (zona retrocessione con 3 gare senza vittorie e 2 sconfitte, oppure 4 senza vittorie con 3 sconfitte; mai a retrocessione certa); grazie a campionato finito con obiettivo centrato o posto migliore dell'anno prima, mai col titolo o con la salvezza all'ultima giornata (hanno già la loro festa).
- `src/16`: `DiscorsoStage2588`; il conforto usa `Spogliatoio854` (ramo `f2588`).
- `src/18`: riquadro in Home con «Vai» e «Non ora»; la scena è fra quelle che fermano le notifiche.
- Effetti: Natale morale +2, più intesa +2 (brindi ai compagni) o rapporto col presidente +3 (lo ringrazi; in Primavera morale +4); conforto morale +4; grazie morale +3. «Non ora»: nessun effetto.
- Salvataggio: campo pigro `pres2588`, nessun bump. Se c'è `segna2593`/`puo2593` (giro 2593) le usa, altrimenti funziona da solo: nessun ordine di unione obbligato.
- Rosso unico `__CPM_NO_G2588`. Guardiano `npm run presidente-2588` (righe 03, 16 e 18 della MAPPA), sonda `misura-2588.mjs`.

## Misure
- Guardiano: verde 5/5, rosso cade su Natale, conforto e grazie. 12 Natali di fila nello stesso tipo di classifica: 12 saluti diversi; aperture diverse 4-5, poi la più vecchia torna (coi numeri della stagione nuova).
- Costo a 384x758: ~60 chiamate nelle inquadrature strette, 84-85 nella più larga del brindisi (il riferimento era circa 70; spogliatoio 78, firma 99 sullo stesso banco). ~139 mila triangoli.
- Memoria: 24 MB prima, 36 MB dopo quattro aperture di fila, senza crescita fra la prima e la quarta; nessuna tela rimasta.
- Prova da giocatore (pagina vera, tocco vero, 384x758): settimana 17 → riquadro alla 18 → scena → scelta → ricarica del salvataggio (il riquadro non torna) → partita successiva iniziata e giocata in parte. 0 errori di pagina. La settimana 20 non è stata raggiunta dal robot (tempo finito in partita).
- Verdi: test:logic, tripath-chokepoint, mappa-unica, eta-352, design-system, save-compat, career-critical, fascia-434, mister-2263, spalle-146, spogliatoio-2415, salvezza-394, griglia-mobile.
- Rossi: spogliatoio-871 (fiducia +0) e spogliatoio-879 (CATENA). Rifatti su main 7.999.712 senza questo giro: stessi controlli rossi, stessi valori.
- Non girati: gate completo, partita-vera (nessun file della partita toccato).

## Da sapere
- Il brindisi non ha musica né voce.
- Il viso del presidente uguale in tutti i club è corretto dal giro 2620 (commit 262f09b3, ripreso qui).

## Secondo pezzo (giri 2589-2592, base main 7.999.713)
- Luogo: dalla seconda stagione, a turno, la tavolata è in trattoria (mattoni, travi, tovaglia a quadri; elegante per il club grande). Il secondo conforto della carriera, il quarto e così via sono a cena invece che nello spogliatoio. Nuove frasi per inizio anno (8 aperture) e cena di squadra (6).
- Chi usa «Vai al prossimo momento»: se la corsa salta le settimane 18-19, l'invito resta come «brindisi d'inizio anno» fino alla 22ª; se le salta tutte e si ferma dalla 23ª alla 36ª, `recupera2588` (chiamata da `_saltaStop163`) propone una cena di squadra a quella stessa fermata. Nessun motivo di fermata aggiunto. Misurato con `misura-1060.mjs` (`CPM_PRES=1`) su due carriere: prima della cena recuperata una su due non vedeva nessun invito (da W14 a W32 di fila), dopo lo vedono entrambe. Le fermate cambiano da una corsa all'altra anche a rimedio spento (3-6), quindi il loro numero non è confrontabile; che non se ne aggiungano lo dice il codice.
- Home: riquadro compatto dopo la carta della prossima partita (posto concordato col giro 2544; nella Home nuova va subito dopo la card del salto). Tasti che vanno a capo: nessun testo fuori a 384/100 %, 360/130 %, 360/200 %, 412/200 %, nei sei inviti.
- Memoria (parte F del guardiano): cinque serate aperte e chiuse due volte. A scena chiusa 0 tele e 0 contesti grafici; oggetti 3D 3531 dopo cinque scene e 3531 dopo dieci; memoria 38 MB e 38 MB. A pagina fresca (prima di ogni modello) si parte da 23 MB: la differenza sono i modelli in cache. React trattiene l'ultima scena chiusa di ciascun componente, vuota.
- Viso (parte G): per tre club stesso ritratto alla firma, a tavola e nello spogliatoio.
- Costo: 80-95 chiamate nel quadro più largo (95 solo nel club grande in trattoria).
- Guardiano `presidente-2588`: verde 7/7, rosso cade. Verdi anche: presidente-club-2620, career-critical, test:logic, tripath-chokepoint, mappa-unica, design-system, save-compat, eta-352, mister-2263. spalle-146 rifatto sul terzo pezzo: verde.
- Gomiti: vedi terzo pezzo.

## Terzo pezzo (giro 2592): prova in carriera
Sonda `misura-carriere-2588.mjs`: settimana per settimana con gli handler veri del gioco (partite simulate, non giocate in 3D), due stagioni per carriera, club da 53 a 84.
- Uscite: da 2 a 5 scene in due stagioni (Natale ogni anno, conforto solo nei momenti neri, grazie solo a obiettivo raggiunto e senza titolo).
- Insieme ad altro: nessuna scena o finestra aperta sopra o insieme alla scena del presidente. Due volte l'invito nella Home era coperto dalla festa del titolo della stagione prima, che la sonda non aveva chiuso: chiusa quella, l'invito c'è.
- Due carriere giocate anche con la regia comune delle scene (ramo rk7pxs, giro 2593) unita: stesso esito.
- Posto, punti, vittorie e serie citati nelle frasi confrontati col ricalcolo da calendario e classifica: uguali.
- Corretto: tono legato all'obiettivo di agosto (`n_sotto` sotto le attese, `n_sopra` sopra); la coppa di club vinta in stagione nominata nel grazie (`g_coppa`); conforto mai a meno di cinque settimane dal brindisi, né a chi è molto sopra l'obiettivo (usciva a una squadra seconda); «all'11°» invece di «al 11°»; tolta la promessa sul mister che resta; frasi diverse anche a parità di nome del giocatore; sopra la frase solo «Il presidente».
- Brindisi: presidente e mister col gomito 13-14 cm sotto la spalla e 5 cm fuori (prima circa 5 cm sotto). Tetto nel guardiano, parte B: almeno 12 sotto, al massimo 12 fuori.
- Non visto uscire da solo in carriera: il grazie con la coppa vinta (provato nel guardiano).
- Verdi: presidente-2588, mappa-unica, test:logic, design-system, eta-352, presidente-club-2620, save-compat, career-critical, spalle-146. Non girati: gate completo, partita-vera.

## Quarto pezzo (25/12, seguito del giro 2592): la mano del presidente non salta piu'

Segnalato dal thread delle braccia, misurato con `fluida-2588.mjs` (orologio finto a 1/30 s, scatto = 5 cm piu' dei passi vicini).

- **A tavola**: la mano sinistra del presidente faceva 20 cm in un fotogramma quando comincia a parlare e 10 cm quando finisce. La regola delle braccia a riposo si spegneva di colpo: ora esce ed entra in rampa (0,6 s). Zero scatti.
- **Nello spogliatoio**: 13-18 cm nelle due mani all'inizio del discorso, circa una volta su nove (5 su 54). Quando la clip d'attesa sta ferma il mixer non riscrive le spalle: restavano gia' corrette dalla regola 146 mentre le braccia ripartivano dalla base. `CAPO2592` rimette ogni fotogramma la posa della clip a chi parla. 45 ripetizioni dopo la correzione: passo massimo 4,6 cm, nessuno scatto. Vale anche per il capitano che parla dopo una sconfitta (stesso codice).
- Guardiano: parte H di `presidente-2588`. Lo scatto dello spogliatoio era raro: una corsa sola verde non lo esclude, la prova sono le 45 ripetizioni.
- La parte F contava la tela dopo la pulizia della memoria, quando lo spogliatoio poteva essere gia' finito da solo: ora la conta per prima.
