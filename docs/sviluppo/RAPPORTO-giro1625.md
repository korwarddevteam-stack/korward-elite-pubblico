# Giro 1625 · PO-1852 — nel colpo di testa senza cross l'eroe sale prima di colpire

**Cosa vede il giocatore.** Nei colpi di testa senza cross l'eroe stacca e colpisce il pallone in alto; prima il pallone partiva mentre lui era ancora a terra.
**Misura** (`testa-tempismo`, rosso 2 su 2 su Actions, corsa 51434217652). Stacco 0,01-0,02 s prima del contatto. Ora 0,18-0,28 s, 7 scene su 7.
**Causa.** La scorciatoia TESTA76 faceva partire l'arco subito, senza aspettare il salto.
**Correzione.** `src/12`, `_a1625`: l'arco aspetta la salita, il pallone è tenuto alla quota della fronte e converge su di lui.
**Guardiano.** `npm run testa-tempismo`: verde; con `CPM_NO_G1625=1` 4 scene su 4 fuori soglia. Il contatto si legge ora sull'ultimo fotogramma col
pallone entro 0,4 u prima che se ne vada oltre 1 u.
