# Giro 2779: gol del compagno, la camera torna su chi ha segnato

Voce nuova (PO-3006): entrato il pallone, nel quadro c'e' il compagno che ha segnato.

- **Sintomo** (partita vera, seme 244, terzo highlight, uno-due riuscito): sotto «ASSIST!» per oltre un secondo solo il portiere a terra e la porta vuota.
- **Causa**: nello stacco sul compagno (1807/2084) lo sguardo segue il pallone fino in rete e ci resta.
- **Correzione** (src/12, blocco 1807): pallone oltre la linea, il soggetto torna il compagno, con la porta accanto (stesso percorso del 2273).
- **Guardiano**: `npm run gol-compagno-2779` (verde 100% dei fotogrammi col compagno intero, rosso 0%); rosso `__CPM_NO_G2779`.
- Rifatti e verdi: pallone-vista-2084, palo-compagno-2273, compagno-1807, mappa-unica. Non girato: gate completo.
