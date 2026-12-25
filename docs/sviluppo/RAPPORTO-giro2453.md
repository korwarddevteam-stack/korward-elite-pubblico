# Giro 2453 · PO-2680 · Calzettoni dello stesso colore per tutta la squadra

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** La tinta della pelle (`_pelle225`) riconosce la pelle dal colore: anche i calzettoni rossi, arancioni e granata venivano
moltiplicati per la carnagione di chi li porta. Sul pullman il compagno di pelle scura aveva calzettoni quasi marroni accanto a quelli rossi
degli altri.

**Correzione** (`src/16`, `_CALZA2453` nello shader della pelle dei corpi con le gambe): sotto l'orlo del calzettone resta il colore della
stoffa. Sostituisce il programma di prima, non ne aggiunge. In `kitParata2451` i calzettoni prendono la stessa luce della maglia.
Interruttore `__CPM_NO_G2453`.

**Guardiano** `npm run calzettoni-2453`: partita vera, cambia la carnagione di ogni gamba: verde calzettone fermo (0) e pelle che cambia (65-74);
rosso calzettone che cambia (64-76).

**corpo-eroe-1823**: il braccio rosso spegne anche il 2453 (la causa di allora non arriva piu' al calzettone). Il secondo momento di misura passa
dal fotogramma 315 al 130: al 315 l'eroe si muove e il ginocchio variava da 19 a 47 fra corse uguali, con il 2453 acceso o spento. Soglie invariate,
tre corse uguali a 14,6.

**Prove verdi**: calzettoni-2453, corpo-eroe-1823, maglia-1615, scarpini-1745, suola-1794, scarpe-1791, scarpe-2229, calze-2112, orlo-2185,
maglia-scene-2451, parata-rosa-2452, parata-1163, pullman-1029, mappa-unica. budget-1631 (6 scene, programmi 64-71): verde da solo, la prima volta in parallelo era uscito con un errore di Node senza misure.
**Non girati**: gate completo, partita-vera, sentinelle, spalle-146, pelle-240 intero.
