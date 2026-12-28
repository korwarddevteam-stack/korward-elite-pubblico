# Giri 3423 e 3424 · PO-3650, PO-3651 — gol del compagno sul cross dell'eroe

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «gli highlights secondo me sono ancora migliorabili».

**Difetto** (partite vere, camera del gioco)
1. Seme 494 momento 7: il compagno segna di testa e resta fermo a braccia basse per tutta la festa, l'eroe esulta da solo.
2. Seme 495 momento 6 (punizione in area): il cartello dice «ASSIST! Olivares», a segnare è Spencer.

**Causa**
1. Sul cross chi colpisce è `crossRcvMesh`, azzerato quando il pallone entra; la festa cerca il marcatore solo in `passTargetMesh` (src/12).
2. Se il motore non ha nominato un ricevente, il nome del cartello esce a sorte da tutta la rosa (src/15) e il 3D sceglie per conto suo il compagno più vicino al pallone.

**Correzione**
1. 3423: il marcatore del cross resta ricordato (`_mar3423`) e fa la stessa festa del gol su passaggio; le braccia salgono da 0,1 s.
2. 3424: il nome esce fra i quattro uomini offensivi in campo e il 3D manda il pallone a lui se è a portata (24 u sulla testa del 2708, 30 u sulla scena di fascia del 364). Esito e probabilità non cambiano.

**Misura dopo**: braccia su a 0,3 s (prima mai); sulla punizione Declan Russell in campo e sul cartello (prima Spencer in campo, Olivares sul cartello).

**Guardiano**: `npm run marcatore-esulta-3423` (circa 3 minuti), rossi `__CPM_NO_G3423` e `__CPM_NO_G3424`.

**Verdi**: esulta-compagno-1995, marcatore-rete-3155, assist-marcatore-3166, marcatore-vero-3169, gol-compagno-2779, festa-ferma-3267, ricevente-cross-3121, secondo-palo-2780, test:logic, mappa-unica.

**assist-nome-98**: supera il quarto d'ora e non è mai arrivato al giudizio finale. Giocate a parte le sue tre partite «assist»: 10 assist con compagno nominato, 10 col nome giusto. Non giudicati D4, parte B e braccio rosso.

**Non girati**: gate completo, partita-vera. Resta: se il compagno scelto è fuori portata, colpisce ancora il più vicino e il nome può non coincidere.
