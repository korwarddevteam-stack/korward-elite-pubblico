# Giro 1844 / PO-2071: tempie e basette

**Richiesta (Antonio, 24/12):** «migliora tutti i dettagli 3D».

**Difetto (foto da vicino):** sopra l'orecchio una chiazza color pelle dal bordo strappato e nessuna basetta, su tutti i corpi. Causa: nel modello lì i capelli sono rasati (zona grigia) e la ricolorazione li prendeva per pelle.

**Correzione:** solo trame, nel repo degli asset (quattro tinte, PNG e WebP). `tools/capelli-1844/rifai.py` porta ogni punto della trama sulla sua posizione 3D e ridisegna attaccatura, basetta, giro dell'orecchio e nuca con un contorno solo, uguale sui due lati. La luminosità continua quella dei capelli attorno. Nessun cambio al codice del gioco; peso dei WebP praticamente uguale.

**Difetto introdotto e corretto nel giro:** la prima stesura faceva diventare rosso `attaccatura-414` (orlo chiaro su Oscar Hayes, carnagione scura: eccesso 20 punti, tetto 5; con le trame di prima era verde). La maschera della carnagione non arriva a 2,5 mm dai capelli: lì ora la pelle si scurisce come capelli rasati.

**Prove**
- `basette-1844` (nuovo, nella MAPPA): 89 punti per lato, capelli 100% e 100%; con le trame di prima 55% e 60%. Il braccio rosso si gioca a mano con `ROSSO=1 DIR=<trame vecchie>`: le trame vecchie non stanno nel repo pubblico.
- Verdi: `attaccatura-414` (notte e giorno, col rosso), `capelli-1798`, `occhi-1796`, `fronte-1837`, `teste-496` (col rosso), `riccioli-1841`, `mappa-unica`.
- Guardate festa, firma e infermeria: niente fuori posto.

**Non girati:** gate completo, partita-vera, sentinelle, pelle-240, budget-1631.
