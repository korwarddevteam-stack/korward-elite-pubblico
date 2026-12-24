# Giro 2082 · PO-2309 · finali puliti: nessuno davanti alla camera

Voce nuova: «Nei finali degli highlight nessun giocatore copre l'obiettivo, e l'occasione creata si chiude sull'eroe».

**Misura** (scene forzate a passo fisso di 33 ms, 384x758, corpi accesi, 18 azioni guardate).

| Difetto | Prima | Dopo | Causa |
|---|---|---|---|
| gi152, uno-due riuscito che torna all'eroe senza tiro | eroe alto 0,17 dell'immagine, camera a 4,6 u, mezzo schermo di prato | 0,27 e 1,9 u | il finale 1801 non riconosceva l'occasione creata (premio `goal`, esito `chance`) e aspettava la fine dell'uno-due |
| Giocatore che passa a ridosso dell'obiettivo nel finale (provocato, gi30 e gi47) | resta nel quadro 61-119 fotogrammi | 1-12 | il corridoio libero del giro 1806 era largo uguale vicino e lontano: vicino alla camera un corpo riempie lo schermo. Ora si allarga entro 5 u dall'obiettivo e chi ci sta dentro esce piu' in fretta |

Nelle scene non provocate chi passa davanti cambia da una corsa all'altra: per questo il guardiano lo provoca (`__CPM_OST2082`, solo collaudo).
Resta: su gi35 fallita un corpo tocca il quadro per 8-13 fotogrammi mentre la camera scende (prima 1-11): non migliorato.

**Guardiano** `npm run occasione-2082`: verde + rosso `__CPM_NO_G2082`, 4 corse su 4.

**Rigirati verdi:** finale-1801, intervento-1800, contrasto-1978, difesa-persa-1975, fallita-1803, cross-finale-1802, festa-libera-1806, compagno-1807, ritmo-1979, test:logic, mappa-unica. Gate completo non girato da qui (lo copre il treno).
