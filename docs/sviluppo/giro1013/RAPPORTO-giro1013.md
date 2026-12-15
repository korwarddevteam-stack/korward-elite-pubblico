# Giro 1013 — «Vai al prossimo momento» che racconta

Voce nuova (numero PO dal treno; il coordinatore indica PO-1202): Antonio 15/12 22:35 «migliora l'esperienza utente e grafica del vai al
prossimo momento, mentre "scorre" fai capire cosa è successo / sta succedendo.»; 22:35 «e pure il pulsante VAI non è molto intuitivo»;
22:36 «il recap a fine vai al momento è troppo condensato non si capisce quasi nulla, vista la richiesta precedenti riducilo».

## Cosa cambia (solo `src/18-career-app.jsx`, Home)
1. **Il tasto che fa partire** dice cosa fa: «⏩ Simula fino alla sett. N» (o «fino a fine stagione»), a tutta larghezza; «Annulla» sotto.
2. **Mentre scorre** la card mostra un pannello: «Sett. 4 / 6» e una barra d'avanzamento verso la fermata prevista, la fermata prevista
   in parole, una riga «adesso» che cambia a ogni passo (allenamenti · in campo contro X · il mister fa la formazione · passo alla settimana
   dopo), il «⏹ Ferma» subito sotto, poi le ultime 4 cose successe (partite simulate con V/P/S, avversario, risultato, tuoi gol/assist;
   scelte fatte da solo) che entrano con una piccola dissolvenza, e il conto «Finora 3 partite: 2 vinte, 1 persa · 2 gol tuoi».
   Le righe hanno quattro posti riservati: il pannello non cambia altezza. All'avvio il pannello si porta al centro dello schermo
   (il «Ferma» non resta sotto la barra di navigazione: lo ha trovato `ferma-salto`).
3. **Il riepilogo** alla fermata: titolo + una riga in parole («Saltate 5 settimane · 4 partite: 3 vinte, 1 persa · 2 gol tuoi.»);
   le scelte fatte da solo stanno chiuse in «▸ Scelte fatte da solo (N)».

Prestazioni: nessuno stato nuovo e nessun timer nuovo; il pannello legge `matchHistory` (dalla partenza) e le scelte della corsa che
c'erano già, al massimo 4 righe nel DOM. Corretto anche il conto quando `matchHistory` è al tetto di 200 voci (l'indice di partenza non
valeva più: ora si legge per stagione/settimana).

Rosso `__CPM_NO_G1013` = com'era.

## Prove
- Guardiano nuovo `npm run salto-1013` (412×915, tocchi veri): A tasto che dice cosa fa · B pannello in ≥90% dei campioni della corsa con
  settimana, «adesso», riga della partita con avversario e risultato uguali a `matchHistory`, conto «Finora» · C riepilogo ≤2 righe
  visibili, ≤90 caratteri, niente sigle V/N/P, scelte chiuse. **Verde** A/B/C; **rosso** (`CPM_ROSSO=1`) A, B e C cadono tutti.
- Verdi dopo la modifica: ferma-salto, momento-194 (letto da `textContent`: le scelte ora sono nel riquadro chiuso), salta-163, scena-pausa,
  home-335, agente-198, griglia-mobile, design-system, test:logic.
- Non girati qui: gate completo, partita-vera, career-critical, save-compat (nessun campo salvato nuovo: le scelte della corsa portano in più
  la stagione `s`, solo nello stato React della corsa).
- Foto prima/dopo 412 px: `salto-prima-dopo.jpg` (nella colonna «prima» la corsa era già finita: prima c'era solo «⏩ Avanti veloce · settimana N»).
  Sonda `foto-1013.mjs`.
