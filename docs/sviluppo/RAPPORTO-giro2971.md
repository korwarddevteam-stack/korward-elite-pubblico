# Giro 2971 / PO-3198: nell'esultanza un compagno non passa più dentro la camera

- **Visto**: partita vera seme 334, terzo highlight, gol di notte (Attaccante). Il compagno che correva ad abbracciare l'eroe passava a 0,7 u dall'obiettivo: per circa 6 fotogrammi la sua spalla e l'interno della testa coprivano lo schermo.
- **Causa**: la regola dei corpi a un passo dalla camera (giri 2117 e 2781) nell'esultanza valeva solo per gli avversari.
- **Correzione** (`src/12`, stesso blocco): anche un compagno non si disegna sotto 1,7 u dall'obiettivo; torna oltre 3,2 u, o oltre 2,2 u se è fuori dal quadro. Chi abbraccia sta più lontano e resta disegnato. Camera, durata ed esiti non cambiano.
- **Prova**: rifatta la partita vera, schermo libero e abbraccio presente. Guardiano `npm run compagno-camera-2971` (tre gol al banco, compagno provocato con `__CPM_OST2971`): verde 0 fotogrammi sotto 1,7 u, rosso `__CPM_NO_G2971` 22, 11 e 11.
- **Rifatti**: sfiorato-festa-2781, portiere-festa-2181, mappa-unica, test:logic.
- **Non girati**: gate completo e partita-vera (li fa il treno).
