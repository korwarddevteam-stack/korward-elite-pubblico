# Giro 1207 (numero provvisorio) — classifica-259: quattro ordinamenti della classifica fuori dalla funzione unica

## Rimisura sulla 7.999.528
Verde e rosso del guardiano erano a posto: stessa posizione su tutte le schermate, e il rosso vede posizioni diverse. Il rosso del guardiano veniva solo dalla parte statica: «residui 06:611, 08:532, 08:553, 18:14080».

## Causa: è il gioco
Quattro punti ordinavano la classifica con un comparatore scritto a mano invece di `ordinaClassifica259` (src/09). È il difetto che il giro 259 aveva chiuso: schermate che non si mettono d'accordo sulla posizione.
- src/06 `postiEuropa`: chi va in Europa dalla classifica vera.
- src/08 `lottaSalvezza394` e `dentroOFuori394`: la lotta per non retrocedere (PO-394, aggiunta il 21/12).
- src/18 Home: la riga con la posizione dell'eroe.

Oggi i comparatori danno lo stesso ordine della funzione unica (punti, differenza reti, gol fatti). Se la funzione unica cambiasse, però, questi quattro punti resterebbero indietro.

## Correzione
I quattro punti ora chiamano `ordinaClassifica259(…, comparatore di prima)`. Col rosso `__CPM_NO_G259` tornano al loro ordinamento di prima, come gli altri punti del giro 259.

Il test logico `salvezza-394` valuta src/08 da solo, quindi ora carica anche la funzione unica da src/09.

## Misura
- classifica-259: ✅ (verde stessa posizione ovunque · il rosso vede · statico ok). Prima: ❌ statico NO.
- test:logic 81/0. Prima della correzione del test erano 76/5: cadeva salvezza-394, che non trovava la funzione.
- save-compat ✅.
- career-critical ✅.
