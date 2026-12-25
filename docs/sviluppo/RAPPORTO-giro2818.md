# Giro 2818: tiro al volo su pallone che arriva da lontano, la camera sta dietro l'eroe

Voce nuova (PO-3045): sulla volée da cross o da calcio d'angolo l'eroe si vede bene mentre calcia, con la porta davanti.

- **Sintomo** (partita vera, seme 271, quarto highlight, «Volée di collo potente» su angolo): mentre il pallone arrivava l'eroe era tagliato sul bordo destro, poi calciava visto da 30 u, piccolo in mezzo a dieci corpi.
- **Causa**: la camera dietro l'eroe verso la porta (giro 2639) valeva solo per i colpi di testa; sui tiri, finito l'arrivo del pallone, la camera tornava al punto della regia in fondo al campo.
- **Correzione** (src/12, blocco 96D3): la stessa camera vale anche per i tiri quando il pallone arriva da oltre 16 u.
- **Misura**: fotogrammi con l'eroe sul bordo durante il volo da 5 a 0; altezza dell'eroe mentre calcia da 0,16 a 0,34 (meta' quadro = 1). Durata della scena invariata.
- **Guardiano**: `npm run volo-lontano-2818`; rosso `__CPM_NO_G2818`.
- **Prove aggiornate**: con la 7.999.725 due scene a seme fisso sono cambiate (rosse in tutti e due i bracci: non c'e' piu' il pallone che arriva da lontano): attesa-testa-2719 passa al seme 271, giro-cross-2277 al seme 701. Soglie invariate, verdi e rossi si separano come prima.
- Verdi: testa-lontana-2639, spalle-tiro-2114, corpo-tiro-2205, mappa-unica. Non girato: gate completo.
