# Giro 3723 · PO-3950 — finta persa: il compagno non passa in mezzo al duello

**Richiesta** (Antonio, 27/12): gesti piu' naturali negli highlights, «la preparazione dei gesti in generale».

**Difetto** (partita vera, seme 601 hl 3, «Finta e cambio di passo» persa): appena Okoro ruba il pallone il compagno Wright attraversa di corsa lo spazio di 1,6 u fra lui e l'eroe, corpo dentro corpo con tutti e due.

**Causa.** La regola che fa girare i compagni al largo di chi porta via il pallone (giro 3539) conosceva solo il vincitore degli interventi difensivi: dopo un dribbling perso restava spenta. E guardava solo chi scappa, non l'eroe che lo rincorre.

**Correzione** (`src/12-three-match-view.jsx`, blocco 3539, rosso `__CPM_NO_G3723`). Dopo un dribbling perso (o un tiro murato) chi scappa si legge dalla rincorsa dell'eroe (2322). Finche' l'eroe gli e' entro 3,2 u, i compagni girano al largo della coppia; nel dubbio passano dalla parte dell'eroe. Esito e probabilita' non cambiano.

**Misura.** Distanza minima del compagno dal segmento eroe-avversario: 0,06-0,17 -> 1,17-1,56 u; da chi scappa 0,4-0,5 -> 1,2-2,4 u. Guardato con la camera vera.

**Resta**: secondo il punto di partenza il compagno puo' passare dal lato della camera e coprire il pallone per un fotogramma o due della ripresa di controllo.

**Guardiano**: `compagno-duello-3723` (verde + rosso, ~1 min).

**Verdi**: compagno-duello-3723, rincorsa-corpo-3539, ladro-continua-3673, rincorsa-lunga-3580, ladro-scappa-3483, ladro-pronto-3579, murato-pallone-3630, testa-insegue-3631, murata-raccolta-3671, battuto-largo-3540, contrasto-davanti-3722, compagno-finta-3672, largo-eroe-3255, filtrante-gira-3674, mappa-unica, test:logic. Rossi una volta in parallelo e poi verdi da soli: murato-guarda-3646 (1 su 1), finta-reagisce-3420 (2 su 2, gia' nota come instabile).

**Non girati**: gate completo, partita-vera, career-critical (li gira il treno).
