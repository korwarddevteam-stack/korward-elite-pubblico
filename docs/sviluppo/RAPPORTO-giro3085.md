# Giro 3085 · PO-3312 — due controlli riparati e misure delle partite di fila (niente codice di gioco)

**scatto-1591** non dava giudizio (0 cambi di gesto): fra il calcio e il disappunto il nome del gesto ora resta vuoto per un fotogramma, mentre il
vecchio e' ancora in corsa a peso 0,77. La sonda pretendeva il nome nel fotogramma prima; ora conta il peso del vecchio. Soglie invariate.
Misurato: 5 cambi per braccio (prima 0); verde picco 1,09 e 1024 gradi/s, rosso 3,34 e 1850.

**memoria-2483**: la maniglia del tasto toccato si libera a fine tocco. Tenuta, era la sonda stessa a lasciare vive le schermate chiuse.

**Sei partite di carriera di fila** (tocchi veri, raccolta forzata, Home a scena chiusa): 134 · 168 · 153 · 161 · 173 · 162 MB, nessuna scena viva.
La memoria non cresce oltre la seconda partita. Nell'istantanea dopo la sesta i nodi staccati erano quasi tutti le Home chiuse del giro 3084
(misura fatta prima di quella correzione).

**Una partita intera col processore quattro volte piu' lento** (profilo dall'ingresso alla Home): dal calcio d'inizio in poi i fermi oltre 0,45 s sono
due, il primo disegno del campo 2D (0,87 s, meta' grafica software del banco) e l'apertura della prima azione (0,54 s). I piu' lunghi (1,4-4 s) sono
tutti prima del calcio d'inizio (montaggio della scena, maglie, gesti, panchina): fuori dall'ambito di questo lavoro. Nelle azioni il costo per fotogramma e' sparso:
disegno ~20% del tempo, animazione dei corpi 9-12%, volti in preparazione fino all'8%; il resto sotto il 4% a voce, piu' la grafica software del banco (~45%).

**Non girati:** gate completo, partita-vera (nessun file di gioco toccato).
