# Giro 2064 (PO-2291) — testi delle carriere che vanno male

Mandato del coordinatore 24/12 15:40: carriere in difficoltà (panchina lunga, retrocessione, infortunio grave, prestito,
rescissione), stesso metodo su carriere vere. Solo testi: effetti e probabilità invariati.

## Misurato
Tre carriere vere (sonda misura-racconti-1480): riserva in un club che vince il campionato con distorsione di 14 settimane,
club di metà classifica, prestito in Lega B nella seconda stagione. Ripetizioni trovate:
- fine stagione «Questa stagione i premi sono andati ad altri…» identico ogni anno;
- infortunio lungo: 3 frasi per 14 settimane di aggiornamenti.

## Corretto
- src/16: la frase dei premi andati ad altri ha 4 forme, scelte dalla stagione.
- src/03: `_LUNGO1481` da 3 a 7 frasi.
Rosso `__CPM_NO_G2064` (testo e frasi di prima). Guardiano: testi-2057 bracci D e statico sui premi.

## Non un difetto
«Contusione in partita! Stop: 1 settimana» e poi l'eroe in campo la settimana dopo: è la sonda che clicca il primo pulsante,
«Forza il rientro (62% ricaduta)» (handleForceReturn, src/18). Regola del gioco, non toccata.

## Voce nuova
Nessuna delle tre carriere è retrocessa: la retrocessione vera e la rescissione restano da misurare (2065-2066).
