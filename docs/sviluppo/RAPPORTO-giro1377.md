# Giro 1377 (PO-1604) — tre difetti di testo e schermata trovati dal treno grande

1. **Articolo dei club al femminile** (lingua-1426 sul treno): «il Polisportiva Centro», «del Giovanili …».
   `artClub1426` (src/17) ora ha anche le forme femminili plurali; Polisportiva/Selezione/Rappresentativa/Società/
   Unione/Associazione/Virtus prendono «la», Giovanili «le». Rosso `__CPM_NO_G1377`. lingua-1426 controlla anche gli
   avversari dei provini; verde 22.297 testi composti, 0 errori; rosso 35 errori (`CPM_ROSSO1377=1`, nello script npm).
2. **Nome dell'avversario coi puntini nel riquadro del fischio finale** (testo-1232 su CI: «in casa contro Polisportiva
   Cent…» a 360 px col testo al 130%): il sottotitolo va a capo invece di troncarsi. Riga vecchia (15/12). Rosso
   `__CPM_NO_G1377B`.
3. **Tasto «Nuova carriera» tagliato di 3 px col testo al 200% a 360 px** (testo-grande-400 su CI): il contenuto del
   tasto puo' andare a capo. Non riprodotto in locale (caratteri o tempi del runner). Rosso `__CPM_NO_G1377C`.
