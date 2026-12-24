# Giro 1637 — blocchi all'avvio degli highlight (7.999.678)

**Voce:** dal thread «carriere intere» (Actions 51525136365, 676 contro 670) blocchi in `hl_intro` di 2,0-3,4 s contro 1,8-2,2 s.

## Misura (banco v2, percorso vero, programmi compilati per fase)
- Sulla 670 negli highlight si compila 1 programma (Sprite). Sulla 678 da 1 a 3: in `hl_intro` un materiale di testa
  `l1705|pelle225SMDGOS|t470|s496|g556|w1047|o1056` (teste cotte dalla fila 470 con occhi 1796 e luci 1705), in `hl_result`
  un effetto a punti (ShaderMaterial degli highlight 1700-1706).
- Le teste cambiano materiale più volte durante ingresso e gioco fluido (varianti `…SMDGO` / `…SMDGOS`, ogni 7-14 s nell'ingresso,
  poi due cambi a 1 s di distanza a inizio cronaca). La ricompilazione a firma (src/12, giri 16/219) controllava ogni 20 giri da
  250 ms = 5 s: un materiale nuovo nato nei 5 s prima di un highlight si compilava al primo fotogramma dell'highlight.

## Correzione (src/12)
- Il controllo della firma dei materiali passa ogni 4 giri (1 s) invece di 20. Compila ancora SOLO quando la firma è cambiata,
  quindi il costo a regime resta il confronto della firma. Disegno, materiali e immagine invariati.
- Rosso: `__CPM_NO_G1637` (= controllo ogni 5 s).

## Guardiano `npm run compila-1637`
Partita sul percorso vero fino al gioco fluido; 4 volte la sonda aggiunge alla scena un oggetto nascosto con un materiale nuovo
(nessun fotogramma lo disegna: lo compila solo la ricompilazione a firma) e misura quando compare il suo programma.
- verde: 1291 / 309 / 378 / 478 ms (massimo 1,3 s, soglia 2 s)
- rosso: 1128 / 4273 / 3993 / 2704 ms (massimo 4,3 s)
Riga della MAPPA: src/12 e il file del guardiano. mappa-unica verde, test:logic 81/0.

## Prova sugli highlight (2 partite, 4 highlight)
- partita 1: in `hl_intro` solo Sprite (prima c'era la testa); la testa resta in `hl_result` (cambio di materiale caduto
  dentro l'highlight stesso, che nessun controllo periodico può anticipare).
- partita 2: in `hl_intro` solo Sprite.
Due partite sono poche (il banco è rumoroso): non dico che i blocchi spariscono, dico che il programma di testa non si compila
più in `hl_intro` quando nasce prima dell'highlight. Non confermato sul telefono.

## Resta
- Perché il materiale delle teste cambia due volte a inizio cronaca (`SMDGO` ↔ `SMDGOS`): una variante si potrebbe compilare una
  volta sola per partita. Da guardare nel giro dopo.
- Effetto a punti compilato in `hl_result`: precompilarlo con la scena degli highlight.
- Non girati: gate completo, partita-vera.
