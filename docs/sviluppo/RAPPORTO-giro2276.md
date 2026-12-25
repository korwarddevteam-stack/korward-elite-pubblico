# Giri 2276 e 2277 — camera dell'esultanza e calcio d'angolo

Voce nuova (PO-2503): esultanza dell'eroe, la camera resta alta per tutta la scena.
Voce nuova (PO-2504): calcio d'angolo sull'eroe e finale sull'eroe, la camera gira di scatto.

## 2276 / PO-2503 — esultanza
- Misurato (partita vera seme 1, primo gol): il giro 2204 alza la camera a 3,5 u finché c'è un corpo da scavalcare; un compagno in corsa accanto a lei la teneva su per tutta l'esultanza.
- Ora chi corre a più di 3 u/s non conta come ostacolo. Quota mediana 3,5 → 1,1-1,3 u.
- Guardiano `alta-2276`, rosso `__CPM_NO_G2276`.

## 2277 / PO-2504 — calcio d'angolo e finale
- Misurato (partita vera seme 23, settimo saliente, testa da calcio d'angolo): 242 gradi al secondo mentre il pallone è in volo. Due cause:
  1. la regia «eroe e pallone» (96a D3) mollava il pallone in un quarto di secondo;
  2. la rete che tiene il pallone nel quadro arretrava il bersaglio di 30 u quando il pallone passava accanto alla camera.
- Ora il peso cala lungo tutto il volo e le reti sul pallone aspettano che sia arrivato: 103 gradi al secondo.
- Finale sull'eroe dopo un'azione fallita: lo sguardo tornava sull'eroe mentre la camera gli girava attorno (190 gradi al secondo). Ora prima lo sguardo, poi il giro: massimo 138 nella partita intera.
- Guardiano `giro-cross-2277`, rosso `__CPM_NO_G2277`.

## Controlli riparati (nessuna soglia abbassata)
- Il giro 2253 ridistribuisce le scene dell'eroe: i guardiani su partita vera col seme fisso trovavano un'altra azione. `__CPM_NO_G2253` nei due bracci di: palo-compagno-2273, testa-fuori-2274, respinta-lunga-2275, esito-parata-2207, cross-lungo-2116, testa-2086, primo-piano-1700, gol-1701, ritmo-1979, cross-area-1281.
- sopra-i-corpi-2204: gol 77, 41, 1, 2 al posto di 1, 11, 61, 5 (nessun corpo passava più vicino in due di quelli).
- parata-porta-2206: gi1 al posto di gi2, e il rosso spegne anche il 2277.

## Limiti
- Se un giocatore in corsa taglia la strada alla camera quando è già scesa, può coprire l'eroe per un decimo di secondo (visto una volta su gi0, tre fotogrammi).
- Con le scene di oggi (2253 acceso) il seme 7 di cross-area-1281 dà un solo cross, col pallone nel quadro nel 68-71% dei fotogrammi; uguale col 2277 spento. Da riguardare.
- Fluidità sul telefono: non posso confermarla dal banco.
