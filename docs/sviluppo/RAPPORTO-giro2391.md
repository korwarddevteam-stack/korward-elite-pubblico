# Giri 2391-2392 — tra una partita e l'altra (PO-2618, PO-2619)

Base: 7.999.708. Sonda: `tests/visual/misura-2391.mjs` (gioca la Home vera e conta i tocchi per settimana).

## Cosa ho misurato prima
- Dalla Home al fischio d'inizio: Vivi la settimana → scelta → Gioca → Gioca la partita → Ingresso. Sono schermate volute (PO-974, «vedere sempre
  formazioni e ingresso», «Gioca solo salienti» in un punto solo): non toccate.
- Settimana senza partita: 3 tocchi (Vivi la settimana, scelta, Avanza). Dopo «Avanza» l'unica cosa da fare era «Vivi la settimana»: due tocchi di
  fila senza una scelta in mezzo. Lo stesso dopo «Si parte!» dell'apertura di stagione.
- Gennaio (sett. 20-25): da 3 a 6 tocchi a settimana; le finestre in piu' sono storie, procuratore e mister, quasi tutte con una scelta.
  All'ultima settimana (23) la Home apriva con due riquadri che dicevano la stessa cosa.

## Cosa cambia
- **2391** Toccata «Avanza Settimana», 0,7 s dopo la settimana nuova parte da sola (stessa funzione e stessi effetti di «Vivi la settimana»). Lo stesso
  dopo «Si parte!». Un tocco qualsiasi in quei 0,7 s la ferma e il tasto resta. Non parte dopo una partita giocata o simulata, con un'altra
  finestra aperta, durante «Vai al prossimo momento», nelle prime tre settimane della prima stagione (la guida insegna quel tasto).
- **2392** Alla settimana 23 un riquadro solo: la notte del mercato, con «Vai dal procuratore» dentro. Vissuta la notte, il riquadro «Se vuoi muoverti,
  è adesso» non resta piu' a mercato chiuso. La notte in se' e' identica (decisione del 14/12).

## Prima e dopo
| | prima | dopo |
|---|---|---|
| Settimana senza partita con una scelta | 3 tocchi | 2 |
| Settimana senza partita, evento senza scelta (resta nella fascia in Home) | 2 | 1 |
| Da «Si parte!» all'impulso della prima settimana | 2 tocchi | 1 |
| Riquadri di mercato in Home alla settimana 23 | 2 | 1 (0 dopo la notte) |

Settimane con partita: numero di tocchi invariato.

## Guardiano
`npm run passaggi-2391` (verde e rosso `__CPM_NO_G2391`/`__CPM_NO_G2392`), nella MAPPA alla riga src/18 e src/10. `mercato-621`: alla settimana 23
controlla il riquadro solo quando la notte non c'e' (`__CPM_NO_G867`), perche' con la notte ora sta dentro quella.

## Controlli
Verdi: passaggi-2391 (verde e rosso), mercato-621, notte-867, mappa-unica, test:logic, design-system, save-compat, career-critical, settimana-1265,
finestre-2164, popup-224b, salta-163, salto-1100, apertura-425/1430/1536, stagione-2163, home-opening, estate-ritiro-2245, guida-922,
conferma-1541, svincolato-2100, fine-2388, griglia-mobile.
Rossi uguali sulla base 708: `cessione-870` (fiducia 70→69 dopo «Fai muro», stesso numero) e `avviso-290`, percorso Nazionale amichevole: instabile
nello strumento (la sonda a volte salta la pre-partita), da solo rosso 1 volta su 3 qui e 2 su 3 sulla base.
Non girati: gate completo, partita-vera, mappa intera.
