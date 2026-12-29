# Giro 3634 · PO-3861 — Sulla rimessa laterale la giocata aspetta il pallone

**Richiesta.** Antonio 27/12: «gli highlights secondo me sono ancora migliorabili» e «la preparazione dei gesti in generale».

**Difetto.** Rimessa laterale del compagno (gi83 e gi149), scelta fatta in fretta: il compagno ha ancora il pallone in mano e l'eroe calcia l'aria (seme 559 hl 4, «Chiama il lancio in area»).
Con le scelte che cominciano da uno scambio il pallone arrivava all'eroe, tornava indietro da solo e gli veniva ridato. Nel fuorigioco la bandierina saliva appena scelta la giocata, prima del passaggio.

**Causa.** Nell'esito partivano insieme il volo della rimessa (blocco `_thr2112`) e la giocata. Il primo passaggio del racconto (compagno -> eroe) ripeteva la rimessa. Il guardalinee (giro 1998) partiva dall'inizio dell'esito.

**Correzione** (`src/12`). Finche' la rimessa non e' ai piedi dell'eroe il racconto resta fermo (tetto 3 s); una giocata senza costruzione prende un tratto d'attesa (`thr34`).
L'eroe intanto guarda il pallone, la rimessa vola a 19 u/s invece di 13, il primo passaggio doppione si toglie. La bandierina aspetta che il pallone sia partito (tetto 3,5 s), in ogni fuorigioco.
Chi sceglie col pallone gia' arrivato vede tutto come prima, bandierina a parte. Esiti e probabilita' non cambiano. Chi sceglie prima vede l'azione durare circa 1,6 s in piu': e' il tempo della rimessa.

**Misura.** Pallone-eroe quando parte il gesto: 19,8 u -> 0,65 u. Bandierina: a 0,03 s con la rimessa in volo -> a 1,22 s con la rimessa arrivata. Guardate le sei scelte delle due scene.

**Guardiano.** `npm run rimessa-attende-3634` (verde + rosso `__CPM_NO_G3634`, ~1,5 min).

**Verdi.** rimessa-attende-3634, rimessa-2112, bandierina-1998, stacco-guardalinee-1999, tiro-diretto-2542, uno-due-1566, sterzata-pallone-3633, vicino-riparte-3632, passaggio-piedi-3253, dopo-passaggio-3204, palla-bassa-3263, passaggio-lungo-3168, finta-resta-3298, test:logic, mappa-unica.

**Rossi gia' prima** (stessi numeri col giro spento): calcio-attende-3403 (la scena del seme 488 hl 3 e' cambiata, il pallone parte gia' vicino), pallone-piede-3404 (il braccio rosso non separa). Da spostare su un altro seme.

**Non girati.** Gate completo, partita-vera, buildup-sync.
