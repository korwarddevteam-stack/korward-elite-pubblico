# Giro 2613 / PO-2840: chi corre in avanti non usa il passo laterale

**Il difetto** (partite vere: semi 46 hl 3, 47, 50, 51 hl 2, 59 hl 3). Un giocatore di movimento entra nel passo laterale
quando il moto è a più di 0,9 rad dal corpo. Se intanto si gira verso dove va, restava nel laterale per 3-8 fotogrammi
col corpo già a 0-29 gradi dalla corsa (seme 51: corpo 20, il difensore vicino alla camera, 4-6 u/s). Lo tratteneva
l'attesa di 0,25 s fra due cambi d'andatura (`_locoDwell`, giro 518).

**La correzione** (src/12, scelta del canale di locomozione, rosso `__CPM_NO_G2613`): nel passo laterale, con la corsa
a meno di 0,6 rad (34 gradi) dal corpo, l'attesa non vale e si torna subito alla corsa in avanti. L'entrata nel
laterale resta a 0,9 rad, quindi non c'è sfarfallio. Portieri esclusi.

**Guardiano nuovo:** `laterale-2613` (npm, riga src/12 della MAPPA).
- Gira tre partite vere in due bracci.
- Conta i corpi con le ossa aggiornate, oltre 3 u/s, in canale strL/strR con la corsa a meno di 30 gradi.
- **Verde:** 2 fotogrammi, a 29 gradi, nel fotogramma in cui si attraversa la soglia (soglia 4).
- **Rosso:** 19 (soglia 8).

**Altri controlli:** `loco-directional` ✅ e `gambe-2208` VERDE.

**Video:** `giri/giro2613/laterale-prima-dopo.mp4`, seme 51 hl 2. Il difensore in primo piano a destra, fotogrammi
158-170 e 195-202.
