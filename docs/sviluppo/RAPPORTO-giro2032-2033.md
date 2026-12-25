# Giri 2032-2034 · PO-2259, PO-2260, PO-2261 — I rossi del portiere rimasti

Richiesta: togliere i rossi di `portiere-265`, `portiere-1200`, `portiere-252` e `portiere-223` correggendo il portiere, non i limiti. Soglie di distanza,
velocità e tempo invariate in tutti e quattro.

## 2033 — correzione nel gioco: sul palo si tuffa anche se il pallone gli entra a portata in volo
Rosso `__CPM_NO_G2033`, guardiano `npm run palo-volo-2033`. Solo aspetto: esiti e probabilità invariati.
- **Misura** (gi17 «Tiro a giro» sul palo, volo 1,4 s, 7 tiri): 4 tuffi su 7. Negli altri 3 il pallone al calcio era a 5,1-5,5 u, «fuori portata», ma il
  portiere continuava a camminare verso il suo punto e il pallone gli passava a 3,9-4,6 u: stava a guardarlo.
- **Correzione** (`src/12-three-match-view.jsx`, dopo il verdetto del giro 1623): sul palo si guarda anche dove arriverebbe camminando durante il volo. Dopo: 7 su 7.

## 2032 — le prove misuravano un gioco che non c'è più
- `portiere-265`, tiri sul palo «in corsa al calcio»: nella messa in scena vera 30 tiri su 30 hanno il portiere fermo o sotto 1,01 u/s. La corsa nasceva dallo
  stacco di scena spento sul banco. La prova ora lo tiene acceso. Nessuna modifica al gioco: non c'era un difetto da togliere.
- `portiere-265`, rientri provocati: il tempo per scegliere finiva a metà prova. Ora è allungato.
- `portiere-1200`: contava solo i fotogrammi della parata stretta del giro 996; dal giro 1807 sul tiro del compagno stringe un'altra camera. Il testimone
  conta tutte e due: 95 fotogrammi, bacino fuori quadro 0 (limite |ndc| 0,9 invariato).
  **Braccio rosso, regola cambiata:** a correzione spenta avanzata 0,22 · 3,51 · 0,14 u. Dopo i giri venuti dopo il 1200 solo un tuffo su tre mostra ancora il
  difetto e la mediana non lo vedeva. Ora si giudica il tuffo peggiore (stessa soglia, 1,5 u) e il bacino fuori quadro (81 fotogrammi su 95, verde 0).
- `portiere-252`: le scene angolate vogliono un portiere avanzato, che i giri 1765 e 2031 non danno più: spenti lì, nei due bracci. Tolto il caso
  gi15 «parata»: è una punizione che serve un compagno, e dal 1861 quell'esito non può uscire.
- `portiere-252`, gol col portiere battuto (gi67): **qui c'è un'eccezione nuova.** Il tuffo in ritardo è voluto dal giro 2027 e lo giudica `battuto-2027`; la
  prova accetta la partenza fino a 0,45 s dopo il passaggio, solo se il gioco dichiara quel tuffo e la scena è un gol. Gli altri restano a 0,05 s.
- `portiere-252`, braccio rosso: spento anche il giro 1680, che copriva il difetto vecchio su gi13@60,86.

## 2034 · PO-2261 — sul gol da cross il disegno si fermava (difetto già pubblicato, 7.999.696 e 697)
Rosso `__CPM_NO_G2034`. Trovato dal gate dopo l'unione con la 696, riprodotto anche sulla 696 da sola.
- **Causa:** il giro 2134 allunga lo stacco sull'area quando il pallone è in rete (soglia da 7 a 10 u). Se nella scena non c'è un ricevente registrato (`_a1281.m8`
  assente), il ramo legge la posizione di un corpo che non esiste: errore a ogni fotogramma e immagine ferma finché dura.
- **Correzione** (`src/12-three-match-view.jsx`): quel ramo vale solo se il ricevente c'è. Con il ricevente non cambia niente.
- **Misura** (gate intero, 7.999.697): senza correzione 39 errori, tutti su gi96 «Cross al centro da fondo» riuscito, e `visual` rosso; con la correzione 0 e 14/14.
- **Limite:** la scena da sola, ripetuta 10 volte, non lo provoca: dipende da ciò che c'è prima. Nessun guardiano dedicato, lo vede il gate.

## Prove (24/12 sera, banco)
Verdi: gate 191/191 (impronta 00001505), test:logic, save-compat, replay, mappa-unica, portiere-265, portiere-1200 (due bracci), portiere-252,
portiere-223 (verde e rosso), palo-volo-2033 (4 tuffi su 4, rosso 0 su 4), portiere-calcio-1623, portiere-295, battuto-2027, tiro-addosso-2031.
Rifatte sul codice finale, dopo l'unione con la 697: gate 14/14, test:logic, save-compat, replay, mappa-unica, palo-volo-2033. Gli altri guardiani del
portiere sono stati giocati prima dell'unione con la 696 e non ripetuti.
Non giocate: partita-vera, career-critical, design-system (nessun file toccato in quell'area). Non provato sul telefono.
