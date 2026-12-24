# Giro 1837 (PO-2064) — riga arancione fra fronte e capelli

Richiesta: «migliora tutti i dettagli 3D».

**Difetto.** Nello spogliatoio, da vicino, fra la fronte e i capelli del protagonista correva una riga giallo-arancione, piu' chiara della pelle. Si vedeva su tutti i volti provati, di piu' con i capelli scuri.

**Causa (letta nel codice e misurata).** In `_materiale470` (src/16) la luce della pelle ha un fattore per scena (nello spogliatoio 0,44-0,69) e quella dei capelli resta a 1. Le due si mescolano con la maschera della chioma, che scende di qualche millimetro sulla fronte: li' la pelle prendeva la luce dei capelli. Lo stesso difetto era stato tolto nel giro 1081 solo per l'ufficio (`h1311`).

**Correzione.** Dove il colore e' pelle, la maschera non conta: il peso dei capelli scende con la vicinanza del colore a quello della pelle del volto (`h1837`). Vale fuori dalla partita, solo se i due fattori distano piu' di 0,15. Partita e ufficio: stesso programma di prima. Nessuna trama in piu', nessun modello toccato.

**Guardiano** `npm run fronte-1837` (riga src/16 della MAPPA): tre volti, tre angoli, stessa posa con l'orologio finto. Misura i punti chiari piu' luminosi del resto della pelle, per mille.
- verde: 1,4-4,2 · rosso `__CPM_NO_G1837`: 13,3-30,7 · soglia 8.

**Provati verdi in sessione:** ufficio-1311, attaccatura-414, teste-470, capelli-1798, lod-testa-1749, mappa-unica. Guardati a occhio spogliatoio, ufficio, autografi, festa e otto volti (biondo, castano, nero, ricci, pelle scura). **Non girati:** ritiro (fotografato no), catena completa, pelle-240: al treno.

Foto: `giro1837-prima-dopo.jpg` (sinistra prima, destra dopo; nella prima riga la posa e' un po' diversa).

Voce nuova: riccioli neri su chi ha i capelli castani (seconda riga della foto): non toccati qui, prossimo giro.
