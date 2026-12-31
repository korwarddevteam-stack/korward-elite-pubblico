# Giro 3949 · PO-4176 — il caricamento del tiro del compagno

**Richiesta** (Antonio, 31/12): «La girata di per sé ok, però poi il caricamento del tiro non è realistico. Tira quasi da fermo, come se tirasse sempre con la punta.»

**Difetto.** Dopo la girata (e dopo ogni stop) il compagno calciava senza caricare: gamba mai dietro, corpo fermo, punta del piede sul pallone.

**Causa.** Comune a tutti i tiri dei compagni: usavano la clip `kick` (0,46 s), montata 0,26 s prima del colpo. Misurata sulle ossa: la gamba non passa mai dietro al bacino, il busto ruota di 4 gradi, il bacino e' fermo.
L'eroe non ha il difetto: usa gia' `mx-strike-foward-jog` (due passi, appoggio, gamba dietro, frustata).

**Correzione** (`src/12-three-match-view.jsx`). I tiri dei compagni usano lo stesso tiro in corsa:
1. di collo da lontano, d'interno da vicino (sotto 12 u sempre, fra 12 e 19 u meta' dei giocatori); destro o sinistro secondo il giocatore. Scelte fisse, nessun sorteggio;
2. il calcio si monta 0,38 s prima del colpo, dentro lo stop o la girata gia' esistenti: la scena non si allunga;
3. il corpo avanza quanto la clip, e dall'appoggio in poi passa sopra il piede fermo (strada letta dal piede d'appoggio);
4. il pallone rotola dove arrivera' il piede.
Vale dopo lo stop, dopo la girata e sul tiro di prima da cross basso. Esiti, probabilita' e traiettorie non cambiano. Rosso `__CPM_NO_G3949`.

**Misura** (partite vere, politica assist, ossa disegnate):

| | prima | collo (1001 hl 3) | interno (1001 hl 1) | sinistro (1003 hl 3) |
|---|---|---|---|---|
| gamba dietro al bacino | 0,05 u | 0,65 u | 0,78 u | 0,81 u |
| corpo che avanza | 0,09 u | 0,97 u | 1,05 u | 1,14 u |
| busto che ruota | 4 gradi | 67 gradi | 70 gradi | 69 gradi |
| piede dal pallone al tocco | 0,36 u | 0,11 u | 0,11 u | 0,12 u |
| appoggio che scivola | 0,15-0,26 u | 0,05 u | 0,07 u | 0,08 u |

**Guardiano.** `npm run calcio-compagno-3949` (due bracci verdi e uno rosso), nella riga di src/12-13 della mappa.

**Guardiani adeguati.** piede-pallone-1887: il tiro nuovo tocca il pallone a 0,43 s di clip, non a meta' durata. girata-compagno-3914 e gira-pallone-2934: 3949 spento nei due bracci (giudicano la girata di riserva).

gol-compagno-veloce-2957: il braccio rosso balla (anche col 3949 spento: a volte il fotogramma cade dopo il rallentamento), ora si ripete fino a 3 volte; il braccio verde non cambia ed e' sempre verde (22,0-22,9 u/s, minimo 19).

**Verdi.** calcio-compagno-3949, girata-vera-3948, girata-compagno-3914, gira-pallone-2934, stop-1891, piede-pallone-1887 (7 scene, piede a 0,09-0,33 u), tiro-compagno-1888, tiro-compagno-2721, doppio-calcio-1885, testa-lontana-2966, gira-passi-3763, consegna-1892, consegna-2140, compagno-sbaglia-2141, molla-compagno-3484, marcatore-vero-3169, tiro-centrocampo-3653, frozen-mate, volano-366, accompagna-ripartenza-3913, parata-prato-3915, squad-react, gol-compagno-2779, gol-compagno-veloce-2957, gol-compagno-fermo-3532, palo-compagno-3859, finalizzatore-415 (un braccio per processo), mappa-unica, test:logic.

**Da sapere.** aim-latch: rosso alla prima corsa (134 rilasci), poi verde in 6 corse su 6, l'ultima da 400 s con gli stessi 19 rilasci del gioco senza 3949. La causa di quella prima corsa non l'ho trovata.

**Eroe, consegne e cross.** L'eroe non cambia. Calci d'angolo e passaggi battuti dai compagni tengono il gesto di prima.

**Non girati.** Gate completo, prove su telefono vero.
