# «Vai al prossimo momento» a 8 settimane alla volta

Richiesta di Antonio, 01/01/2027 01:41 (Roma): «il vai al prossimo momento deve essere limitato a 8 settimane alla volta».
Voce nuova: numero di giro e PO da assegnare dal treno.

## Cosa fa adesso
- Un tocco porta avanti il calendario di **8 settimane al massimo**. Se prima arriva un momento vero (partita chiave, mercato,
  chiamata, infortunio, fine stagione…) si ferma lì come prima; se no si ferma nella Home alla settimana di partenza + 8, prima
  di viverla, col riepilogo «Com'è andata in 8 settimane» (motivo «otto settimane»: «Sono passate 8 settimane: tocca di nuovo
  per andare avanti»). Un altro tocco riparte con altre 8.
- La partita chiave che cade proprio nell'ottava settimana si ferma sulla partita, come prima.
- Vale da infortunato, dopo una pausa per una scena 3D (le settimane contano dall'inizio del tocco), dopo una fermata e con
  l'app riaperta (la corsa non sopravvive alla riapertura: il tocco nuovo riparte da dove sei). La stagione non si attraversa
  (la corsa si ferma a fine stagione già da prima), quindi vicino alla fine dice «fino a fine stagione».
- Testi veri: freccia «Salta verso sett. N», tasto della Home, conferma («Fino alla sett. N» / «⏩ Simula fino alla sett. N»),
  riga «Al massimo 8 settimane alla volta: mi fermo alla sett. N, K partite simulate prima.», barra della corsa («Fermata
  prevista: settimana N»). Prima, senza partite chiave, promettevano «fino a fine stagione».
- Da infortunato l'anteprima non promette più una partita chiave che cade durante l'infortunio (la corsa la simula e non si
  ferma): prima diceva «stop alla partita chiave, sett. 7» e si fermava alla 13.

## Dove
- `src/18-career-app.jsx`: `SALTO8`/`_g8s()` (accanto a `_g2120`), `_saltaPrev163` (campo `lim8`), fermata nella corsa prima di
  «fine stagione», `prev1013` all'avvio, testi di freccia/tasto/conferma/barra, `AZIONE1243` e `_MOT`.
- Rosso: `window.__CPM_NO_G8SETT` = senza limite. Nel banco è spento salvo `window.__CPM_G8SETT` (decine di sonde corrono fino a
  fine stagione, stesso schema di `__CPM_G2760`).

## Prove (sul banco, 01/01)
- Guardiano nuovo `npm run salto-8sett` (verde + rosso), nella riga `src/18-|src/10-` della MAPPA: 12 corse (club di vertice con
  pagina riaperta a metà corsa, club di metà classifica, infortunio di 14 settimane, partenza alla sett. 33). Verde: nessun tocco
  oltre 8 settimane, fermate «otto settimane» esatte (10→18, 5→13), tasti mai oltre partenza + 8. Rosso: 10→19 e 5→19 bocciati.
- Verdi: salto-1013, salto-1101, salto-1457, pausa-1242, corsa-una-3112, freccia-2760, test:logic, mappa-unica.
- Non girati: gate completo, partita-vera, career-critical, save-compat (nessun campo salvato nuovo). Li lascio al treno.
- Foto (grafica del filo, 360 e 412 px): `/mnt/project-files/giri/salto-8sett/`.

## Resta com'era (visto, non toccato)
- L'anteprima della partita chiave è «con la classifica di oggi»: la corsa a volte si ferma prima (sett. 9 invece di 10) perché
  la classifica cambia strada facendo.
- Con la grafica del filo la verifica trimestrale del mister è una scena che mette la corsa in pausa finché non rispondi (in ogni
  tratto di 8 settimane ne cade una, settimane 8/16/24/32).
