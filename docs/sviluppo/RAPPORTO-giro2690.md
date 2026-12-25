# Giro 2690 / PO-2917 — chi fa pressing da fermo non corre sul posto

**Segnalazione** (thread realismo, 7.999.721, gi14 «Cross basso teso», riuscito, seme 42): nella mischia dopo il cross un difensore
(«3 Martinez») ripete il gesto di calciare con il pallone a 3-4 m.

**Misura** (banco gi14 seme 42, sonda per corpo: fase, gesto, clip, velocita'): il difensore non calcia. Ha montato `pressing582`
per tutto l'esito (6 s) restando quasi fermo (0-0,6 u/s, a 0,3-2,7 u dal pallone). La clip ha per base la corsetta; il giro 2617 ne
lega il ritmo alla velocita' con un minimo di 0,5, quindi da fermo le gambe continuano a correre: a schermo sembrano calci all'aria.
Su quattro corse il caso compare in tre (la messa in scena del banco cambia fra corse).

**Correzione** (src/12, prima del peso del gesto): sotto 1,6 u/s `pressing582` cede le gambe alla locomozione (da fermo e' la posa
da fermo), del tutto sotto 0,6 u/s, sullo stesso canale `_w89` della presa del portiere. `chiamata582` resta com'e' (il braccio
alzato e' il gesto). Lo scatto del giro 2687 (`_cyc2687`) non e' toccato. Rosso `__CPM_NO_G2690`.

**Guardiano** `npm run pressing-fermo-2690` (banco gi14 seme 42, due film per braccio, testimone `__CPM_G2690`): peso medio del
gesto sui fotogrammi da fermo, verde 0,00 contro rosso 0,91.

**Controlli**: gesto-corsa-2617 verde (0,41 contro 8,06), gambe-scatto-2687 verde (0,34 contro 2,17), mappa-unica verde.

**Video**: project-files `giri/giro2690/pressing-fermo-prima-dopo.mp4` (384×758, prima a sinistra).

**Non mio, segnalato**: l'attaccante 16 dopo il suo tocco resta col gesto di disappunto accanto al pallone che rotola piano
(conclusioni dei compagni).
