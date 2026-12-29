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

## Seconda correzione: la partita finita restava in memoria (dal 3707, online con la 808)
`window.__CPM_R3707` teneva il disegnatore della partita, e con lui tutta la sua scena. Ora, 5 s dopo che la tela è uscita dalla pagina, il riferimento va a null (`_guarda3707`, rosso `__CPM_NO_G3623B`).

memoria-2483 parte B, Home dopo la prima partita, una corsa per versione:

| versione | memoria | scene vive |
|---|---|---|
| main 807, senza 3707 | 167 MB | 0 |
| con 3707, senza questa correzione | 262 MB | 1 |
| con 3707 e questa correzione | 170 MB | 0 |

Dopo la seconda partita il controllo resta rosso (198 MB, 1 scena viva; 807: 179 MB e 0). Istantanea della memoria: la scena rimasta NON è una partita, è una scena preparata in anticipo dietro la Home (tela 360x470 in pagina, `at41` e `ferma3441` veri). Il guardiano non distingue le scene preparate da quelle dimenticate.

## Catena
Girata su f19d48cc (3623 unito alla 808): 20/20 verde. `migrazione-194` rossa alla prima prova, verde alla seconda. memoria-2483 parte B con una partita, stesso codice: 164 MB, 0 scene vive, verde. Gate da 191 scene non girato.
