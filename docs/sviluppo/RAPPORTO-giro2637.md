# Giro 2637: passaggio intercettato, la camera non resta sul prato

Voce nuova (PO-2864): quando l'avversario intercetta il passaggio o l'avanzata dell'eroe, la camera torna subito su di lui.

- **Sintomo** (partita vera seme 169, highlight 2, «Avanza col pallone e conserva»): persa la palla, la camera la inseguiva; l'eroe finiva in un angolo in alto e il resto dello schermo era prato, fino al finale.
- **Causa**: il finale sull'eroe aspettava sempre 0,6 s; la partenza immediata (giri 2118, 2494, 2491) valeva solo per tiri murati, punizioni e duelli persi.
- **Correzione**: src/12, blocco del finale: vale anche per esito «intercepted» in attacco, solo se la testa dell'eroe e' sopra 0,33 del quadro disegnato.
- **Misura** (banco gi108, azione 0): fotogrammi con l'eroe in cima 24 -> 6 (3 corse su 3). Censimento di 40 azioni intercettate: il difetto compare in 3-5; nelle altre nulla cambia.
- **Limite**: il primo istante, mentre il pallone vola ancora, resta com'era (gi42, gi60).
- **Guardiano**: `npm run intercetto-prato-2637`; rosso `__CPM_NO_G2637`.
- **Provate e scartate** nello stesso giro: finale dopo l'avversario che ti salta (camera piu' vicina) e scelta del lato con meno corpi davanti: nessun guadagno stabile.
- Non girato: gate completo (lo fa il treno).
- Riparate due prove vecchie: `murata-2118` e `respinto-prato-2369` avevano il braccio rosso ballerino (la 2369 cadeva gia' senza questo giro). Ora misurano quando parte il finale: 18-19 fotogrammi di differenza in 3 corse su 3.
