# Giro 3510 (PO-3737): davanti al portiere si calcia da più lontano

Richiesta: Antonio 25/12 «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali… rivedere un po' le distanze».

- **Causa misurata.** Il giro 2762 limita quanto l'eroe può avvicinarsi durante la costruzione, ma guardava solo l'ultimo punto della corsa. In «Solo davanti al portiere!» (gi0) il filtrante lo portava da x 86 a 94 e la conduzione lo riportava a 88: il limite non scattava e il calcio partiva a 6,5 u dalla linea di porta.
- **Correzione** (src/11, `buildHLTimeline`): conta il punto della corsa più vicino alla porta. Rosso `__CPM_NO_G3510`. Nella stessa scena ora si calcia a 11 u.
- **Probabilità.** Il punto letto dal modello dell'esito non cambia (scarto 0,000).
- **Guardiano** `distanza-tiro-2762`: nuova misura «corsa intera» dal bordo più vicino delle scene a mano: 0 corse sotto porta su 501 (rosso 27). Lo scambio e tiro si confronta a coppie su sei scene, perché in gi8 oggi l'eroe tira senza scambio.

Prove riparate (il gioco era a posto):

| prova | perché era rossa sul runner |
|---|---|
| portiere-715 | 1 s di scena dura 16 s veri: scadeva il tempo per scegliere e la scena si chiudeva con «Troppo tardi» |
| campo-2695 | un solo fotogramma da mezzo secondo fra suono e testimone; ora la tolleranza segue il fotogramma più lungo attorno all'istante |
