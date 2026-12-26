# Giri 2950-2952 (PO-3177-3179): l'estate in 3D, mai due volte uguale

Richiesta di Antonio, 26/12/2026 09:29 (ora di Roma): «Le scene 3D estive, es vacanza con la famiglia o altro».
Seconda richiesta, 10:23: «ok le estati però non devono essere sempre uguali, banalmente se non ho ancora un figlio o una compagna...».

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

## Le estati non si ripetono (giri 2951-2952)
- **Sette scene per la vacanza** (`EPISODI2951`, elenco da allungare solo in fondo): partitella al mare, malga sul lago, lungomare col gelato, falò con le lanterne, gara di corsa sulla riva, porta a ruoli scambiati, sfida guardata da lei. **Tre per la preparazione**: riva all'alba, sentiero in montagna, lungomare. La scuola calcio alterna due testi e due cieli sullo stesso campetto.
- Compagnia presa dallo stato di quell'estate (`famiglia2570`): da solo non compaiono mai compagna o figlio; con un neonato niente falò, corsa o partitella; il figlio ha l'età che ha.
- **Memoria**: quella della regia (`regia2593` nel salvataggio, nessun campo nuovo). Si vede prima una scena mai vista fra quelle possibili, poi quella vista da più tempo.
- **Estati diverse prima di rivederne una, stessa situazione e stessa scelta**: da solo 6, da solo e infortunato 4, in coppia 5, con un neonato 3, con un figlio di 2-3 anni 5, dai 4 anni 6, preparazione 3, scuola calcio 2.
- Interruttore: `__CPM_NO_G2951` (sempre la prima scena).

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
- Scene nuove: 27-85 chiamate di disegno (limite 100). Pelle nella scena serale tarata a parte (`tara-2570`): lui entro 2,3 gradi dalla figurina, lei entro 1,7.
- Perdita trovata e corretta: la funzione di misura del banco teneva viva la scena dopo la chiusura; ora si azzera (`Palco2570`).
- Memoria della sola scena base: 36 aperture, 36 contesti grafici chiusi, 41,1 → 41,4 MB fra secondo e terzo giro.

## Prove (sul banco)
Tutte sul codice unito a main 7.999.739, ciascuna con il suo braccio rosso dove esiste.
- `estate-2950`: 9 casi aperti dalla scelta vera. Il caso con gli amici gioca anche l'estate dopo dal salvataggio vero: stessa scelta, altra scena. Lo stesso caso è verde anche con «Filo» (`CPM_FILO=1`).
- `estate-2951` (nuovo): sette storie da 16 estati con la scelta e la memoria del gioco, mai due uguali di fila, compagna e figlio nei testi solo se ci sono; poi 38 prove, ogni scena con ogni compagnia (persone giuste, al massimo 100 chiamate, scarpa sul pallone, scheda grafica liberata).
- `braccia-vita-2570`: sette casi d'estate (tre base, malga, gelato, falò in coppia e col figlio). Partitelle e corse non sono fra questi: quelle regole valgono per le pose abbracciate; le loro braccia sono state guardate a occhio.
- `memoria-2570`: 45 aperture, 45 contesti grafici chiusi, con malga, lungomare e falò.
- Verdi: estate-851, apertura-425, home-opening, scelte-2569, campetto-2816, regia-2593, estate-2692, orme-2900, infermeria-pelle-2506, capelli-luce-2929, design-system, mappa-unica, filo-2794, salto-2797, indietro-2797, asset-pubblici, career-critical, memoria-2483 (con due partite vere), check-src.
- Verdi solo sulla scena base, prima dell'unione: vita-2570, estate-ritiro-2245.
- Mentre girava la coda è stata spostata una mucca sullo sfondo della malga: le prove finite prima di quel ritocco (estate-2950, braccia-vita-2570) non sono state rifatte per quello.

## Limiti
- Banco senza scheda grafica: la fluidità su un telefono vero non è misurata.
- `orme-2900` gira le sue quattro scene, non quelle nuove.
- Non girati: gate completo delle situazioni, treno grande.
