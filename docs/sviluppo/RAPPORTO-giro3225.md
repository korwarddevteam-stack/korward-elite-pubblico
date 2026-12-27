# Giro 3225 · PO-3452 — l'attesa di una scena 3D riempie il suo riquadro

Difetto visto dal robot giocatore sulla 7.999.771 (384×758): all'apertura della riunione tecnica lo stadio dell'attesa era una scheda larga circa metà schermo in mezzo al nero, coi testi del mister già sotto.

**Causa.** `sfondo2797` disegna il luogo alto il 74% del riquadro. Il disegno ha proporzioni 400:520: a tutto schermo copre la larghezza, in un riquadro basso (riunione: 384×510) no. Valeva per tutte le scene 3D fuori dal campo, sia nell'attesa «Ci siamo quasi» (`_schermo2756`) sia in quella coi modelli in arrivo (`copri233`, `AttesaScena1175a`). Anche a tutto schermo restava scuro il quarto in basso.

**Correzione** (`src/17` `sfondoPieno3225`, `src/11` `_g3225`): sul telefono il disegno copre tutto il riquadro; pallone e titolo stanno nel cielo del disegno, non sulla folla; il velo scuro è più fitto in basso solo dove ci sono titolo, consiglio e barra. Da 700 px in su niente cambia (il disegno era già a tutta altezza e si ripeteva di lato). Rosso `__CPM_NO_G3225`.

| Punti del colore di fondo | Prima | Dopo |
|---|---|---|
| Riunione vera, tutto il riquadro | 47% | 4,6% |
| Riunione vera, fasce laterali | 100% | 4% |
| Riquadri alti 230-758, tutto | 30-76% | 4,6-10,7% |
| Modelli in arrivo, 340 e 510 px, fasce laterali | 100% | 21% e 26% |

Il 21% e il 26% sono le tribune scure sotto il velo, non una fascia vuota (foto guardate).

**Guardiano:** `npm run attesa-piena-3225` (~25 s, verde e rosso insieme), in MAPPA su `src/11`, `src/17` e `src/16`. Accende la grafica che vede chi gioca (`__CPM_G2794`): sul banco di prova è spenta, e `nero-2756` per questo non vedeva il difetto.

Prima stesura bocciata da `quadro-2797` (cielo liscio per il 27% dello schermo nell'attesa della notte prima): da qui il titolo nel cielo e, coi modelli in arrivo, il disegno non ingrandito.

**Provati:** quadro-2797 (verde e rosso), nero-2756 verde, riunione-2789, avvio-233, attesa-1175a, ritocchi-302, design-system, mappa-unica, check-src identico, carico-3033 (da solo; insieme ad altri aveva due tempi oltre il limite). Il braccio rosso di nero-2756 non separa più sull'ingresso nell'highlight: succede uguale su main 771, non dipende da questo giro.

**Misurato e lasciato:** sei scene col processore quattro volte più lento (firma, matrimonio, gala, infermeria, spogliatoio, scuola). Il velo si alza coi corpi in scena; al matrimonio due invitati di lato entrano 6 s dopo, al gala i presentatori entrano in luce dopo qualche secondo (scelta del giro 3102).

**Non girati:** gate, partita-vera, sentinelle, memoria.
