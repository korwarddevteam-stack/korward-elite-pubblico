# Giro 2789 · PO-3016 — La riunione tecnica in 3D prima delle partite importanti

**Richiesta (Antonio, 25/12 21:30):** «Prima delle partite importanti, anziché le semplici indicazioni del mister prepartita, prepariamo una sorta di scena 3D per prepararla, dove il mister, i preparatori, lo staff ci raccontano un po' quali sono i punti forti e i punti deboli di ogni squadra e come affrontarli.»

## Cosa vede il giocatore
Sala video del club (tre livelli secondo il prestigio) o sala dell'albergo in trasferta, squadra seduta, schermo con il campo. Quattro momenti: chi abbiamo davanti (mister), punti forti (vice o preparatore atletico), punti deboli (analista o preparatore dei portieri), come affrontarli (mister, col compito o la sfida). Avanti da sola o col tasto; l'ultimo momento aspetta; «Salta» sempre a vista (se c'è un compito porta lì).

## Quando
Da professionista, col club, una volta per partita (`motivo2789`): derby, scontro al vertice o salvezza, big match (peso >= 6), Coppa Nazionale, eliminazione diretta in Europa. Il big match di campionato la fa a inizio settimana al posto del mister a bordo campo (giro 876, stesso compito); le altre al tasto «Gioca», al posto del discorso del mister (che resta solo se deve ricordare una promessa). Le altre partite tengono le indicazioni di prima.

## Cosa è vero
Profilo da `oppMatchProfile` (lo stesso che usa la partita), modulo, classifica, gol e uomo chiave dalla rosa del gioco. Nessun vantaggio nuovo: chi ascolta fino in fondo ha «studiato l'avversario» (PO-392), come chi apre l'analisi. La scheda prepartita non ripete punti forti e deboli.

## Codice
`src/16` in fondo (`motivo2789`, `dati2789`, `quadro2789`, `AMB2576.riunione`, `Riunione2789`), agganci in `src/18` (`startMatch`, arrivo in settimana), `src/15` e `src/13` (scheda). Campo facoltativo `player.riunione2789`, nessun cambio di SAVE_VERSION. Regia: `variante2593`/`segna2593` id `riunione`.
Rosso `__CPM_NO_G2789`. Sul banco accesa solo con `__CPM_R2789`.

## Misure
- Pelle a schermo contro la figurina, 5 carnagioni (`pelle-2576.mjs riunione,riunionem`): eroe seduto 10,7 → 2,8 dopo la luce dello schermo; mister 7,3 (soglia 9).
- Discorsi diversi: 10 in 12 settimane contro lo stesso avversario.
- Tasti dentro lo schermo a 360x740, 360x760 col testo al 200% e 412x915.

## Controlli
Nuovo `npm run riunione-2789` (verde e rosso nello stesso giro), nelle righe della MAPPA di src/15, 16, 18. `memoria-2576` ora apre anche la riunione. Sonda foto: `foto-2789.mjs`.
Esiti sul banco. Verdi sul build finale: riunione-2789, bordocampo-876, estate-2692, coppa-nazioni, check-src, audit-copyright (0). Verdi prima dell'aggiunta della Nazionale (giro 2790) e non rifatti dopo: staff-2576, regia-2593, piano-381, studio-392, compito-965, memoria-2576, design-system, career-critical, test:logic, save-compat, typing-shortcuts, mappa-unica, tripath.
Non girati: gate 191 scene, partita-vera, sentinelle (al treno).

## Giro 2790 · PO-3017 — La riunione della Nazionale
Ottavi, quarti, semifinale e finale di Europeo e Mondiale: sala dell'albergo, commissario tecnico (`ctDiNazione`), compagni di Nazionale, una volta per gara (`naz2790`, aggancio in `startEuroMondialeMatch`). Rosso `__CPM_NO_G2790`, bracci N e NR dello stesso guardiano. Il braccio N ha trovato un difetto della prima stesura, corretto: i compagni seduti non avevano i nomi della rosa.

## Giro 2791 · PO-3018 — Chi parla muove la bocca, e i ritocchi visti da vicino
- **Bocca ferma.** Chi parlava muoveva solo braccio e testa. Ora labbro inferiore e mento scendono a sillabe per la durata del testo (`bocca2791`, `voce2791`); gli altri stanno a bocca chiusa.
- **Mister e vice con lo stesso volto.** Pescavano dallo stesso gruppo di ritratti. `facce2791` passa al volto successivo; su 40 riunioni i tre dello staff sono sempre diversi.
- **Piedi dei seduti.** Le suole stavano da 26 mm sotto a 12 mm sopra il pavimento; ora entro 6 mm (`suole2791`).
- **Inquadratura.** Nel terzo momento chi parla era tagliato sul bordo: la camera arretra.
- **Uscita.** Nessuna scena, trama o materiale resta raggiungibile da `window`; tolta anche la maschera del test da sforzo di livello 3, che teneva viva la sua scena (`stato.bocca`).
Rosso `__CPM_NO_G2791`, bracci K e KR di `riunione-2789`. Verdi sul build finale: riunione-2789, memoria-2576, staff-2576, test:logic, design-system, check-src.
- **Dopo il controllo braccia.** Il preparatore che sta dietro al vice indicava col braccio teso davanti al suo viso (3 mm fra mano e corpo): ora indica col gomito piegato, 96 mm (soglia 80, braccio K). Schede dei seduti più basse di 3,3 cm e più strette di 4; plafoniere più vicine al centro, prima ne spuntava solo l'angolo. Rifatti dopo il ritocco: riunione-2789, memoria-2576, staff-2576.
