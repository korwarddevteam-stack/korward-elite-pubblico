# Presidenti con volti e corpi diversi
Voce nuova: ogni club ha il suo presidente (Antonio, 29/12/2026: «Il presidente delle squadre non deve avere sempre lo stesso volto, a volte è un po' cicciottello, a volte è magro slanciato»).

- Causa: per 252 club c'erano 5 ritratti e, in 3D, un corpo solo (1,79 m).
- Ora 32 ritratti (`tools/ritratti/presidenti.py`, inventati, ricavati dai nostri) in cinque tipi: cicciottello, robusto, normale, minuto, slanciato (`PRES_TIPI`, src/01). Il presidente si ricava dal club: niente campi nuovi nel salvataggio, mai due uguali nello stesso campionato, la Primavera ha quello della prima squadra.
- Il corpo segue il ritratto (`CORPI_PRES`, `panciaPres`, src/16) in firma, cena/auguri/grazie e spogliatoio: 1,73-1,88 m, giro vita diverso, abito e felpa compresi.
- Capelli grigi: con le luci di cena e spogliatoio uscivano celesti (distanza dal ritratto 10-18), corretti (`GRIGIO32`).
- Costo: 20-40 ms sul banco e 0,25 MB per il busto; volti già cotti come gli altri (32 file nel repo degli asset, ramo claude/project-thread-qnyvfq: da unire insieme).
- Guardiano `presidenti-volti` (verde + rosso `__CPM_NO_PRES32`); aggiornati `presidente-cena-3131` e `presidente-club-2620`.
- Un ritratto nuovo: riga in presidenti.py e in PRES_TIPI, poi teste-470-figurine.py, volti-488.py, visi-491.py --da 1001, visi-493.py, indice-volti.mjs, volti-pronti-3396.mjs.
- Limite: 32 presidenti per 252 club, quindi lo stesso viso torna in campionati diversi.
- Girati il 29/12 e verdi: presidenti-volti, presidente-club-2620, presidente-cena-3131, presidente-2588, presidente-3087, apertura-pc, firma-1019/1029/1178/1617/1754/2037/2386/volto-2446/cessione-3679, mani-firma-1882, volti-pronti-3396, visi-491/493, teste-470, tema-unico, mappa-unica, test:logic, save-compat, design-system, griglia-mobile, career-critical. chi-conta-3228 rosso una volta con tre prove insieme, verde da solo sul ramo e sulla base. Non girati: validate-situations e partita-vera (la partita non è toccata).

## Corpo e viso d'accordo (30/12/2026)
Voce nuova: corpo del presidente proporzionato al suo viso (Antonio, 30/12: «il presidente è disegnato male, mezzo ciccione e con le braccia strettissime», «inoltre non ha il viso da grassottello»).
- Causa: la pancia era una spinta del solo busto, larga sui fianchi e bassa; braccia e petto restavano da magro. E il tipo tondo toccava anche a ritratti asciutti (FC Tynes, nel video della cena).
- Tipi riguardati uno per uno sui 32 ritratti, che non cambiano: 6 tondi, 5 robusti, 10 normali, 5 minuti, 6 slanciati (`PRES_TIPI` e `presidenti.py`; cambiati 1007, 1009, 1011, 1016, 1020, 1022, 1024, 1031).
- `CORPI_PRES2` + `panciaPres`: pancia davanti e piu' alta, bordo della giacca sui fianchi, braccia piene attorno all'osso fino al polso. `_visoPieno`: guance, mascella e sotto il mento per tondi (pieno) e robusti (un terzo), a testa gia' cotta: i volti pronti restano buoni.
- Misure sul tondo (FC Zebre), prima e dopo: avambraccio 34,5 -> 43,2 mm, mascella (mezza) 63,7 -> 76,3 mm, vita 44,4 -> 34,7 cm. FC Tynes: vita 44,4 -> 26,7 cm.
- Vale in cena, firma e spogliatoio. Rosso `__CPM_NO_PRESCORPO`, guardiano `presidenti-volti` (parte D).
- Girati e verdi: presidenti-volti, presidente-cena-3131, presidente-club-2620, mani-firma-1882, presidente-2588. Poi anche teste-470 e teste-502 (verde e rosso); teste-470 con la pagina `teste-470.html` del ramo ejwpg9: quella di main resta appesa perche' non dichiara `_VESTE3791`, difetto precedente. presidenti-volti ora e' nella mappa. Non girati: catena generale, telefono.

## Braccio alla cena (Antonio 30/12 17:12 «ha il braccio troppo piccolo rispetto al corpo...il resto è ok!»)
Causa misurata su FC Tynes: `snellisci3900` assottigliava le maniche del 30% (solo del presidente, solo nella tavolata) e spalla-gomito-polso era il 28,7% della statura contro il 31,6% di una persona (de Leva 1996). Ora manica asciugata del 12% e braccio intero, mano compresa, piu' grande del 9% (`BRACCIO_PRES`, riscritto dopo la clip): 31,3% della statura, manica da 37 a 51 mm di raggio. Guardato ingrandito sui cinque tipi, da davanti e dai due lati. Solo nella tavolata: le altre scene del presidente non cambiano. Rosso `__CPM_NO_BRACCIAPRES`, parte E di presidenti-volti. Girati e verdi: presidenti-volti, presidente-2588 8/8. Non girati: catena generale, telefono.

## visi-2047 rosso sulla «firma» (30/12): era la prova, non il viso
Segnalato dal lavoro sui bambini, identico sulla 825. Due errori della prova: (1) soglia fissa (rosso > 150) scritta quando c'era un solo presidente chiaro, mentre il club di prova ora ha il ritratto 1011, di pelle scura (137 in scena, 166 nel ritratto); (2) la misura poteva cadere sul lampo del fotografo, quindi il viso «bruciava» per caso in uno dei due bracci. Ora il viso si giudica contro il ritratto di quel presidente (almeno il 72%), a lampo spento, su un presidente chiaro (verde e rosso) e su quello scuro. Misurato su sei presidenti: fra 0,83 e 0,95 del ritratto, mai bruciati. Quattro corse di fila verdi sulla firma. Il gioco non cambia. Nella stessa corsa completa resta rosso «parata B» (palpebre dei bambini 1,31 raggi contro 1,1, uguale a giro spento): riguarda le teste dei bambini, non toccato.
