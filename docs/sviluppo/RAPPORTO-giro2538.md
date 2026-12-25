# Giro 2538 · PO-2765 · Le bandiere da vicino: stoffa, stemma e un tifoso che le regge

**Difetto.** Viste da vicino le bandiere erano di cartone: tinta piatta, asta grossa piantata fra i sedili senza nessuno che la reggesse, stemma solo su due disegni su otto. Le sciarpe alzate formavano rettangoli precisi, come una griglia.

**Cosa cambia** (`src/11`, `src/12`)
- **Stoffa** (`STOFFA2538`): pieghe calcolate pixel per pixel sulla stessa onda del telo, grinze dall'angolo cucito, orlo con la cucitura, trama. I dettagli fini svaniscono da lontano, così non sfarfallano.
- **Stemma**: scudo con la sigla anche sulla banda e sulla croce.
- **Asta** più sottile e tonda. Esce dal pugno del tifoso libero più vicino, che sta in piedi a braccia alte (`impugna2538`, restituita da `buildFolla129`). La cima resta alla quota di prima, quindi il maxischermo è libero come nel giro 1738.
- **Sciarpe**: gruppi dal bordo irregolare, con qualche vuoto.

**Costo.** Nessun disegno, texture, mesh o triangolo per tifoso in più.

**Guardiano** `bandiere-2538`: aste in mano a un tifoso 85 su 85 (senza il giro 9), luce fine sul telo 2,81 contro 0,93 (minimo 1,4 volte), pieno dei gruppi di sciarpe 0,57 contro 0,83, stessi triangoli e mesh. Rosso `CPM_ROSSO=1` / `__CPM_NO_G2538`.

**Guardiani ritoccati**
- `folla-1670` e `viso-2536` girano col 2538 spento in tutti i loro bracci: giudicano la gente, e bandiere e sciarpe nel riquadro annacquavano il confronto (1670 a 1,13 contro il minimo di 1,15). Soglie invariate; il rosso di `folla-1670` resta rosso.
- `pullman-tifo-1738` riconosce anche il nome nuovo dello shader.

**Strumento.** `foto-1670.mjs` inquadra una bandiera precisa: `CPM_VISTE=bandiera-m4` (p, m, g = taglia).

**Visto e non toccato.** Il tetto taglia la testa ai tifosi dell'ultima fila (inglese 7 su 440 campionati, moderno 14 su 820): c'era già prima. In parata e serata le bandiere hanno la stoffa nuova ma l'asta resta al posto del tifoso, non nel pugno.

**Controlli.** Verdi: bandiere-2538 (verde e rosso), tifo-1730, reazioni-1734, derby-1736, scene-tifo-1737, cartoncini-puliti-2472, folla-1670, leggero-2258, viso-2536 (verde), pullman-tifo-1738, mappa-unica, test:logic 81/81, budget-1631 di giorno. `tunnel-485`: tutti gli stadi stampati sono a posto, ma il giro è stato interrotto dal limite di 9 minuti, quindi non è un verde. `maxischermo-458` esce rosso, su un solo caso: provincia 3.000 di notte, pannello mai inquadrato (0 campioni su 90). Rifatto quel caso con `__CPM_NO_G2538`: identico, quindi non dipende da questo giro; causa non cercata, probabilmente dai giri degli stadi. Gli altri casi (inglese, tedesco, partita del PO, pioggia, scritte, bracci rossi) sono verdi.
Non girati: budget di notte e con la pioggia, sentinelle, mappa intera, telefono vero.
