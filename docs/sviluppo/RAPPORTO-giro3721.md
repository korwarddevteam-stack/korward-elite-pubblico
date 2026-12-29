# Giro 3721 · PO-3948 — conduci e tira: il secondo difensore resta un passo dietro

**Richiesta** (Antonio, 27/12): «la preparazione dei gesti in generale», gesti piu' naturali negli highlights.

**Difetto** (partita vera, seme 595 hl 3, «Conduci palla al piede e tira», murato): due avversari inseguono l'eroe. Mentre lui carica il tiro il secondo gira intorno a tutti e due a meno di un metro, passa dentro il compagno e copre il calcio alla camera. In piu', in alcune corse, dopo il muro chi deve raccogliere il pallone resta fermo a un passo (1,2-1,3 u) fino alla fine.

**Causa.** (1) Il punto del secondo inseguitore sta fra l'eroe e la porta: ci va attraversando la mischia. (2) La regola che tiene libera la vista nella camera finale (giro 1806) spinge fuori chi sta andando sul pallone, se il pallone e' dentro quel corridoio.

**Correzione** (`src/12-three-match-view.jsx`, rosso `__CPM_NO_G3721`). Con due avversari entro 2,6 u sul tiro, il piu' arretrato corre 2,3 u dietro all'eroe e frena con lui; a pallone partito torna libero (se il tiro e' murato resta dietro, dal lato opposto al pallone). Chi va a raccogliere non viene spinto via dalla camera finale finche' non ha il pallone, salvo a meno di 2,5 u dall'obiettivo. Esito e probabilita' non cambiano.

**Misura.** Distanza minima del secondo difensore: dall'eroe 1,1 -> 3,0 u; dal compagno 0,8-1,0 -> 1,7 u. Visto con la camera vera: l'eroe si vede per tutto il calcio.

**Guardiano**: `secondo-dietro-3721` (verde + rosso, ~1 min).

**Verdi**: secondo-dietro-3721, murata-raccolta-3671, filtrante-gira-3674, murato-pallone-3630, murato-guarda-3646 (rosso una volta in parallelo, da solo verde), respinta-1686, largo-eroe-3255, compagno-tiro-3647, murata-2118, festa-libera-1806, corsia-tiro-2849, raccoglitore-1263, ladro-continua-3673, difesa-343, testa-murata-2933, mappa-unica, test:logic.

**Rossi gia' prima**: muro-1596; occasione-2082 (braccio rosso, uguale sulla versione precedente). **Instabile**: vista-compagno-2083, la scena gi57 da' da 13 a 52 fotogrammi coperti con questa versione (3 verdi su 5) e 13 e 18 sulla precedente (1 verde su 2); in gi57 il codice nuovo non scatta (testimone: zero volte).

**Non girati**: gate completo, partita-vera, career-critical (li gira il treno).
