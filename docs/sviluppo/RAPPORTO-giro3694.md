# Giro 3694 · PO-3921 · la riunione della coppa si prepara mentre leggi la verifica del mister

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Misura.** Robot censo-3559 (CPU x2) su due carriere, fine prestito e offerta di mercato: riunione tecnica prima degli ottavi di coppa aperta fredda, 4,16-4,44 s e 3,94-4,19 s.

**Causa.** «Vai al prossimo momento» arriva alla settimana 8, che ha campionato e coppa. La prima gara della settimana è il campionato, senza riunione: per 15-24 s, col colloquio del mese aperto, non si preparava niente. Chiuso il colloquio il salto simula il campionato, si ferma sulla coppa e il giocatore tocca «Gioca» subito.

**Correzione.** src/18, `riu3504`: durante il salto, se la prima gara non ha riunione, si guarda la gara di coppa della stessa settimana. Stessa chiave e stessa firma della sala vera. Rosso `window.__CPM_NO_G3694`.

**Guardiano.** `npm run pronta-3694`: sala pronta col colloquio aperto (7,9 s), da «Gioca» alla sala 0,11 s.

**Visto e lasciato.** Con un impegno di settimana in arrivo la sala stampa pronta cede il posto e l'intervista si apre in 3,6 s (una volta, robot). I posti sono due: tenere lei vuol dire rimontare l'ufficio del mister, con la stessa attesa.

**Non misurato.** Telefono vero. Non girati: gate completo, partita-vera, mappa intera.
