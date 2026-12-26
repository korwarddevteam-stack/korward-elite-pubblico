# Giro 3081 · PO-3308 — il pubblico cambia forma mentre si vede il campo 2D, non dentro un'azione

Antonio 26/12 17:21: «spingi sulle ottimizzazioni».

**Difetto misurato** (robot a tocchi veri, senza ?cpmtest=1, grafica software): sui telefoni lenti la folla passa da corpi 3D a sagome (giro 499) appena due finestre
di 5 s stanno sotto 22 fps. Succedeva a metà della prima azione: atlante disegnato, due trame 2048x512 e un programma nuovi in un fotogramma solo, 0,61-0,64 s di fermo,
e tutto il pubblico cambiava aspetto davanti agli occhi. Capita una volta per telefono (la scelta si ricorda) e di nuovo quando il giro 3043 fa riprovare i corpi 3D.

**Correzione** (src/12 `_sagome3081`, src/11 `trame3081`), rosso `__CPM_NO_G3081`, testimone `__CPM_W3081`:
- dentro l'azione si decide e si ricorda soltanto; il cambio avviene al campo 2D, un pezzo ogni 80 ms (corpi, due trame, programma avviato senza aspettarlo, primo disegno in un angolo 4x4 coperto);
- telefono molto lento (sotto 13 fps per almeno 2 s dopo la prima finestra): si decide al primo 2D, e la prima azione parte già leggera;
- se il 2D non torna entro 45 s di scena 3D (rigori, premiazione) si cambia lì, come prima;
- le sagome nate a partita iniziata prendono la luce dello stadio (giro 1676) come quelle nate all'inizio.

| percorso vero | prima | dopo (3 prove) |
|---|---|---|
| fermo a metà della prima azione | 640 · 611 · 613 ms | nessuno: max 118 · 159 · 198 ms dopo i primi 3 s |
| fotogramma mediano, primi 5 s della prima azione (1 prova prima) | 108 ms | 65 · 69 · 67 ms |
| fotogramma d'apertura | 565 · 705 · 573 ms | 358 · 809 · 606 ms |

**Costo**: un singolo fotogramma di 0,2-0,3 s nel campo 2D, una volta sola (nel caso senza cambio anticipato 0,4 s).

**Limite**: grafica software; quanto si guadagna su un telefono vero non è confermato. Su un telefono sopra 22 fps non cambia niente.

**Controlli**: folla-2d-3081 (verde, presto, rosso), folla-499 (verde e due rossi; ora prova il ripiego dentro la scena con `__CPM_TETTO3081`), qualita-3043 (girato prima dell'ultimo ritocco sulla luce),
test:logic, mappa-unica, check-src. Non girati: gate completo, partita-vera, career-critical.
