# Giro 3825 (PO-4052): tre prove del 3D in partita che sbagliavano da sole

Solo prove, il gioco non cambia. Rosse nel treno grande 52662671289 o nella corsa 52681545462.

- `ombra-1691`: cercava la macchia più scura vicino al pallone, in tempo vero. Sulle macchine lente vedeva uno o due fotogrammi e scambiava
  l'ombra di un giocatore per quella del pallone. Ora disegna lo stesso fotogramma due volte e conta i punti che cambiano, a passo fisso.
  Verde 0 punti su 10 fotogrammi, rosso fino a 172.
- `portiere-410`: un tiro a 2,00 u di lato (arrotondato) stava sul filo fra «centrale» e «laterale»: il portiere sceglieva bene e la prova lo
  bocciava. Entro 0,02 u dalla soglia vale il gesto scelto.
- `corsa-doppia-1722`: altre regole nate dopo frenano quasi tutti i casi del rosso. Il difetto si rivede in gi18 e gi19: gi18 al posto di gi61.

Rigiocate qui senza modifiche e verdi: porta-1991, marcatore-nominato-3599, testa-419, piede-598, ombre-2112.
