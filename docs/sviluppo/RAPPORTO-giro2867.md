# Giro 2867 (PO-3094): prima del tiro il portiere sta dal lato di chi calcia

**Nota di versione:** quando ti prepari a tirare il portiere si mette dal tuo lato, invece di lasciare aperta la porta dalla parte sbagliata.

- **Richiesta:** Antonio, 25/12 21:20Z, «rendere più naturali le conclusioni».
- **Misura prima (45 tiri in partite intere):** in 6 il portiere stava a più di 1,2 u dalla linea fra chi tira e il centro della porta. Caso peggiore, seme 841 h7: eroe a sinistra (z -7), portiere che durante la preparazione scivola a destra da z -1,3 a +2,5 (4,9 u dalla linea).
- **Causa 1:** il piazzamento durante il cross (giro 715) era legato alla chiave dell'azione, che cambia solo al calcio. Durante la preparazione dell'azione dopo valeva ancora quella del cross di prima, e il portiere andava verso un rifinitore che non c'era più.
- **Causa 2:** all'apertura il punto del motore ci mette 2-3 s ad arrivare dal lato del pallone, e intanto il portiere è fermo per la lettura (seme 861 h4: 2,7 u dalla linea).
- **Correzione (src/12):** il piazzamento del cross vale solo nella sua scena; se la scena si apre su un tiro dell'eroe il portiere nasce, e resta fino al calcio, entro 1,2 u dalla linea del tiro.
- **Misura dopo:** 841 h7 da 5,0 a 1,6 u, 861 h4 da 2,3 a 1,3 u. Nessuna scivolata prima del calcio.
- **Interruttore:** `__CPM_NO_G2867`. **Guardiano:** `npm run portiere-lato-2867`.
- **Non cambia:** esiti e probabilità.
