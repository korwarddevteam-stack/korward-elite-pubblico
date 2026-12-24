# Giro 1740 / PO-1967 — la pelle non buca piu' maglia e pantaloncini

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D». Area: calciatori visti da vicino.

**Cosa si vedeva.** Da vicino, su tutti i corpi: toppe rosa su maniche, petto e cosce.
**Causa.** Sotto la stoffa il modello porta il corpo intero (petto, spalle, cosce), su ossa diverse dalla stoffa: in posa le superfici si incrociano. Le teste
dell'eroe (file a parte) portano un secondo collo.
**Correzione.** Al caricamento si tolgono i triangoli tutti coperti (collo 2 cm sotto il colletto, braccia 4 cm dentro la manica, cosce 6 cm sopra l'orlo);
la striscia che resta rientra di 1-3 cm. Le cosce solo a chi porta i calzoncini: tuta e abito le riprendono intere. Un solo passaggio al caricamento,
meno triangoli da disegnare, nessun costo per fotogramma.
**Misura.** Pelle che buca la stoffa: dallo 0,29-0,35% allo 0,001-0,003% (16-17 corpi, premiazione e highlight, 4 lati).
**Guardiano** `npm run pelle-1740` (verde + rosso `__CPM_NO_G1740`), nelle righe src/12|13 e src/11|17 della MAPPA. Conta anche le punte sopra le spalle.
**Provati verdi:** pelle-1740 verde e rosso, orlo-1586, maglie-1585, guanti-201, polsini-1105, bimbi-1095, infermiera-1049, mister-tuta, test:logic 81/81, mappa-unica.
orlo-1586, maglie-1585, guanti-201, polsini-1105, bimbi-1095 e mister-tuta sono stati girati PRIMA dell'ultimo ritocco al collo; dopo il ritocco: pelle-1740, infermiera-1049 e foto.
**Rosso gia' presente prima:** scambio-1031 (mano a 12 u/s, maglia che non pende): identico con la correzione spenta.
**Non girati:** gate completo, partita-vera, sentinelle (al treno).
**Foto:** corpi-1740-prima-dopo-412.jpg. Sonda dei primi piani: `tests/visual/vicino-1740.mjs`.

Voce nuova: scambio-1031 rosso (maglia passata di mano che non pende, mano a scatto).
