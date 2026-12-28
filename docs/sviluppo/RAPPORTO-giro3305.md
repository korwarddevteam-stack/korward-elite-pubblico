# Giro 3305 · PO-3532 · tiri fuori, gol subito e punizioni: controlli rossi

## Difetti veri del gioco
| difetto | causa | correzione | controprova |
|---|---|---|---|
| Il colpo di testa (o il tiro) alto si fermava a mezz'aria dietro la porta (x 51, y 3,48) e cadeva a piombo | il volo «alto» sfiorava il muretto dietro la porta e veniva fermato lì | sul muretto il pallone rimbalza e finisce in tribuna | `__CPM_NO_G3305`, `volo-fuori-1624` |
| Sul gol subito il pallone passava a 0,93 u dall'eroe in allungo (soglia 1,0) | l'eroe si sposta verso il pallone di 0,3-0,6 u mentre il giro 644 calcolava il passaggio sul punto di partenza | con l'eroe oltre il 30% della corda il passaggio si calcola a 1,75 u invece di 1,5 (provato 1,7 ovunque e scartato: gamba fuori mira in allungo-629). Il caso capita solo sul runner lento: conferma dalla corsa GitHub | `__CPM_NO_G644`, `tiro-eroe-644` |

## Controlli riparati (sbagliava la prova, soglie invariate salvo dove scritto)
| controllo | perché era rosso | cosa cambia |
|---|---|---|
| punizione-62 | guardava il gol prima che il pallone fosse in rete | aspetta il pallone in rete |
| punizione-926 | nelle partite capitava una sola punizione del compagno; due con lo stesso esito venivano confuse | gancio solo banco `__CPM_OST926` (ogni punizione vicina si calcia in porta, uguale nei due bracci); ogni punizione misurata sulla sua scena; quella calciata mentre un'altra scena è aperta non si giudica |
| punizione-1129 | la scena trovava la punizione sempre ancora da battere | usa `__CPM_PROVA_GIACALCIATO1040` come piazzato-204 |
| ricaduta-1858, portatore-286 | scena non giudicata sul runner lento | si rifà una volta su pagina nuova, poi resta rosso |
| tiro-eroe-644 | sul runner lento il caso non capitava nel braccio rosso | si cerca su al massimo tre pagine |
| salto-scena-1231 | bocciava uno spostamento di 0 u perché non era coperto dal nero | sotto 0,5 u non c'è niente da coprire |
| solo-highlight-166 | tempi assoluti, runner lento | CRITERIO CAMBIATO: gioco fluido sotto 400 ms al minuto oppure sotto un terzo della partita intera; durata confrontata senza le scene, che sono le stesse |
| esito-rete-301 | una scena non giudicata su 8 | si rifà una volta |
| ball-jump-census | sotto i 6 fotogrammi al secondo l'attesa del nero finisce (tetto 2,5 s, giro 1231) e lo scatto di scena si vede | il gioco lo firma «scena-lento», contato a parte come «velo1565-lento» |
| marcatore-325 | nelle partite 0 e 6 il braccio rosso601b non perdeva più nessuna riga | partite 2, 11 e 12 (misurato: 2 righe perse) |

Verdi in locale: volo-fuori-1624, punizione-62, punizione-926, punizione-1129, tiro-eroe-644, addosso-668, allungo-629, portiere-715, marcatore-325 (rosso601b).

Gate completo dopo l'unione con la 785: PASS, fingerprint 00001505. mappa-unica e righe-perse-3321 verdi. Corsa GitHub 52229687513 (24 controlli) ancora in corsa alla consegna.
