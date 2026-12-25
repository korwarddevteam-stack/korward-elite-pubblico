# Giri 2750-2751 · PO-2977/2978 — test critico 7.999.719 (giocatore nuovo)

Percorso: creazione, tre provini, offerte, prime cinque settimane di Primavera, toccando come un giocatore (sonda col tocco vero
sul tasto più grande in cima). 360×640 col testo +30%: 124 + 134 tocchi; 384×758: 56 + 132 tocchi. Nessun errore di pagina.

## 2750 · PO-2977 — la linguetta dell'ammonizione copriva la carta della scena
Visto nei provini 1, 2 e 3 (foto `giro2750/linguetta-prima-719.png`) e segnalato dal thread di prova sulla 719: «RAIMONDI AMMONITO · 19'»
scendeva sopra «LA TUA GIOCATA», il titolo e il tasto ⏩. Correzione (src/15): una linguetta lanciata mentre la carta della scena è
aperta (hl_intro/hl_move/hl_choose) aspetta la fine della scelta e scende 0,7 s dopo; se coro e linguetta sono in campo insieme, quella
arrivata per seconda si posa sotto l'altra. Rosso `__CPM_NO_G2750`. Gancio di solo banco `__CPM_SOVRA2750`.
Guardiano `npm run linguetta-2750`: verde 3 scene su 3 (la linguetta scende dopo la scelta), rosso 3 scene su 3 sopra la carta.
In gioco fluido il coro sta più in basso (misurato: linguetta 72-125, coro 210-274): il caso del coro sopra la linguetta era dentro la scena.

## 2751 · PO-2978 — «GIOCA VS FC EMP…» nella card Prossima
Il tasto principale accanto a «Simula» tagliava il nome dell'avversario coi tre puntini, anche a 384×758 col testo normale (contro la
regola del giro 182). Correzione (src/18, `vs2751`): la riga «vs …» scende la scala dei nomi (intero → U19 → senza sigla → nome corto)
finché ci sta. Rosso `__CPM_NO_G2751`. Guardiano `npm run vs-2751` (save-1457, 360/+30, 360/+100, 384, 412/+30): verde «vs Spezzino» /
«vs Spezzino U19» senza traboccare, rosso 4 taglie su 4 traboccano.

## Visti e lasciati (non difetti, o scelte già prese)
- Titolo «Prova sufficiente» con voto 8: segue la misura delle offerte dei tre provini (giro 915), non il voto della partita. Da
  decidere col PO se cambiare la parola.
- «Empolese U19» nel calendario e «Empolese Primavera» nella card: scala dei nomi PO-396.
- Fotogrammi neri subito dopo una scelta: lo stacco nero della regia (in partita vera 1 fotogramma nero su 80).

**Verdi:** linguetta-2750, vs-2751, sovra-1987, hud-voci, coro-1302, barra-1939, griglia-mobile, design-system, test:logic,
save-compat, career-critical, mappa-unica. **Non girati:** gate completo 14/14, partita-vera.
