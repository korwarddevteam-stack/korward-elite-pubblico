# Giro 3552 · PO-3779 — l'ombra sotto i piedi si prepara prima dell'apertura

Censimento: scene aperte una alla volta, si guarda che cosa la scheda grafica prepara a scena gia' visibile (banco, senza la preparazione dietro la Home).
Quasi tutte aprono con tutto pronto. Il ritardo piu' ripetuto erano le orme sotto i piedi (`orme2900`): spogliatoio, spogliatoio grande, firma, Primavera, presentazione,
le tre interviste a bordo campo, Natale. L'oggetto nasceva nascosto e chi prepara i programmi sotto il velo salta cio' che non si vede.

Correzione (src/16): resta acceso con zero orme, che non disegna niente, fino alla prima orma. Rosso `__CPM_NO_G3552`.
Dopo: nessuna di quelle scene prepara piu' le orme a scena aperta. Il singolo ritardo valeva 11-118 ms sul banco (scheda simulata); telefono vero non misurato.

Guardiano `npm run programmi-apertura-3552` (riga src/16, ~1 minuto): 4 scene verdi, rosso in 3 su 4.
Verdi: orme-2900, piedi-notte-2877, ombre-pullman-3124, design-system, test:logic, mappa-unica. Non girati: gate, partita-vera, sentinelle, spalle-146, pelle-240, career-critical.

## Visto e lasciato
- InterviewStage3D (il blocco peggiore del censimento, 849 ms) e' codice morto: nel gioco si apre solo col rosso `__CPM_NO963`.
- Pullman, aereo, gala e sorteggio aperti senza preparazione hanno il primo disegno pesante; nel gioco pullman, aereo e gala si preparano prima (3464, 3466).
- Parata: sciarpe e corpi della folla entrano dopo il velo solo se non era stata preparata.
