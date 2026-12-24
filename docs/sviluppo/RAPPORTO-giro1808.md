# Giro 1808 — sul colpo del compagno la camera del cross è vicina

Voce nuova (PO-2035): Antonio 24/12 «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare».
Qui solo la camera; i gesti sono dell'altro lavoro.

**Causa.** La camera dei cross (giro 1281) restava alta e lontana anche sul colpo: compagno alto 0,12-0,13 del quadro.

**Cambio** (src/12, blocco 1281). Quando il pallone arriva la camera scende (8,5 → 4,2 u) e si avvicina (16 → 11 u);
lo sguardo tiene il compagno e un po' di porta; dopo una respinta il pallone ha l'ultima parola nel quadro.
Il compagno che ha colpito resta disegnato. Rosso `__CPM_NO_G1808`.

**Misure (412 px, corpi accesi).** Altezza del compagno: gi16 0,119 → 0,166; gi17 0,119 → 0,165; gi46 0,134 → 0,261.
Partita vera (`cross-area-1281`): pallone nel quadro 96,9%, compagno 100%.
La prima stesura perdeva il pallone dopo la respinta (69% e 88%): corretta prima della consegna.

**Controlli.** `npm run cross-vicino-1808` (verde + rosso) due volte; `cross-area-1281`, `cross-finale-1802`, `compagno-1807`,
`test:logic`, `mappa-unica` verdi. Il palo si giudica solo su gi16 e gi17: su gi46 le posizioni di partenza cambiano fra
una corsa e l'altra. Fluidità su scheda grafica vera: non misurabile qui.
