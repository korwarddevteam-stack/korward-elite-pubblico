# Giro 1197 · PO-1423 — serata di presentazione: la testa dell'eroe sopra le spalle in ogni momento del respiro

Via del coordinatore (21/12 23:11) dopo il rapporto del giro 1194: piccola correzione del collo e una misura stabile, senza alzare la soglia.

## Causa (dal giro 1194)
La nuca dell'eroe (base della testa davanti alle teste degli omeri, in frazione di altezza, metro di spalle-146) oscilla col respiro della posa (`vita`, spine_03 ±1,2°). Su 14 momenti valeva in media 0,0048, fra 0,0035 e 0,0062. È così almeno dalla 7.999.413. La soglia del giro 146b è 0,005: con 3 momenti il controllo veniva verde o rosso secondo la fase del respiro.

## Correzione (src/16, `_posa142`, dopo «collo e testa in asse col busto»)
Il collo ruota all'indietro di 4° intorno all'asse delle spalle. Il verso si sceglie misurando: avanti è la direzione dai talloni alle punte. La testa riprende il suo orientamento nel mondo, quindi il viso guarda dove guardava e il mento non si alza. Vale per tutta la fila della serata (`_posa142` serve solo lì). Rosso `__CPM_NO_G1197`; `__CPM_COLLO1197` dà i gradi ed è solo per la misura.

## Misura (14 momenti, sonda `_p1194.mjs`, non committata)

| | Media nuca | Minimo | Massimo | Collo visibile |
|---|---|---|---|---|
| prima (`__CPM_NO_G1197`) | 0,0048 | 0,0037 | 0,0062 | −0,0174 |
| dopo (4°) | 0,0027 | 0,0014 | 0,0038 | −0,0157 |

Foto `docs/sviluppo/giro1197/collo-prima-sopra-dopo-sotto.jpg` (provini di spalle-146: fronte, tre quarti, profilo). Di profilo, sotto, la testa sta un filo più sopra le spalle; da davanti non cambia niente.

## Misura stabile
- `spalle-146-scene.mjs`: `scenaPresentazione` accetta il numero di momenti (`nk`, default 3: spalle-146 non cambia).
- `misura-261.mjs` (braccio B di serata-261): 9 momenti, circa 11 s, cioè due o tre respiri. La mediana non dipende più dalla fase.
- Soglie invariate.

## Guardiano nuovo `npm run collo-1197` (riga src/16 della MAPPA)
- Verde: ogni momento sotto 0,005.
- Rosso `__CPM_NO_G1197`: la mediana sale di almeno 0,0012.
- Corsa: verde massimo 0,0037, rosso mediana 0,0051 contro 0,0031. ✓

## Altri controlli
- **serata-261 ✓.** Verde: B nuca 0,0027, deriva 0,0002, 54 campioni. Il rosso cade su A, B e C (B 0,0209).
- **spalle-146 ✓.** Sulla base senza correzione era ❌ con due rilievi: «presentazione: nuca 0,006 > 0,005» e la panchina alta già nota. Con la correzione è verde e i due rossi cadono.
- **test:logic** 81/0 · **mappa-unica** 0.
