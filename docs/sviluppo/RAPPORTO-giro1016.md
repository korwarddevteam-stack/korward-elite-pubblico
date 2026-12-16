# Giro 1016 · PO-1205 — Lo sponsor dello scarpino

Idea 3 del giro 1012, scelta da te il 15/12 («completa»).

## Cosa c'era
Lo sponsor personale arrivava a fasce di popolarità (`_SPON_TIERS`, src/08): la fascia «tecnico (scarpe)» (popolarità 55, prima coi seguaci) dava **una sola offerta** (un marchio, un fisso settimanale W), Firmo / Non ora.

## Cosa cambia
Quando la fascia che si apre è quella dello scarpino, in Home («Da decidere») arriva la card **«Lo sponsor dello scarpino»** con **tre marchi** della fascia (Vortex Boots, Falco Nove, Kappa Ridge: già passati dall'audit) e tre formule calcolate sullo stesso W:

| Formula | Cosa dà | Su ~38 settimane |
|---|---|---|
| 💰 Soldi subito | 20×W sul conto alla firma + W×0,5 a settimana | ~39 W |
| ⚽ Bonus gol | W×0,7 a settimana + W×0,6 per ogni gol della stagione | ~27 W + 0,6 W × gol |
| ⭐ Prestigio | W×0,85 a settimana + 6 di popolarità alla firma | ~32 W + popolarità |

Il marchio di ogni formula dipende dal nome del giocatore. Se ne firma uno solo; l'accordo resta (come gli altri sponsor). «Non ora» rimanda alla stagione dopo, come prima. Il premio gol lo paga l'economia della settimana (`weeklyEconomyFields`, stesso punto per i tre percorsi della settimana): conta i gol nuovi della stagione una volta sola; a stagione nuova riparte da zero.

Foto (412): `docs/sviluppo/foto-giro1016/scarpino-offerte-412.png`.

## Cosa NON cambia
- Le altre fasce (locale, nazionale, globale): offerta unica come prima.
- L'evento raro «il procuratore ha firmato per te uno sponsor» (vita_agente_sponsor, PO-289): se capita sulla fascia scarpe firma ancora l'offerta unica classica (ho provato a toglierlo ma `impulsi-289` T5 lo pretende: lasciato com'è).
- Nessun campo obbligatorio nuovo nel salvataggio (campi `formula1016`/`gol1016` solo sull'accordo firmato), nessun bump SAVE.
- Nessuna scena 3D.

## Controlli
- `npm run scarpino-1016` (nuovo): verde (3 offerte, 3 marchi diversi; soldi +22.280 € sul conto = assegno mostrato; 3 gol → 3×668 € una volta sola, settimana dopo 0, stagione nuova 2 gol → 1.336 €; prestigio +6). Rosso `__CPM_NO_G1016`: torna l'offerta unica → rosso atteso ok. Riga nella MAPPA (src/0[0-8]).
- Verdi: `test:logic`, `tripath-chokepoint`, `design-system`, `save-compat` (15/15), `impulsi-289`, `seguaci-859`, e nel `career-critical`: recovery-competition, save-monotonic, double-tap, stale-matchday, playedmd-registry, playedmd-stagione-999, career-invariants, pending-mr-durable, cup-final-replay, coppa-nazioni, coppa-intera.
- **Rossi già su main (non miei, misurati anche senza le modifiche):** `playing-mdref` («il riferimento sopravvive all'uscita dal pre-partita») e `mappa-unica` (PO-1218).
- Non girati qui: gate 14/14, partita-vera, replay (non tocco motore né partita): li fa il treno.

## Aperto
- Taratura delle tre formule: numeri miei, da collaudare in partita.
