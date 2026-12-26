# Giro 2783: pallone recuperato, la camera non insegue l'eroe che si volta

Voce nuova (PO-3010): dopo un recupero la camera va subito davanti all'eroe invece di girargli attorno.

- **Sintomo** (partita vera, seme 260, secondo highlight, «Chiusura immediata»): vinto il pallone, l'eroe si vedeva di schiena per oltre un secondo mentre la camera gli girava attorno.
- **Causa**: col pallone al piede l'eroe si volta sempre verso la porta da attaccare; la camera inseguiva il corpo mentre girava.
- **Correzione** (src/12, finale dell'intervento difensivo riuscito): col pallone entro 2 u il «davanti» e' subito la porta da attaccare. Se il pallone e' andato via resta la regola di prima.
- **Misura** (14 recuperi al banco, 5 s): fotogrammi di schiena da 339 a 136 in tutto.
- **Guardiano**: `npm run recupero-viso-2783` (di schiena 4 fotogrammi contro 16, giro 1,25 contro 2,35 rad); rosso `__CPM_NO_G2783`.
- Non girato: gate completo.
- **Prova aggiornata**: viso-finale-2636 gira col 2783 spento nei due bracci (col 2783 il difetto provocato non nasce). Verdi: contrasto-1978, lato-libero-2746, intervento-1800, coperto-2743, mappa-unica.
