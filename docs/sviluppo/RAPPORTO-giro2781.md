# Giro 2781: nell'esultanza nessun avversario sfiora la camera

Voce nuova (PO-3008): nel primo piano dell'esultanza un avversario non passa piu' attaccato all'obiettivo.

- **Sintomo** (partita vera, seme 254, quinto highlight, gol): mentre la camera va davanti all'eroe un avversario gli copriva faccia e busto per pochi decimi di secondo.
- **Causa**: la regola del giro 2117 (chi la camera supera correndo non si disegna) valeva solo nel finale delle azioni, non nell'esultanza.
- **Correzione** (src/12): stessa regola nel primo piano dell'esultanza, solo per gli avversari di movimento. Nessun conto in piu' fuori da quel momento.
- **Guardiano**: `npm run sfiorato-festa-2781` (4 gol al banco, avversari provocati: 2 fotogrammi contro 9); rosso `__CPM_NO_G2781`.
- **Prova aggiornata**: sopra-i-corpi-2204 gira col 2781 spento nei due bracci (giudica l'altezza della camera).
- Verdi: sfiorato-2117, festa-libera-1806, sopra-i-corpi-2204, mappa-unica. Non girato: gate completo.
