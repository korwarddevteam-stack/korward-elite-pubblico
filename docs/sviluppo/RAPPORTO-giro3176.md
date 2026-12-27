# Giro 3176 · PO-3403 · Quando l'eroe si alza le mani restano sulle cosce

**Difetto.** Nello spogliatoio prima della partita, quando l'eroe si alza dalla panca, per circa un secondo le mani passavano dentro le cosce e uscivano dal pantaloncino. Censite le mani di 133 persone in 17 scene contro il proprio busto, le cosce e la testa: era l'unico caso.

**Misura** (polso dall'asse della coscia, banco a passi di 1/30 s): minimo 1,8 cm prima, 9,2 cm dopo. Il polso non scatta: cambio di spostamento fra due fotogrammi al massimo 1,7 cm (prima 2,2).

**Causa.** La regola «mani sulle cosce» (giro 1884) si scioglie in 0,45 s quando parte la clip dell'alzata; da lì comanda la clip, che porta i polsi quasi sull'asse della coscia.

**Correzione.** `_fuori3176` (src/16), solo per l'eroe nello spogliatoio, fino a quando cammina: il polso resta ad almeno 11,5 cm dall'asse (con una molla di 60 ms), spinto verso la faccia davanti della coscia; gomito e spalla seguono. Rosso `__CPM_NO_G3176`.

**Scartato.** Molla in forma esplicita: a 30 fotogrammi al secondo il polso oscillava sempre più largo. L'ha trovato il guardiano, le foto sembravano giuste.

**Guardiano.** `npm run mani-alzata-3176` (circa 15 s), riga src/16 della mappa.

**Controllo riparato.** `mano-scatti-3147` dava un rosso ogni tanto sulla firma del contratto: dopo la firma i due passano dalla scrivania alla foto in piedi, sotto il nero, e quel punto cadeva dentro o fuori dai 7 secondi misurati. Ora si scarta il fotogramma in cui il bacino si sposta di oltre 30 cm, e la firma si misura 8 secondi. Verde due volte di fila intero, braccio rosso confermato.

**Prove.** Verdi mani-alzata-3176, mano-scatti-3147, passo-ginocchio-3163, ginocchio-2769, fluidita-2224, braccia-1875, spogliatoio-854 (solo braccio verde), mappa-unica, check-src.

**Non girati.** Gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria.
