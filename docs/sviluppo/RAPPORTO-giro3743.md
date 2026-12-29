# Giro 3743 · PO-3970: «Il mister ti cerca» trova l'ufficio pronto

**Trovato** dal robot nella carriera con la Nazionale: il colloquio che esce a caso quando avanzi la settimana si apriva con l'ufficio ancora da montare, 0,95 + 2,8 s.

**Causa.** Il colloquio compariva 0,9 s dopo l'avanzamento. L'ufficio si prepara in anticipo solo per la verifica trimestrale e durante «Vai al prossimo momento».

**Correzione** (src/18). La chiamata aspetta: l'ufficio si monta dietro la Home, che resta usabile, e il colloquio si apre quando è pronto, al massimo dopo 20 s. Mai sopra una scena o una domanda aperta. Se intanto giochi, arriva al ritorno (prima, con la partita in arrivo, andava perso). Durante «Vai al prossimo momento» si apre subito, com'era. I sorteggi non cambiano. Rosso `__CPM_NO_G3743`.

**Guardiano** `npm run mister-cerca-3743`, processore a metà: dal colloquio che compare alla scena visibile, prima 6,3 s, dopo 0,4 s; il colloquio arriva 8,5 s dopo la chiamata, con la Home senza velo. (Le due misure sono state prese col banco carico.)

**Limite.** Chi ricarica la pagina in quei secondi perde il colloquio, come prima se la finestra era aperta. Telefono vero non misurato.

**Verdi:** pronta-3492, offerta-249, ufficio-862, zona-ufficio-3714, salto-1100, momento-165, sala-chiave-3742, una-alla-volta-3598, pronta-3437 (braccio verde), pronta-3466, design-system, test:logic, mappa-unica.
