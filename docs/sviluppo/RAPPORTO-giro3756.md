# Giro 3756 · PO-3983 — con 2-3 GB, a campionato finito, cena del presidente e gala pronti insieme

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Trovato dal robot (carriera in prestito, 2 GB dichiarati, processore a metà): a campionato finito la Home ha insieme «Vai alla cena» e «Chiudi la stagione». Con poca memoria il posto per una scena in attesa è uno, lo teneva il gala, e la cena si apriva fredda: 6,49 s.

**Correzione (src/16).** `_cena3756`: solo per la coppia gala + cena del presidente i posti sono due anche con 2-3 GB. Le due scene stavano già vive insieme a cena aperta (giro 3689); in attesa dietro la Home sono le stesse due. Aperto il gala, la cena in attesa si smonta come prima. Nessun'altra coppia cambia. Rosso `window.__CPM_NO_G3756`.

**Misure (banco, CPU x2, 2 GB dichiarati).** Dal tocco alla cena visibile: 5,36 s col rosso, 0,63 s ora; chiusa la cena il gala è ancora pronto. La memoria non è stata misurata a parte. Telefono vero non misurato.

**Guardiano.** `npm run cena-poca-3756` (due-scene-3678.mjs con CPM_GB=2 CPM_CASO=due), verde e rosso.

**Scartati in questo giro.** Blocchi del pullman (quasi tutto scheda grafica simulata del banco); intervista lasciata a metà e riaperta (si prepara già dal menu, giro 3667: il robot toccava «Continua» subito); arrivo al club dopo «Accetta» (2,2-2,4 s: il robot accetta dopo pochi secondi, la scena si prepara mentre si legge).

**Prove.** Verdi (col loro rosso): cena-poca-3756, cena-gala-3689, cena-prima-3715, due-scene-3678, pronta-3676, seguito-meta-3688, fila-3559, poca-memoria-3658 (il braccio rosso è scaduto una volta a 60 s in coppia con un altro controllo, rifatto da solo: bene), design-system, test:logic, mappa-unica. Non girati: gate, partita-vera, sentinelle, career-critical (li fa il treno).
