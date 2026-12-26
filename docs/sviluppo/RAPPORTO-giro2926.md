# Giro 2926 · PO-3153 — Gli abiti hanno anche la schiena

**Cosa vede il giocatore.** In infermeria il medico di lato e di spalle ha un camice vero: colletto rovesciato, sprone sulle spalle, cintura coi due bottoni, piega e cuciture che scendono fino all'orlo doppio della falda. Stessa cura per la schiena della giacca e della polo.

**Causa.** Camice, polo e giacca (`strati1902`, src/12) erano disegnati solo davanti; dietro c'era un rettangolo al posto del colletto. La falda (`_falda2053`, src/16) era a tinta unita.

**Puntini scuri sulla falda.** Quattro prove (materiale semplice, una faccia sola, senza ombre, senza pantaloni): spariscono solo senza pantaloni, che bucavano la stoffa. `_sotto2926` toglie dall'elenco i triangoli tutti coperti dalla falda (708 sul corpo di prova); quelli visibili dall'apertura davanti restano.

**Dove.** `_schiena2926` (src/12), `_tramaFalda2926` e `_sotto2926` (src/16). Interruttore `__CPM_NO_G2926`.

**Misura** (`npm run schiena-abiti-2926`, ~20 s; punti di disegno letti di spalle, minimo 60 per fascia): camice collo 0 → 618, sprone 0 → 722, vita 0 → 1112, orlo 0 → 258; polo sprone 0 → 723; giacca schiena 0 → 1182; falda 0 → 638. Il rosso cade su tutti e quattro.
Il conto dei puntini sulla falda e' 0 in tutti e due i bracci: sul banco non si ripresentano, quindi la loro scomparsa e' vista sulla foto della scena, mentre il controllo giudica i triangoli tolti.

**Provati e verdi.** mappa-unica, camice-2717, camice-polo-2891, giacca-risvolti-2890, giubbotto-felpa-2892, giacca-chiusura-2857, cuciture-abiti-2856, giubbotto-cucitura-2854, pieghe-maniche-2860, maniche-2014, abito-573, abito-581, capelli-medico-2853, infermeria-1018/1029/1183/1753, infermeria-pelle-2506, persone-1902 (autografi, firma, infermeria, fisio, ospedale). programmi-2194 rosso come prima (64 contro 68).
**Non girati:** gate completo, partita-vera, sentinelle.
