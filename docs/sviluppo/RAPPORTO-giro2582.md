# Giro 2582 · PO-2809 · L'accademia negli anni

**Che cosa si vede.** Stesso ambiente dell'accademia (livello che si possiede), due momenti: il ragazzino esce di corsa dai cancelli; stacco, e dallo stesso punto arriva lui cresciuto,
in tuta della prima squadra, l'eroe accanto e due piccoli che applaudono. Il bambino prende pelle e capelli dalla figurina dell'adulto. 7,8 secondi, si salta. Resta una riga nel diario e +3 di morale.

**Quando esce** (`vivaio2582`, src/16): professionista con un club, non infortunato, settimane 3-34, accademia di almeno 3 stagioni, un ragazzo vero del registro `academy24.grads` con voto da 70
(la stessa soglia di «pronto per una prima squadra») uscito in una stagione passata. Il migliore. Una volta in carriera, dal registro delle scene (`gente.vivaio`): settimana piena = ci riprova la dopo.

**Perché una scena nuova.** Fra i 32 eventi rari (ramo rk7pxs) nessuno legge `academy24`; `wi_raro_scuola` parla del bambino della scuola calcio visitata, con un altro innesco.

**Limite dichiarato.** La rosa è una funzione di club e stagione: il ragazzo NON entra nella rosa. Il testo dice solo quello che succede («oggi si allena con te»).

**I ragazzi sorridono** (`riso2582`): nota del thread delle braccia sulle scene dell'accademia. La bocca del modello sta a y 136,6 con gli angoli a 2,3 dal centro (misurato sui vertici). Solo accademia e questa scena;
le altre scene coi bambini non cambiano.

**Misure.** Polsi al massimo 28° (5 persone, un istante per figura). Memoria: 33 aperture, 33 chiusure, 22,7 · 22,4 · 22,4 MB, 1202 oggetti fermi. 68 chiamate di disegno.
**Verdi:** gente-2580 (verde e rosso), memoria-2576, staff-2576, prova-2579, scelte-2569, regia-2593, mappa-unica, design-system, save-compat, career-critical, test:logic, check-src.
**Non girati:** gate completo, partita-vera, telefono vero. **Difetto piccolo rimasto:** da vicinissimo, un puntino di pelle sulla manica del ragazzino che corre.
**Rosso:** `window.__CPM_NO_G2582`. Nessun campo obbligatorio nel salvataggio.

**Ritocco dopo il secondo occhio** (via libera delle braccia lungo tutta la scena, livelli 1-3, su a4a42aea): il ragazzo rallenta nell'ultimo mezzo secondo invece di fermarsi in un fotogramma, e il passo si accorcia insieme. Rigirato gente-2580 (verde) e check-src; gli altri controlli sono di prima del ritocco.
