# Giro 981 (PO-1068): l'accademia conta nel patrimonio netto

**Scelta di Antonio 15/12 12:18:** «Conta a metà come i beni».

**Causa misurata:** `patrimonioNetto24` (src/08) sommava saldo + investimento + metà del prezzo dei beni; `academy24` non c'era. Misura prima: con accademia di livello 3 e saldo 1.000.000 il netto era 1.000.000 (rosso del guardiano lo conferma).

**Cosa cambia:** nuova `accademiaValore981`: metà della somma dei prezzi dei livelli posseduti (1 Accademia 150 mila, 2 Centro tecnico 1,2 mln, 3 Convitto 3 mln). Con saldo 1 mln: senza accademia 1.000.000 · liv.1 1.075.000 · liv.2 1.675.000 · liv.3 3.175.000 · livello assente = 1 · livello fuori scala (9) = 1. Il netto alimenta anche l'eredità (`legacyPatrimonio24`), che ora conta l'accademia; il tetto di +60 punti resta.

**Cosa NON cambia:** beni, investimenti, saldo, punteggi dell'eredità fuori dal netto, nessun campo nuovo, nessun bump del salvataggio, GAME_VERSION, docs/governo.

**Guardiano:** `npm run accademia-981` (verde + rosso `__CPM_NO_G981`), riga nella MAPPA (src/00-08).
**Esiti:** accademia-981 verde e rosso OK · save-compat 15/0 · mappa-unica verde · patrimonio-303 (storico, stesso calcolo): vedi risposta finale. Non girati: gate completo, partita-vera, catena carriera (il calcolo è una sola funzione pura, ma non posso confermare l'assenza di effetti sull'eredità oltre il guardiano).
**Foto:** nessuna, cambia solo un numero; la schermata Ufficio/Eredità non è stata fotografata.
**Aperto:** il valore mostrato in Ufficio «Patrimonio» usa lo stesso calcolo? Non verificato a schermo.
