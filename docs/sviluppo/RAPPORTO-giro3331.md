# Giri 3331 e 3332 · PO-3558 e PO-3559 — La riunione prima delle partite importanti

Antonio, 28/12: «La faccia del mister nelle riunioni pre partite importanti deve già precaricata. Occhio che non tutti i giocatori hanno la stessa tuta».

## 3331 · Il volto del mister pronto quando la riunione si apre

**Misura prima** (carriera S12, big match, processore x2, tre pagine insieme; secondi dal tocco su «Gioca»):

| caso | viso del mister | scena scoperta |
|---|---|---|
| appena arrivato sulla Home, volti mai preparati | 17,9 | 22,9 |
| volti già sul disco | 5,2-6,9 | 14,1-14,3 |
| Nazionale: volto del CT | 17,1 | 20,3 |

**Cause.** Nella lista della Home il mister c'era, ma chiesto dopo 2 s e lasciato solo sul disco; vice e staff venivano dopo; i compagni seduti stavano in fondo e uno restava da preparare sotto il velo; il CT della Nazionale mancava.

**Correzione.** Chi parla nella prossima riunione (mister o CT, vice, staff) viene subito dopo l'eroe nella lista; i cinque compagni vengono prima degli altri; nella settimana della partita eroe, mister e staff si caricano in memoria 0,4 s dopo l'arrivo sulla Home. L'attesa massima della scena non cambia.

**Misura dopo.** Volti già sul disco: viso del mister a 4,4 s (il corpo appare a 3,9), scena scoperta a 8,5 s invece di 14,3. Mai preparati: bastano 5-9 s sulla Home perché siano in memoria; poi il viso è addosso 0,4-0,6 s dopo il corpo, anche per il CT.

**Limite.** Se tocchi «Gioca» appena entrato, coi volti mai preparati su quel telefono, si aspetta ancora fino a 20 s; in una prova la scena si è scoperta a 20,5 s col viso del mister non ancora pronto.

Guardiano `mister-pronto-3331`, rosso `__CPM_NO_G3331`.

## 3332 · Stessa tuta per tutti i giocatori

L'eroe aveva la felpa del club, i cinque compagni seduti una polo col colletto (nei club chiari bianca, con la croce rossa dello staff medico). Ora la stessa felpa per tutti: scarto dei panni dall'eroe 0-0,4 su 255 (prima 6 sulla maglia). Mister (tuta del club), vice e staff restano vestiti da staff: differenza voluta.

Guardiano `stessa-tuta-3332`, rosso `__CPM_NO_G3332`.

## Controlli

**Verdi:** mister-pronto-3331, stessa-tuta-3332, riunione-2789, volti-casa-3013 (ora cerca chi parla nella riunione anche fra i primi della lista), viso-sempre-3227, chi-conta-3228, volti-altri-3116, volti-estate-3149, volti-nuova-3017, volti-lenti-3046, casa-2356, insieme-3077, murale-pronto-3257, copie-1952, mappa-unica. Con tre controlli insieme viso-sempre-3227, chi-conta-3228 e volti-lenti-3046 erano rossi; rifatti da soli sono verdi.

**Rosso non di questi giri:** felpa-seduti-3130, il suo braccio rosso non mostra più il buco; uguale sulla base 7.999.760. Il braccio verde è pulito (0 punti) anche con le felpe nuove.

**Non girati:** gate, partita-vera, sentinelle, career-critical (al treno).
