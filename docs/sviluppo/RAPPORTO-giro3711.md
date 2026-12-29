# Giro 3711 · PO-3938 — La sala stampa si mette in fila dietro l'ufficio del mister

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi».

**Trovato** dal robot (telefono finto da 4 GB, processore a metà, `save-c177-s1w15`): appena arrivati in un club nuovo «Vai in sala stampa» si apriva in 3,4 e 3,7 s, con l'ufficio del mister ancora in montaggio.
**Causa**: `preparaStampa3505`, se il posto era occupato, rinunciava e riprovava ogni 6 s; tutte le altre scene si mettono in fila (3559).
**Correzione** (src/16): posto occupato = in fila; la fila guarda ogni mezzo secondo. La stessa sala non si rimette in fila due volte.
**Misura** (guardiano `sala-fila-3711`): la sala comincia 0,35-0,50 s dopo che l'ufficio è pronto; col rosso da 1,2 a 1,6 s nelle prove, a caso fra 0 e 7 s per costruzione (dipende da quando cade il controllo). Il rosso si giudica sulla fila, non sul ritardo.
**Guardiano**: `npm run sala-fila-3711`, rosso `__CPM_NO_G3711`, riga src/16 della mappa.
**Verdi**: sala-fila-3711, presentazione-sala-3685, apertura-stampa-3655, pronta-3505, pronta-3506, pronta-3492, design-system, test:logic, mappa-unica. **Non girati**: gate, partita-vera, sentinelle.
**Limite**: chi tocca nei primi ~10 s dopo l'arrivo al club trova ancora la sala a metà. Il secondo giro del robot ha preso un'altra strada, senza cambio di club: il caso intero non è stato rivisto dal vivo.

Scartato prima di questo: il gala «bloccato» 1-2 s all'apertura con CPU x4. Finire i materiali a fette sotto il velo non cambia il blocco (0,9-1,6 contro 0,8-1,9 s): il tempo è della scheda grafica simulata del banco.

**Nota sul robot**: toccava senza pause (6 ms fra un'azione e l'altra), molto più in fretta di una persona: i suoi tempi servono a trovare i casi, non a dire quanto aspetta un giocatore.
