# Giro 1746 / PO-1973 — visi, collo e braccia dei compagni senza tagli

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Trovato.** Nei corpi alleggeriti (compagni, avversari, portieri) testa e braccia sono bucate lungo i tagli della trama, come le gambe (giro 1745): una riga d'ombra a meta' fronte e naso (i due lati con la luce diversa),
una fessura sul collo, crepe nei capelli, un taglio lungo l'avambraccio, una riga chiara sulla nuca.
**Ora.** `_salda1745` (src/11) vale anche per testa e braccia: i due lati si uniscono, stesso posto, stessi pesi e stessa luce; la trama rientra di un paio di punti nel pannello; i buchi rimasti si riempiono.
La ricerca dei lati di fronte e' stata resa circa quattro volte piu' veloce. Volti e colori sono gli stessi.
**Guardiano** `npm run visi-1746`: bordo aperto testa 0 m (rosso 1,60), avambraccio 0 m (0,37), punti con la luce spezzata 0 (11). Rosso `__CPM_NO_G1746`.
**Costo.** Una volta al caricamento, sul banco, gambe comprese: 75-250 ms per corpo alleggerito, contro 51-122 del solo giro 1745. Niente a ogni fotogramma, nessuna trama in piu'. Mai misurato su un telefono vero.
**Provati verdi (verde e rosso):** visi-1746, scarpini-1745; pelle-1740 col braccio rosso e il verde eseguiti in catena; mappa-unica.
**Rossi uguali anche senza questo giro:** pelle-240 (gia' dichiarato instabile: Keith Carr 12,0 con, 12,7 senza; soglia 10), capelli-1029 (il suo braccio rosso non riproduce, i controlli verdi passano),
teste-470 (rosso su molte figurine e tempo scaduto, identico anche con 1745 e 1746 spenti: da guardare a parte, non so da quando).
**Non girati:** gate completo, partita-vera, sentinelle (al treno).
**Resta:** le dita dei compagni sul corpo piu' leggero sono spezzate (giro 1747); una chiazza piatta sul gomito quando si piega molto.
**Voce nuova:** teste-470 e capelli-1029 da riparare.
**Foto:** visi-1746-prima-dopo-412.jpg
