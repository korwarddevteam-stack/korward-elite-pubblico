# Giro 3776 · PO-4003 — un impegno fuori dal campo in attesa non rallenta più firma, visite e arrivo

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Trovato dal robot (carriera vera, 4 GB dichiarati, processore a metà). Toccato un impegno (reparto pediatrico, scuola, spot) e arrivata un'offerta, la scena dell'impegno non può aprirsi finché la finestra è su, ma restava segnata come «scelta al tocco» (giro 3578): per 26 s nessun'altra scena si montava. Firma, visite e presentazione si aprivano fredde: 4,2 + 5,3 + 3,9 s. In più l'impegno si apriva sotto la presentazione al club nuovo, dove non si vede e il suo tempo corre, e dopo un cambio di club la copia pronta non valeva più.

**Correzione.** src/16: `_strada3776` (firma, visite sotto la firma, arrivo al club) non si ferma davanti al segno di scelta o impegno; l'impegno cede il posto e aspetta in fila. src/18: l'impegno non si apre sotto l'arrivo; quando tocca a lui si rimonta col giocatore di adesso e poi si apre. Rosso `window.__CPM_NO_G3776`.

**Misure (banco, CPU x2, due browser insieme, rosso → ora).** Firma 7,40 → 0,39 s; visite 6,44 → 0,70 s; impegno rimandato 4,48 → 0,30 s. L'arrivo al club si salta troppo in fretta sul banco per giudicarlo: 3,14 → 2,13 s, e 2,65 s senza nessun impegno. Telefono vero non misurato.

**Guardiano.** `npm run impegno-firma-3776` (pronta-3562.mjs con CPM_CASO=impegno), verde e rosso.

**Prove.** Verdi: impegno-firma-3776, pronta-3562, posto-scelto-3578, pronta-3437, firma-cessione-3679, fila-3559 (tutti col loro rosso), pronta-3563, pronta-3548, pronta-3629, una-alla-volta-3598, design-system, test:logic, mappa-unica. Non girati: gate, partita-vera, sentinelle, career-critical (li fa il treno).
