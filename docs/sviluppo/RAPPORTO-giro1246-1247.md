# Giri 1246-1247 (PO-1473, PO-1474) — pop-up e avvisi

## 1246 · censimento in stagione vera (sonda `tests/visual/censimento-popup-1246.mjs`)
Una stagione intera con gli handler veri (`__CPM_CAREER.step`), il giocatore chiude ogni finestra col tasto del piede; dopo ogni passo
si rileva tutto ciò che sta sopra la schermata. Quattro configurazioni: 360x800 e 412x915, testo normale e +30%.

| config | finestre/avvisi diversi | max insieme | chiuse a mano | chiuse d'ufficio |
|---|---|---|---|---|
| 360 normale | 39 | 1 | 55 | 0 |
| 360 grande | 36 | 1 | 52 | 7 |
| 412 normale | 42 | 1 | 53 | 0 |
| 412 grande | 37 | 1 | 50 | 0 |

Cosa va: una finestra alla volta (l'arbitro 1160 regge), tutte le finestre di gioco passano dal Modal del kit.
Difetti, dal più fastidioso:
1. **Offerta ufficiale**: contenuto 1,3-1,9 schermi, Rifiuta/Accetta/Ci penso SOTTO la piega (3-4 tasti fuori). → giro 1247.
2. Verifica trimestrale e «Il mister ti cerca»: risposte alte meno di 40 px, «Rimanda a dopo»/«Annulla» scritte come testo semplice. → giro 1248.
3. Gli avvisi (toast, ~20 a stagione: risultati, mercato) si posano sopra la striscia «Sostieni il progetto / Idee e feedback». → giro 1249.
4. Stili di testa diversi fra le finestre (offerta, intervista, impulso, verifica): da valutare dopo.

## 1247 · scelte dell'offerta sempre a vista
Rifiuta / Accetta / «Ci penso» passano nel piede fisso del Modal (sticky, giro 1160). `data-cpm="offerta23"` ora sta sul pannello
(contiene anche il piede), il corpo è `offerta23-corpo`. Rosso `__CPM_NO_G1247` = tasti in fondo al contenuto come prima.
Guardiano `npm run offerta-1247`: verde 4/4 configurazioni a vista, rosso 0/4.
Catena grafica: test:logic, design-system, save-compat, griglia-mobile, career-critical verdi; scelte-201 e resto-910 verdi.
modali-1160: rosso 1 volta su 3 sul ramo (una sovrapposizione con intervista231, sonda con `Math.random`), verde 2 volte su 2 su main: instabile, non legato all'offerta.
Prima e dopo: project files `giri/giro1247/offerta-prima-dopo.jpg`.
