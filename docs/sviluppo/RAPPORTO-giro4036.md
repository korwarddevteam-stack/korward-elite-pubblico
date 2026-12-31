# Giro 4036 · PO-4263 — Alla serata di presentazione tornano i tifosi della partita

Antonio 31/12: «Nella serata di presentazione ci sono due bug evidenti. I tifosi non sono le sagome come nella partita, già te l'avevo segnalato» (il secondo, il braccio sinistro, e' di un altro giro).

**Causa (riprodotta sul percorso vero).** La correzione del giro 3907 c'era e funzionava solo aprendo la schermata da sola, come faceva il suo controllo. In carriera la serata si prepara di nascosto nella Home (giro 3442) e li' il velo ferma quasi tutti i disegni (3441, 3498). La prova della folla, al terzo giro, leggeva quindi una tela pulita: zero punti per i corpi 3D, per le sagome e per la folla intera, e lo stadio si rifaceva coi tifosi dipinti. Vale per ogni telefono, non e' un limite della scheda grafica. Lo sfondo della tela non e' nero puro, percio' neppure il controllo «lettura rotta» se ne accorgeva.

**Correzione** (src/16, rosso `__CPM_NO_G4036`)
- La prova aspetta che la scena nascosta sia pronta (o aperta) e disegna senza passare dal velo; si fa prima del tocco.
- Un quadro tutto di un colore vuol dire «non si e' disegnato», non «la folla non si vede»: la folla resta.

**Misure** (Manchester Rovers, 72.476 spettatori scritti): prima 0 tifosi della partita, dipinti; dopo 22.913, spalti occupati al 96%. Dal tocco alla serata: 0,38-0,44 s prima, 0,54-0,60 s dopo (banco senza scheda grafica, densita' 2: e' il disegno dei tifosi veri).

**Guardiano** `npm run tifosi-serata-4036` (e `:rosso`): Home → «Vivi la settimana» → passi d'apertura → «Vai allo stadio».

**Controlli.** Verdi: tifosi-serata-4036 (e rosso), tifosi-3907, presentazione-1313, presentazione-1758, presentazione-225 (verde alla seconda corsa: la prima un viso a 12,7 contro 12, poi 5,9; ripiego verde), parete-3925, serata-314, pronta-3442, pronta-3466, pronta-3693, design-system, mappa-unica. Rosso gia' prima: presentazione-3773 (463 disegni contro 384 sul tema «droni», numeri uguali senza questo giro). Non girati: catena completa, telefono vero.
