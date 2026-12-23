# RAPPORTO giro 1519 (PO-1736) — la forma torna piano verso 70

Scelta di Antonio sulla scheda, 23/12/2026 17:53 UTC: «Torna piano verso 70». Già scritta in DECISIONI.md dal treno.

## Cosa cambia
src/18: dopo ogni gara di campionato, giocata dal vivo o simulata, la forma prende il +8/+2/-5 del risultato (giro 1518) e in
più torna verso 70 del 10% della distanza (`richiamo1519`, arrotondato): da 90 una vittoria vale +6 e una sconfitta -7; da 50
una vittoria +10 e una sconfitta -3. Chi non gioca (svincolato, fuori rosa) resta col richiamo di prima. Rosso `__CPM_NO_G1519`.

## Prima e dopo, stesse carriere (sonda misura-racconti-1480, nuova env FLAG=__CPM_NO_G1519 per il braccio «prima»)

| Carriera | Prima (solo +8/+2/-5): media / minimo per stagione | Dopo: media / minimo |
|---|---|---|
| Cittadino Lega B, OVR 62, 3 stagioni (9°, 6°, 4°) | 88/64 · 90/73 · 92/80 | 83/61 · 89/77 · 91/75 |
| Felsineo Lega A, OVR 72, 3 stagioni | 87/65 · 79/54 · 92/81 | 85/68 · 87/72 · 90/77 |
| Club debole in Lega A, OVR 58, 2 stagioni (carriera A) | 52/33 · 37/30 | 64/43 · 53/41 |
| stesso, carriera B | 51/30 · 39/30 | 64/44 · 64/38 |

Come previsto dal conto del 1518: nelle stagioni buone la forma resta in alto (le vittorie la portano comunque al tetto 95),
nelle stagioni cattive non crolla più a 30 e sta intorno a 55-65. Le carriere divergono perché la forma cambia i risultati,
quindi il confronto vale per l'andamento, non partita per partita. Nella carriera del club debole il club inventato non compare
in classifica (posizione 0): è la sonda, non il gioco.

## Guardiano
`npm run scelte-1518`, braccio F nuovo: 8 gare simulate da forma 90 e 50, ognuna deve dare risultato + richiamo (±1).
Verde 6/6 (A-F); `CPM_ROSSO=1` (arma anche `__CPM_NO_G1519`) rosso su tutti e sei. F sta in coda: messo prima della
trattativa del rinnovo spostava le settimane e il braccio D non trovava più la trattativa.
GAME_VERSION non toccato.
