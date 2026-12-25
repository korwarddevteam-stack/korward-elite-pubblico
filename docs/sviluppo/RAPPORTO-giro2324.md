# Giro 2324 (PO-2551): braccia degli altri giocatori e dell'arbitro

Richiesta: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Misura
Dieci azioni al banco, corpi accesi, 60 fotogrammi per secondo di scena, vista 384×758. «Scatto» = un osso del braccio gira di oltre 20 gradi in
un fotogramma e almeno 10 più dei vicini, su un corpo dentro l'inquadratura.

| Stato | Scatti in quadro |
|---|---|
| prima | 172 |
| con il raccordo del giro 2316 (ramo dei tiri, vale per tutti i giocatori di movimento) | 39 |

Dei 39 rimasti, i due più forti (95 e 99 gradi) erano dell'arbitro sui falli gi31 e gi137. Degli altri, quasi tutti sono fra 21 e 56 gradi su corpi
a 29 unità o più dalla camera: non toccati.

## Causa e correzione
L'arbitro col braccio teso cambia posto (`r75`): il conto del braccio riparte e il peso passava da 1 a 0 in un fotogramma. Ora il peso scende al
massimo di 1 ogni 0,3 s di scena (`_k2324`, src/12); fuori dall'esito si azzera subito. Rosso `__CPM_NO_G2324`.

## Un filtro per corpo
2316 (`_liscio2316`) vale per i giocatori di movimento, 2323 (`_racc2323`) solo per i portieri: non si sommano. Anche il passo dei piedi ha una
regola per corpo: 2268 ai portieri, 2315 agli altri.

## Costo
Tempo di calcolo sul banco, 3 azioni: 2316 fra 0,043 e 0,054 ms a fotogramma (tutti i corpi), 2323 fra 0,014 e 0,015 ms. Non misurato su un telefono.

## Guardiano
`npm run arbitro-braccio-2324`: verde 17,6 e 18,4 gradi, rosso 94,2 e 98,0 (soglie 35 e 60).

## Controlli
Verdi: validate-situations, replay, test:logic, mappa-unica, arbitro-braccio-2324, braccia-portiere-2323, testo-fallo-1699, rialzo-1698.
Tre guardiani erano rossi solo sul braccio rosso, perché le correzioni unite si coprono: `portiere-fluido-2268` spegne ora anche 2314,
`corpo-tiro-2314` anche 2268, 2268B, 2271B e 2272, `scatto-1591` anche 2271B. Soglie invariate, tutti e tre verdi. `scatto-1591` ha il braccio
rosso vicino alla soglia (4,08 contro 4): può tornare instabile. Non girati: partita-vera, career-critical, design-system.
