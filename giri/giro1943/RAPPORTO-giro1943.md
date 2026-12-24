# Giro 1943 · PO-2170 — la Home ferma non lavora più (coriandoli del titolo)

## Misura (banco, CPU x1, salvataggio della stagione 12, sonda /tmp/sonde/riposo.mjs: 10 s di quiete per stato)
| Stato | CPU | rAF | disegni 3D | timer |
|---|---|---|---|---|
| Home ferma col riquadro «È matematica» (titolo da festeggiare) | 38-44 ms/s, di cui stile 15-16 ms/s | 0 | 0 | 1 intervallo da 1 s |
| scheda Classifica / Profilo / Club | 0-9 ms/s | 0 | 0 | lo stesso intervallo |
| Home senza coriandoli (prova a mano: iterazioni 1) | 1 ms/s | 0 | 0 | lo stesso intervallo |

Causa: i 40 coriandoli del riquadro del titolo aritmetico (src/18) avevano `infinite`. Il riquadro resta finché non si tocca «Festeggia»,
quindi la Home teneva acceso il ricalcolo dello stile per tutto il tempo. `will-change` non cambia nulla (49 ms/s, provato).

## Correzione
I coriandoli cadono quattro volte (15-25 s) e poi si fermano sopra lo schermo; l'effetto all'apertura è lo stesso. Le altre piogge di
coriandoli (fine stagione, trofeo, tributo) sono schermate a tutto schermo che si chiudono con un tocco: non toccate.
Rosso `__CPM_NO_G1943` = all'infinito come prima.

## Guardiano
`npm run coriandoli-1943`: verde 40 coriandoli all'inizio, 0 animazioni dopo 30 s, Home ferma 0 ms/s; rosso 40 animazioni dopo 30 s, 39 ms/s.
Riga nella MAPPA con src/18-10 e riga del proprio file.

## Catena grafica (solo src/18, JSX)
design-system verde · save-compat verde · career-critical verde · test:logic 81/0 · mappa-unica verde · griglia-mobile verde (14 schermate x 5 larghezze).

Non confermato sul telefono (dove il costo per secondo è più alto del banco).

Voce nuova: nessuna.
