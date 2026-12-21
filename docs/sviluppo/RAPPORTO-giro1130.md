# Rapporto giro 1130 (numero provvisorio: lo assegna il treno) — premiazione della Nazionale

Voce nuova: collaudo PO 21/12 sulla premiazione «Coppa delle Nazioni»: «Cammina sul posto! Deve stare fermo. Migliora anche la presa e la scena in generale» (poi: «Eroe»).

## Misure (sonda `tests/visual/misura-premio-1130b.mjs`, Nazionale, corpi accesi, anche con `__CPM_DT60` = aritmetica del telefono)
- Consegna e alzata del capitano: l'eroe stava ~4 s con le braccia al cielo e le mani VUOTE.
- Presa: il fondo vero del trofeo sta 0,10·scala SOTTO l'origine, la regola del volto (ALZA24) lo supponeva 0,25·scala sopra: la base copriva il viso.
- Salita sul podio all'inizio della festa: 2,7 u in 0,6 s, girato verso la camera, posa d'alzata ferma, canale «back» a peso 0,01-0,04: l'eroe scivolava all'indietro coi piedi che strisciavano. A podio raggiunto le gambe sono ferme (escursione 0,000 in alzata, anche a 60 fps).

## Correzioni (src/12)
- `__CPM_NO_G1130`: finche' la coppa non e' sua l'eroe applaude il capitano (`applauso577`, posa finale con le mani unite davanti al petto invece che alla bocca, vale per ogni applauso).
- `__CPM_NO_G1130B`: fondo del trofeo misurato una volta per tipo (Box3) e testa dall'osso; braccia tese sullo stelo (rete 132). Faccia coperta 0.
- `__CPM_NO_G1130C`: finche' non e' al centro del podio (`_sale1130`) l'eroe cammina girato dove va, con la coppa fra le mani; posa d'alzata e sguardo in camera quando e' sopra.

## Guardiani
Verdi sull'ultima versione: coppa-mani-191, passaggio-coppa-137, premiazione-132, festa-composta, esultanze-577, cerimonie-192 A·B·C.
cerimonie-192 D (parata, faccia 0,001) e' rosso identico sulla base senza queste modifiche: preesistente, non toccato.

Foto: project-files `giri/giro1130/` (presa-cmp, cmp2, salita-prima/dopo).
Fuori: capitano in primo piano davanti al podio (inquadratura), volti «ustionati» dopo il gol (in corso a parte).
