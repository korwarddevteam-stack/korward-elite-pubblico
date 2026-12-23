# Giro 1504 · PO-1744 — morale «recupero solo fino a 55» e «Stagione da promessa»

Due scelte di Antonio sulle schede del 23/12 (riga in DECISIONI.md la scrive il treno).

## A — Morale: «Recupero solo fino a 55» (15:44)
- Causa misurata al giro 1396: ogni sessione di recupero dell'allenamento automatico dava +6 di morale, 2-3 a settimana.
- Ora (src/18 `weeklyGrowthFields`, costante `RECUPERO_TETTO_1504=55`): il recupero rialza il morale solo fino a 55; sopra quella
  quota il recupero toglie solo fatica. Risultati, eventi e ritorno verso 60 restano com'erano. Rosso `__CPM_NO_G1504`.
- Misura, sonda `misura-morale-1396.mjs` (una stagione vera per giro; `NO1504=1` = braccio di prima):

| carriera | giri | media morale per giro | media | min-max | settimane >=90 |
|---|---|---|---|---|---|
| buona (p74, OVR 70) | 3 | 84,2 · 65,2 · 79,1 | **76** | 52-100 | 14 · 0 · 5 |
| male (p52, OVR 55, 24-25 sconfitte su 34) | 3 | 55,6 · 56,6 · 57,5 | **57** | 40-73 | 0 |
| buona, braccio di prima | 1 | 95,2 | 95 | 73-100 | 34 |

  Attesi dalla scheda: circa 70 e 61, margine 10. Entrambi dentro. La buona oscilla molto fra i giri (65-84): sopra 55 il morale
  lo fanno partite ed eventi della settimana, che non sono seminati.

## B — «Stagione straordinaria» non col solo Giovane dell'Anno (15:45)
- src/16 `SeasonAwardsScreen`: `promessa1504` = vinto il Giovane dell'Anno e nessun altro premio individuale, niente Squadra dell'anno.
  Il titolo diventa «💎 Stagione da promessa» (colori del riquadro Giovane dell'Anno); il premio resta festeggiato nel galà.
  Col Giovane piu' un altro premio o con la Squadra dell'anno resta «Stagione straordinaria». Rosso `__CPM_NO_G1504B`.
- Foto a 412 px: `docs/sviluppo/giro1504/premi-prima-dopo-412.jpg` (sinistra prima, destra dopo).

## Guardiano
`npm run stagione-1504`: A chiama la funzione vera da morale 30/50/80 con fatica 90 (tre recuperi): verde 49/55/79, rosso 49/68/96;
B monta la schermata vera dei premi in tre casi: verde promessa/straordinaria/straordinaria, rosso straordinaria anche col solo Giovane.

## Altri controlli
career-critical, test:logic, save-compat (15/15), design-system, tripath-chokepoint, acquisti-281, fisico-439, svincolato-913: verdi.
Non girati: gate completo e partita-vera (partita non toccata).
