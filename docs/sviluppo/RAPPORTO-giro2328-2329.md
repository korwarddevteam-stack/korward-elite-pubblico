# Giri 2328 e 2329 — l'eroe non si inchioda sul tiro ne' dopo il gol

Richiesta di Antonio (25/12 01:44): «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».
Pezzo assegnato: i passi prima di calciare o controllare.

## Misura
Partite vere (film-1700, semi 1, 6 e 16, primo highlight, corpi accesi): piedi, velocita' e clip di ogni corpo nei 18 fotogrammi
prima di ogni gesto. I passi prima del tiro sono regolari (nessun passetto, piede d'appoggio fermo). Il calo da 12 a 3 u/s al
momento del tiro e' l'attacco del rallenty dell'esito (tutti i corpi insieme, voluto). Il difetto vero:
- nel fotogramma in cui parte il gesto l'eroe stava FERMO mentre gli altri correvano: seme 1 tiro da 11,9 a 0, seme 6 passaggio
  da 7,5 a 0, seme 16 tiro da 3,8 a 0; con la clip di corsa a velocita' zero (gambe ferme a meta' passo);
- dopo il gol (seme 1) l'eroe si bloccava da 5,6 u/s a meta' passo per tutto il ritardo dell'esultanza.

## Cause (src/12)
- **2328**: a fine costruzione il ciclo dell'eroe lo salta (lo guida l'esecutore) e l'esecutore, chiudendo, non lo muove: ora un
  passaggio subito prima di quello del giro 2210 lo guida verso il suo ultimo bersaglio se nel fotogramma nessuno l'ha mosso
  (marcatore `_f2328` in animOne). E nel ramo dell'eroe arrivato sul punto (d <= 0,06) la velocita' veniva smorzata senza muoverlo:
  ora lo slancio smorzato lo porta avanti finche' supera 2,5 u/s. Rosso `__CPM_NO_G2328`.
- **2329**: dopo il gol, nell'attesa che finisca il gesto del tiro (`_cdel`), nessuno guida l'eroe: lo slancio ora si spegne a
  20 u/s al secondo. Rosso `__CPM_NO_G2329`.

## Esito
Guardiano nuovo `eroe-fermo-2328` (semi 1, 6, 16; fermate = l'eroe passa da oltre 3 a meno di 0,3 u/s mentre gli altri in moto
continuano): verde 0, rosso 4. VERDE. Nella MAPPA (riga src/12) e in package.json.
Controlli: scatti-2212 verde, posto-2085 verde, goal-postarc PASS, tiri-367 verde (una prima corsa rossa sotto carico su una scena
naturale, gi0 uno-contro-uno: pallone che scivola 1,49 m dopo l'uscita; verde alla seconda), dribbling-226 verde (34/34, 1290 s),
mappa-unica verde. Gate completo non girato.

Video: `giri/giro2328/tiro-gol-prima-dopo.mp4` (seme 1, 384×758, prima a sinistra; le due partite divergono un po' fra le corse).
