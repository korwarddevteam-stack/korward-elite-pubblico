# Giro 2639: sul colpo di testa la camera sta dietro l'eroe

Voce nuova (PO-2866): quando il pallone arriva da un cross o da un angolo e l'eroe colpisce di testa, la camera gli sta dietro verso la porta invece di arretrare in fondo al campo.

- **Sintomo** (partita vera seme 179, difensore, terzo highlight): gol di testa su angolo con l'eroe minuscolo sul bordo del quadro, in una mischia di dieci corpi.
- **Causa**: nel blocco 96D3 il peso della camera «sul pallone che arriva» si spegne quando il pallone e' vicino; il bersaglio tornava al punto della regia, 36 u dietro, proprio al momento del colpo.
- **Correzione**: src/12, stesso blocco: se il pallone e' partito da oltre 16 u e l'azione e' di testa, il punto di riposo e' 13 u dietro l'eroe sulla retta della porta. Nessun primo piano, durata invariata.
- **Misura**: altezza dell'eroe nel quadro dopo il colpo 0,16 -> 0,36 (meta' quadro = 1), testa dal bordo (0,80) al centro (0,15). Al banco, 7 colpi di testa sbagliati: 4 migliorano (gi52, 90, 103, 171), 3 uguali (gi6, 7, 64).
- **Guardiano**: `npm run testa-lontana-2639`; rosso `__CPM_NO_G2639`.
- `film-1700.mjs` accetta `CPM_RUOLO` (ruolo del protagonista).
- Non girato: gate completo (lo fa il treno).
