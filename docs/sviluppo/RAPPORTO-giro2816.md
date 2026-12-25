# Giro 2816 · PO-3043 — Il campetto dove hai cominciato

Richiesta: Antonio, 25/12, scelta «Tutte e sette» sulle scene nuove della vita del calciatore. Questa è la sesta: torni nel quartiere, i ragazzini ti riconoscono e finisci a giocare con loro.

## Cosa vede il giocatore
Nella settimana della sosta c'era già il momento «Torni al campetto dove hai cominciato». Scegliendo «Gioco con loro finché fa buio» ora si vede la scena (9,4 secondi, si salta):
i ragazzini arrivano di corsa, tre tocchi veri (passaggio, sponda dell'eroe, tiro contro la porta dipinta sul muro) e un batti cinque.
Due versioni: di pomeriggio e all'ora dei lampioni. Dietro la rete c'è la città del primo club della carriera; se non la conosciamo, quella del club di adesso.

## Cosa non cambia
Testi, scelte ed effetti del momento (morale, popolarità, fatica) sono quelli di prima. Nessun campo nuovo nel salvataggio. «Due autografi e a riposare» non apre niente.
La scena passa dal registro delle scene speciali: non torna prima di 70 settimane e mai nella stessa versione due volte di fila.

## Dove
- `src/16`: `AMB2576.campetto`, `piede2816`, `_manica2816`, `primoClub2816`, testi e registrazione nella famiglia «gente».
- `src/18`: una riga dopo la scelta 0 di `wi_cal57_campetto`.
- Rosso: `window.__CPM_NO_G2816`.

## Misure (guardiano `campetto-2816`)
| Cosa | Valore | Limite |
|---|---|---|
| scarpa e pallone nei tre tocchi | -0,4 · -0,4 · 0,3 cm | 3 cm |
| mani nel batti cinque (nocca contro nocca) | 7,8 cm | 10 cm |
| metri per passo della corsa (eroe, ragazzini) | 1,75 · 2,02 | 1,2-3,2 |
| chiamate di disegno | 64-66 | 100 |
| dopo la chiusura | scheda grafica chiusa, geometrie 0 | |
Piega di gomiti e polsi guardata con `braccia-2576` (eroe e tre ragazzini, sei istanti): gomiti fino a 98 gradi di piega, polsi fino a 31.

## Trovato e corretto guardando da vicino
- Il gomito alzato bucava la manica dei ragazzini: la maglia si disegna un filo più larga, solo qui.
- Al batti cinque la mano del ragazzino restava chiusa e quella dell'eroe non arrivava: dita distese, punto d'incontro alla portata di entrambi.
- L'eroe fermo aveva le braccia dritte come bastoni: gomiti piegati di circa 23 gradi.

## Limiti
- Le ombre sotto i piedi sono le stesse macchie scure delle altre scene di questa famiglia.
- Un club senza riga nella tabella delle città mostra solo cielo e palazzi.
- Fluidità vista solo sul banco, non su un telefono.
