# Giro 2866 · PO-3093 — Di testa e su punizione il pallone non sfiora la testa di nessuno

Richiesta di Antonio (25/12): «rendere più naturali le conclusioni».

**Misurato** su partite intere (semi 841-863). Colpo di testa (862 h7): col cross in aria il difensore si metteva a 2 u dall'eroe, sulla linea della porta, e il pallone gli passava a 0,27 u.
Punizione a giro (841 h3, 847 h1, 861 h3): la curva si allarga fino a 2 u dalla linea dritta e passava a 0,63 u da un compagno fermo.

**Correzione** (src/12, rosso `__CPM_NO_G2866`).
- Di testa: negli ultimi metri del cross chi sta davanti all'eroe (fino a 3,5 u) corre di lato, fuori dal ventaglio fra la sua testa e i due pali; dopo il colpo chi è più avanti si scosta a passo di corsa.
- Punizione diretta: dalla rincorsa i compagni si scostano dalla curva vera del pallone.
- Tiro a giro: la corsia libera dei giri 2849 e 2864 segue la curva, non la linea dritta (`_spancia2866`).

Non vale quando l'esito è un tiro respinto. Esito, probabilità e durata non cambiano.

**Misura.** Testa 0,27 → 0,94 u · punizione 0,77 → 1,31 u. Su quattro partite intere nessun passaggio sotto 0,89 u.

**Guardiano.** `npm run testa-libera-2866` (testimone `__CPM_V2866`: distanza dal tratto percorso dal pallone in ogni fotogramma).

**Nota di versione.** Quando colpisci di testa hai la porta libera davanti, e la punizione a giro non passa più addosso ai compagni.
