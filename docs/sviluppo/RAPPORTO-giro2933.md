# Giro 2933 · PO-3160 · Il colpo di testa murato parte deciso

**Nota di versione:** il colpo di testa respinto da un difensore parte deciso, invece di lasciare la testa piano e accelerare in volo.

**Richiesta (Antonio, 25/12):** «Dunque ti invito a rivedere un po' le distanze e rendere più naturali le conclusioni.»

**Misura (partite vere, semi 877-893, 14 colpi di testa).** Dieci viaggiavano a 9-13 u/s visti, a velocità quasi costante. I quattro murati lasciavano la testa a 3-5 u/s e arrivavano sul difensore a 7-9: sembrava che qualcuno li spingesse in volo.

**Causa.** Due cose insieme: la durata del volo murato poteva scendere fino a 8 u/s per aspettare il difensore; il giro 2847 (strada anticipata contro il rallentatore dell'esito che risale) escludeva i tiri murati.

**Correzione (src/12).** Il 2847 vale anche per i murati e gli intercettati; di testa il pallone murato non scende sotto 14 u/s nel tempo dell'azione. Rosso `__CPM_NO_G2933`. Esito, probabilità e uomo che respinge non cambiano.

**Guardiano** `npm run testa-murata-2933` (partite vere, semi 890 e 887, quinta azione): primo quarto del volo 7,6 e 6,5 u/s contro 4,8 e 3,0 del rosso; ultimo quarto mai più veloce del primo.

**Video:** `giri/giro2933/prima-dopo.mp4`.
