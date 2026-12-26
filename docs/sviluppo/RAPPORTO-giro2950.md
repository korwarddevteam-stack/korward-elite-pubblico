# Giro 2950 (PO-3177): l'estate in 3D

Richiesta di Antonio, 26/12/2026 09:29 (ora di Roma): «Le scene 3D estive, es vacanza con la famiglia o altro».

## Cosa c'era
La domanda di inizio stagione «Come passi l'estate?» (vacanza, preparazione, scuola calcio, tournée) si chiudeva con un avviso di testo. Nessuna scena.

## Cosa cambia
- **Vacanza**: spiaggia, circa 9 secondi, secondo la vita del protagonista.
  - figlio dai due anni in su: partitella con la porta di canne, il protagonista si tuffa, il pallone finisce in mare, poi la famiglia insieme;
  - figlio più piccolo: la prima estate in tre, con la carrozzina;
  - in coppia: loro due sulla riva;
  - da solo: in porta c'è il padre, oppure due compagni di squadra;
  - infortunato: niente partitella.
- **Preparazione**: all'alba sulla riva, corsa, slalom fra i coni, il preparatore.
- **Scuola calcio**: il campetto del giro 2816 con titolo e testo suoi (non da infortunato).
- **Tournée**: resta di solo testo.
- L'apertura di stagione si chiude per la scena e riparte da sola dal passo dopo. «Salta» c'è sempre; durante il caricamento c'è il velo col titolo.
- Le scene passano da `registraScene2569('estate', …)`, due varianti di cielo.

## Cosa NON cambia
Effetti delle quattro scelte, salvataggio, versione, motore della partita. Nessun file 3D nuovo.

## Punti toccati
- `src/16`: blocco del giro 2950 in fondo; `gente2570` accetta corpi già pronti e abiti d'estate; tinta della pelle sulle gambe nude; `Palco2570` dichiara le chiamate di disegno e, solo sul banco, si ferma a un istante (`__CPM_T2950`).
- `src/18`: `doEstate851` apre la scena; la ripresa dell'apertura aspetta anche queste scene.
- Interruttore: `__CPM_NO_G2950`.

## Misure
- Scarpa sul pallone al tocco: 0,1 cm (padre, amici) e 1,2 cm (figlio). Limite del guardiano: 4.
- Chiamate di disegno: 31-45 in spiaggia, 67-68 al campetto. Triangoli in spiaggia 33.000-57.000.
- Pelle contro figurina, cinque carnagioni (`tara-2570`): tinta a 0,2 gradi per lui e 0,0 per lei.
- Memoria: 36 aperture, 36 contesti grafici chiusi, 41,1 → 41,4 MB fra secondo e terzo giro.

## Prove (sul banco)
- Nuovo guardiano `estate-2950`: 9 casi aperti dalla scelta vera, verde + rosso. Durante la scrittura ha dato rossi, tutti dello strumento: contatto misurato dopo il finale, segnaposto invisibile di «Salta» contato come testo, modo atteso sbagliato per l'infortunato. Le soglie non sono state abbassate.
- `braccia-vita-2570`: aggiunti tre casi d'estate (coppia, neonato, figlio da infortunato). La partitella non è fra questi: quelle regole valgono per le pose abbracciate e su un tuffo danno rosso. Le braccia della partitella sono state guardate a occhio sulle foto.
- `memoria-2570`: aggiunte spiaggia e alba.
- Verdi: estate-2950, estate-851, estate-ritiro-2245, apertura-425, home-opening, scelte-2569, campetto-2816, vita-2570, braccia-vita-2570, memoria-2570, memoria-2483, regia-2593, estate-2692, orme-2900, design-system, mappa-unica, infermeria-pelle-2506, asset-pubblici, check-src.
- Interfaccia nuova: casi figlio e scuola calcio con `?filo=1` (`CPM_FILO=1`), verdi, sul codice di main 7.999.737.

## Limiti
- Banco senza scheda grafica: la fluidità su un telefono vero non è misurata.
- `orme-2900` gira le sue quattro scene, non quelle nuove.
- La prova con «Filo» non è sul ramo dell'interfaccia nuova, che non è ancora su main.
- Non girati: gate completo delle situazioni, treno grande, career-critical.
