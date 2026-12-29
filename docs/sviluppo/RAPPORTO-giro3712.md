# Giro 3712 · PO-3939 — La serata di presentazione passa davanti alla scena della scelta

Antonio, 28/12: «il caricamento è molto lento, a volte diversi secondi».

**Trovato** dal robot (telefono finto da 4 GB, processore a metà, `carriera-2483`): a inizio stagione «Vai allo stadio» apriva la serata di presentazione in 8,4 s.
**Causa**: la scena di una scelta (l'investimento, le vacanze) si vede solo quando le finestre dell'apertura sono chiuse, ma si montava per prima e la serata restava in fila dietro di lei.
**Correzione** (src/16): 'presentazione' è fra le scene che passano davanti alla scelta (`_PRIMA3562`); la scelta che si sta montando torna in fila e riparte dopo.
**Misura** (`serata-scelta-3712`, CPU x2, 4 s per passo): dal tocco alla serata 7,3-8,3 s prima, 0,38 s dopo. La serata comincia dall'inizio (prima a schermata aperta erano già passati 7-8 s di scena).
**Guardiano**: `npm run serata-scelta-3712` (pronta-3442 con CPM_CASO=scelta), rosso `__CPM_NO_G3712`, riga src/16 della mappa. La sonda non conta più i puntini di una scena nascosta (visibility:hidden).
**Verdi**: serata-scelta-3712, pronta-3442, pullman-3686, pronta-3693, due-scene-3678, firma-cessione-3679, design-system, test:logic, mappa-unica. **Non girati**: gate, partita-vera, sentinelle.
**Limite**: la scena della scelta si prepara più tardi; se si chiude tutto in fretta può aprirsi a metà.

**Nota sul robot**: toccava senza pause (6 ms fra un'azione e l'altra), molto più in fretta di una persona: i suoi tempi servono a trovare i casi, non a dire quanto aspetta un giocatore. Il guardiano invece legge ogni passo per 4 s.
