# Giro 2494 (PO-2721) - Punizione in area intercettata: la camera non si spalanca

Voce nuova (PO-2721): quando la punizione messa in area viene intercettata, la camera torna subito sull'eroe invece di allargarsi per seguire il pallone.

- Visto: partita vera seme 137, secondo highlight («Palla in area»). Per circa un secondo tutti minuscoli e mezzo schermo di prato.
- Causa (src/12): l'apertura del 1809 (pallone in vista mentre arriva in porta) si sommava a quella del 1703 e inseguiva il pallone respinto. Ottica da 46 a 80 gradi, poi 0,6 s d'attesa del finale.
- Correzione: il pallone intercettato non si insegue; sulla punizione intercettata il finale parte subito, con la stessa regola della punizione murata (2118).
- Misura: seme 137, finale sull'eroe 0,7 s prima, picco dell'ottica 69 gradi. Banco: gi13 da 69 a 62 gradi e da 23 a 7 fotogrammi con l'eroe in alto; gi51 da 73 a 59 e da 24 a 9.

Rosso: `__CPM_NO_G2494`. Guardiano: `npm run punizione-larga-2494`.
Costo: nessun disegno in piu'. Durata dell'azione invariata. Gate completo non girato: lo fa il treno.
