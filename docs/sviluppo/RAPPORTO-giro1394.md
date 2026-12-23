# Giro 1394 · PO-1621 — il procuratore giudica i numeri secondo il ruolo

**Richiesta (coordinatore 22/12):** «testi contro fatti» sui dialoghi con l'agente.

## Difetto misurato (carriera vera, `misura-carriera-1353.mjs` con `VOCI=1 POS=Difensore`)
Il tema «rendimento» del procuratore (`agentAdvice`, src/06) giudicava ogni ruolo come un attaccante: sotto 0,35
gol+assist a gara «I numeri non stanno arrivando come speravamo» (colloquio `agentCheckinAsk` e riquadro Agente).
Un difensore con 2 gol e 1 assist in 8 gare (media voto 6,5) se lo sentiva dire in 10 settimane su 79; un
centrocampista in 8 su 79.

## Correzione
`rendScarso1394` (src/06): la soglia segue il ruolo con la scala già usata da `_ipRuolo153` (difensore 0,10 ·
centrocampista 0,225 · attaccante 0,35); a chi non è attaccante basta una media voto di stagione ≥6,6. Cambia
solo il tema del discorso: la voglia di muoversi (`muovi`) non lo legge.

## Guardiano
`npm run voci-1394`: A difensore 2+1 in 8 gare niente «rendimento» · B difensore senza contributi e media 6,0 sì ·
C difensore media 6,8 no · D attaccante 1 gol in 8 gare sì · rosso `__CPM_NO_G1394`: A e C tornano «rendimento».
Verdi anche agent-lifecycle, agent-relation, procuratore-772, procuratore-984, agente-198, test:logic (81).
Non girati gate e partita-vera (motore non toccato).
