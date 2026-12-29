# Giro 3585 · nella guida iniziale solo la musica, in campo nessuna musica

Antonio, 29/12/2026, dal PC sulla 810: «suono inutile in questa schermata, deve rimanere solo la musica di sottofondo» (17:20 UTC, benvenuto dei cronisti), «togli il sonoro da questa schermata» (17:26, vigilia del primo provino), «anche da questa» (17:26, formazioni dei provini), «la musica in campo deve sparire» e «solo nelle schermate iniziali...» (17:27, ingresso in campo del provino).

- Voce nuova: PO-3812 (giro 3585) solo musica nelle schermate iniziali, nessuna musica in campo

## Cause trovate
- Vigilia e formazioni del provino: la partita si apre gia' li', quindi partiva il pubblico dello stadio.
- Musica in campo: un errore. Dalla creazione si passa dritti alla vigilia; la partita si apriva PRIMA che all'audio arrivasse il cambio di schermata, e la musica del menu ripartiva sotto tutta la partita. Riprodotto (braccio rosso).
- Benvenuto dei cronisti: rifacendo il percorso pulito il gioco non avvia altri suoni oltre alla musica. Boato e applausi dell'intro durano fino a 4,6 s e restano in coda dopo la chiusura: e' l'ipotesi piu' probabile, non confermata.

## Cosa cambia (rosso `__CPM_NO_G3585`, guardiano `guida-3585`)
- Menu, benvenuto, creazione, vigilia e formazioni dei tre provini, esito, offerte e arrivo nel club: ogni canale che non e' musica sta a zero, qualunque suono parta. L'arrivo nel club tiene la sigla (prima c'era solo il brusio).
- All'ingresso in campo la musica si spegne in dissolvenza e parte il pubblico.
- La prova del volume nelle opzioni si sente ancora. Il video intro non passa da qui (giro 2997, altro thread).

## Musiche che restano, da far decidere ad Antonio
- Inno all'ingresso in campo: finali, Nazionale, coppe europee. Mai in campionato normale, derby e provini.
- Fuori dal campo: brano di vigilia prima delle partite che contano, brano dopo il fischio finale (vittoria o sconfitta), festa nello spogliatoio, premiazioni.
- La sigla suona anche nel menu principale quando si riapre il gioco; nella Home della carriera no, li' c'e' solo lo stadio lontano.
- Le formazioni delle partite normali hanno lo stesso pubblico, ovattato: non toccate.

## Prove
Verdi: guida-3585 14/14, sigla-3584, volumi-3517, premio-3521, primi-passi-3000, tamburi-2693, musica-avvio-430, scene-3513, mappa-unica, test:logic.
`scene-3513` e `regia-3493` misuravano gli ambienti stando nel menu, ora muto: li misurano nella schermata di caricamento.
Rossi anche senza questo giro: `regia-3493` riga C2 del braccio rosso; `temi-2696` riga «impegno fuori dal campo».
Non giudicato: `audio-172`, non finito in 8 minuti in locale. Non girati: gate completo, partita-vera, career-critical. Mai provato su un telefono vero.
