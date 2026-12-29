# Giro 3623 · PO-3850 · Un'attesa dimenticata non ferma le altre scene

Antonio, 29/12: «La scena sembra bloccata, non termina mai».

## Causa trovata nel codice, rifatta sul banco
Tutte le scene fuori partita usano un conto unico delle attese aperte (`_VELATI1029`, src/16). Finché il conto non torna a zero, `_fermoVelo1029` sposta in avanti l'inizio di ogni scena: il disegno continua, il tempo no. Se un'attesa resta contata senza che nessuno la chiuda, tutte le scene restano ferme fino alla ricarica della pagina.

Prova sulla 806 (pagina di banco, partita della Nazionale), lasciando apposta un'attesa aperta: tempo dello spogliatoio inchiodato a 1,7 s per 95 s e 352 fotogrammi. Senza: finisce a 13,6 s.

## Correzione
- Ogni attesa contata segna l'ora dell'ultimo disegno chiesto. Dopo 8 s di silenzio, a pagina visibile, esce dal conto. Se la sua scena riprende a disegnare, rientra.
- Il controllo gira una volta al secondo e solo mentre ci sono attese aperte.
- Interruttore del rosso: `__CPM_NO_G3623`. Testimone: `__CPM_W3623 {tolti,tornati}`.

## Limiti
- L'attesa dimenticata l'ha provocata la sonda: quale percorso la lasci aperta sul telefono NON è stato trovato.
- Non spiega «Ci siamo quasi» fermo in partita: con un'attesa dimenticata ingresso e momenti partono regolari.
- Il meccanismo c'era già nella 805, non nasce con la 806.
- La rete 3707 non vede questo caso: i fotogrammi continuano. È complementare.
- Telefono vero non misurato.

## Prove
Guardiano `npm run attesa-persa-3623`: verde, spogliatoio finito a 14,59 s e attesa tolta dal conto; rosso, fermo a 1,7 s dopo 160 fotogrammi.
Catena: vedi in fondo.
