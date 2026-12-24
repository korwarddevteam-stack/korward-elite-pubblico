# Giro 1708 · PO-1935 — Sul gol subito si vede il pallone che entra

Voce nuova: sul gol subito la camera gira attorno all'eroe battuto e mostra il pallone che entra nella nostra porta.

**Difetto** (segnalato dal thread «Rendere credibili dribbling, passaggi e cross» su «Cross avversario in area! Allontana!»). Censite le 10 scene
difensive che possono finire in gol (33, 36, 44, 45, 132, 133, 134, 136, 138, 157), partita a passo fisso, corpi accesi, 412 px. In 9 il pallone è
entrato: in 5 pallone e porta non erano mai nel quadro, in 1 il pallone si vedeva per un quarto del tempo e la porta mai, in 3 si vedevano in parte.
Al giocatore restava il prato vuoto col cartello «Gol subito».

**Causa.** La camera delle scene difensive sta fra la porta e l'eroe e guarda verso il campo; il soggetto resta l'eroe (7.482), quindi il pallone le passa sotto.

**Correzione** (`src/12`, rosso `__CPM_NO_G1708`). Quando il pallone parte verso la nostra porta la camera gira attorno all'eroe, senza stacchi (3,4-5,6 rad
al secondo, scelti da quanto manca al gol), e si ferma alle sue spalle con la porta davanti. Il quadro eroe · pallone · pali lo chiude il blocco del giro 1703.
Prima che il pallone parta non cambia niente: la camera non anticipa il gol. Nessuna attesa in più, nessun oggetto o materiale nuovo.

**Misure** (dall'ingresso in rete a 1,5 s dopo, scene 44, 33, 133, 134): pallone e pali nel quadro 100% (prima 0%), eroe 98-100%, passo di camera massimo 1,5 u.

**Guardiano** `npm run gol-subito-1708` (~45 s, verde + rosso). `film-1700.mjs` accetta ora `CPM_GI` (scene forzate a passo fisso) e scrive `scene.json`.

**Non misurato**: fluidità su un telefono vero (il banco non ha scheda grafica).

## Controlli vicini
- Verdi: `volo-1703`, `mappa-unica`, `test:logic`, `scena3d-96` (solo telefono, gi44 e gi33 sbagliate).
- `hero-in-frame` instabile su gi133 (intervento RIUSCITO, non gol subito): rosso due volte su due col giro acceso (36% e 35%, soglia 35), verde una volta su una col giro spento (19%). Sette passate alternate per braccio: acceso 11-49% (mediana 43), spento 14-46% (mediana 34); in tutte la camera di questo giro ha peso 0, cioe' non interviene. La soglia non e' stata toccata.
- Non girati: gate completo, camera-241, camera-nero-792. Fluidita' su scheda grafica vera non misurabile qui.
