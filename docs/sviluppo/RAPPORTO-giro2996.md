# Giro 2996 · PO-3223 · La copertina come schermata di apertura

**Richiesta.** Antonio, 28/12 00:06: «si» alla domanda «La copertina col Goldwald è pronta… Ti piace, e la vuoi anche come schermata di
apertura del gioco?».

## Cosa si vede
- Mentre il gioco si carica: la copertina a tutto schermo, il logo vero (Korward col pallone, «Elite» in corsivo) in alto, «Carriera da
  calciatore», barra e messaggio in basso. Sul PC e col telefono girato: la versione orizzontale, col logo a sinistra.
- È la schermata di caricamento di prima (`#ld` in `src/00-head.html`) ridisegnata: stessa durata, stesso avviso di rete lenta.
- L'immagine non si sovrappone al filmato del giro 2995: quello parte dopo la creazione del calciatore e resta com'è.

## Come è fatto
- Anteprima di 286 byte dentro la pagina (si vede al primo disegno), poi AVIF 48 KB (telefono) o 55 KB (PC); WebP di riserva.
- Nome con l'impronta del contenuto: `sw.js` la prende dalla memoria senza rete, anche dopo un aggiornamento. Si rifà con
  `tools/copertina-2996.py`.
- Fino a 9:20 giocatore e pallone restano interi; sugli schermi più lunghi si allunga il cielo. Zone sicure con `env(safe-area-inset-*)`.
- Ritirata: `window.__CPM_NO_G2996` oppure `?copertina=0`.

## Difetto trovato e corretto: i caratteri del sito
Dal giro 3040 (versione 759) `build-dist.mjs --web` scriveva `format('woff2')` due volte: regola non valida, il browser buttava via tutti
e sette i caratteri. Verificato sul sito il 28/12 (doppio `format` nella pagina pubblicata) e sulla build della 780 (`document.fonts`
vuoto). Online tutto il gioco usava il carattere del telefono e «Elite» non era in corsivo. `caratteri-3040` non lo vedeva perché
`document.fonts.check()` risponde vero per un carattere non dichiarato: ora pretende che la dichiarazione esista.
Rosso: `CPM_ROSSO_2996=1` nella build.

KWScript ridotto alle lettere di «Elite», l'unica parola che lo usa: 42 → 4 KB. Ripaga quasi tutta la copertina.

## Avvio, prima e dopo
Sito della 780 contro questo, quattro giri alternati, 400 KB/s, 150 ms, processore rallentato 4 volte, telefono vergine.

| | prima | dopo |
|---|---|---|
| Home, prima apertura | 4,0 · 4,1 · 4,1 · 4,1 s | 4,0 · 4,0 · 4,1 · 4,1 s |
| Home, riaperture | 0,6-0,8 s | 0,6-0,8 s |
| Dati fino alla Home | 1,24 MB | 1,26 MB |
| Primo disegno (con l'anteprima) | 0,36-0,39 s | 0,38-0,40 s |
| Copertina nitida | no | circa 1,1 s |

## Controlli
- Nuovo `copertina-2996` (verde + rosso): file e impronte, dimensioni, zone sicure con tacca simulata a 360, 384 e 412 px e sul PC,
  volto e pallone liberi, gioco che parte anche se l'immagine non arriva mai.
- Verdi: tema-unico, design-system, mappa-unica, deploy-326, via-poc-338, test:logic, save-compat, typing-shortcuts, caratteri-3040,
  avvio-1572, avvio-233, avvio-1070, avvio-diviso-3039, carriera-dopo-3171, eventi-dopo-3173, sw-cache-120, sw-modelli-1417,
  aggiornamento-3042, suoni-3041, icone-3038, web-237, primo-avvio-401, career-critical, griglia-mobile, apertura-2995 (aggiornato: la
  copertina sta nella stessa cartella del filmato).
- `twa-120` rosso, identico sulla 780 senza questo giro: nel braccio «app» la carriera non si apre e tre controlli restano non giudicati.
- Non girati: gate completo e partita-vera (nessuna riga di partita toccata). Non provato su un telefono vero.
