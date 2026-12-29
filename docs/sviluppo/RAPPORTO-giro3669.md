# Giro 3669 · PO-3896 · Il salotto della convocazione si apre pronto

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
La lista del CT vista da casa (giro 3246, fase finale di Mondiale o Europeo) era una delle poche scene ancora montate al tocco: 8,1 s dal tocco alla scena (banco, processore a metà, scheda grafica simulata).
Preparata, restavano 1,9 s: la luce dei fuochi stava nel gruppo di casa; spento il gruppo per disegnare lo studio in TV, le luci passavano da 3 a 2 e nove materiali si ricompilavano sul primo quadro.

## Correzione
- src/18: quando la prima gara della fase finale è quella da giocare, il salotto si monta dietro la Home (chiave `salotto`); girare fra le schede non lo smonta, perché «Simula» sta nella scheda della Nazionale.
- src/16: copia nascosta e scena vera leggono lo stesso orologio (`pacco3669`), la fine la decide la scena vera. La luce dei fuochi sta nella scena, a intensità zero quando è spenta: numero di luci costante.
- La versione «fuori dalla lista», che si apre da sola, aspetta di essere pronta (al massimo 20 s) mentre la Home resta usabile.
- Rosso `window.__CPM_NO_G3669`.

## Dopo
0,6 s dal tocco. Pronta in 18-20 s di Home: prima si monta la serata dei premi, che nella stessa settimana viene prima.

## Controllo
`npm run pronta-3669` (A pronta · B finisce da sola · C niente senza fase finale), `:rosso` boccia solo A.
Telefono vero non misurato.
