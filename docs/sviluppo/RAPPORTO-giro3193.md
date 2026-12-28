# Giro 3193 (PO-3420): le frasi dicono il punteggio del tabellone

Antonio, 28/12 03:09 di Roma: «Nella partita 2D è uscito un messaggio uno a zero ma era il gol del 4 a 0».

- **Causa.** «UNO A ZERO!» era uno dei 20 cori fissi del gol (`CROWD_CHANTS.goal`, src/08), scelto a caso a ogni gol senza leggere il punteggio.
- **Correzione.** Il coro è tolto. Le frasi che nominano vantaggio, svantaggio, pareggio o rimonta passano da una regola sola, `REGOLE3193` / `puo3193` (src/08), che le ammette solo col punteggio in cui sono vere: cronaca, scene, ordini del mister, schede a schermo, dopo partita. «Raddoppio» esce solo sul 2-0, gli scarti si leggono dal tabellone (`gol3193`).
- **Regola.** Una frase nuova che nomina un punteggio aggiunge la sua riga in `REGOLE3193`; un coro non dice mai un risultato.
- **Guardiano** `npm run punteggio-3193`: 6 frasi per 11 punteggi (compresi 4-0 e 0-4) e tre partite vere (club in casa, club fuori, Nazionale) col punteggio cambiato ogni 9 secondi. Righe giudicate 81 + 73 + 91, nessuna falsa; i risultati in cifre (5) nell'ordine casa-trasferta. Rosso `__CPM_NO_G3193`.
- **Limiti.** Il banco cambia il punteggio a mano: non è una partita finita davvero 4-0. Il rosso non rimette il coro tolto: la prova dei cori legge il sorgente.
