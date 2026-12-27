# Giro 3269 · PO-3496 · nessun giocatore sparisce mentre e' inquadrato

**Misurato** (banco `sparisce-1889`, sette scene): in cinque scene su sette, a fine azione, uno o piu' giocatori si spegnevano in mezzo al quadro.

**Causa**: il risparmio del giro 1889 spegne chi e' fuori dall'inquadratura, ma guardava solo la camera della regia. Il fotogramma disegnato viene poi girato e allargato per tenere dentro l'eroe: chi era ai bordi della regia era ben visibile a schermo.

**Correzione** (`src/12`, blocco «giro 1889»): resta acceso anche chi sta dentro l'ultimo fotogramma disegnato. Rosso `__CPM_NO_G3269`.

**Dopo**: zero sparizioni nelle sette scene.

## Prove riallineate (il gioco era giusto, sbagliava la prova)

| Prova | Perche' era rossa | Ora |
|---|---|---|
| arrivo-tiro-1809 | col rosso il caso non nasceva piu' in quelle scene | scene scelte fra 110 azioni |
| palo-2135 | dal 2206 e dal 3122 la camera resta dietro l'eroe | confronto con quelle due spente, piu' un braccio sul gioco com'e' |
| palo-compagno-2273 | gi108 dipendeva dalla durata della scena prima | 8 s a scena |
| mischia-2702 | l'attaccante resta piu' vicino al pallone | si misura il tempo fra tocco mancato e arrivo del difensore: 14 contro 31 fotogrammi |
| fiato-2683 | l'esultanza col pugno non usciva piu' dal sorteggio | la chiede la sonda: fermo 0 s contro 0,56 |
| tre-lati-2685 | la partita del seme 304 non dava piu' il caso | scene forzate gi62 e gi63: 5-6 contro 27-28 fotogrammi in fila |

pallone-naturale-2543: rosso una volta per il braccio di controllo (33,5 contro la soglia di 34), poi verde quattro volte su quattro.
