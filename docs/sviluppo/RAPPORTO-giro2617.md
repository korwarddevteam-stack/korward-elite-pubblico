# Giro 2617 / PO-2844: pressing e chiamata in corsa, gambe alla velocita' del corpo

**Difetto.** I gesti dei compagni e degli avversari senza palla (giro 2432: chi si offre chiama palla, chi chiude fa pressing) usano `pressing582` e `chiamata582`, che hanno per base la corsetta (jog ripetuto due volte). La clip girava a un ritmo fisso, quello che la adatta alla finestra del gesto: misurato 2,42, cioe' 7,3 passi/s, sopra il tetto `_PASSI2208` (5,6). Il ritmo non dipendeva dalla velocita' del corpo. A 3-4 u/s le gambe correvano il doppio del corpo, cioe' all'impazzata. A 9,5 u/s il piede strisciava (seme 72 hl2 c6, chiamata). Nei film dei semi 61-73 meta' dei fotogrammi di questi gesti sta sopra 5 u/s.

**Correzione (src/12, dopo il peso del gesto).**
- Per `pressing582`/`chiamata582` il timeScale del gesto segue la velocita' come fa la corsa. La velocita' naturale della jog viene da `_passoNaturale7` (in cache su `_a._v2617`), scalata per `_h7`. Il timeScale va fra 0,5 e il tetto `_PASSI2208`.
- Finche' il gesto e' voluto, oltre u 0,70 la clip torna indietro di mezza clip, cioe' un ciclo di corsa. Le chiavi del gesto sono uguali fra u 0,20 e 0,72 (chiamata) e fra 0,18 e 0,82 (pressing), e le gambe ritrovano la stessa fase: il salto non si vede.
- Rosso `__CPM_NO_G2617`. Testimone `__CPM_G2617` (solo banco): scarto |velocita' del corpo − velocita' coperta dalle gambe della clip|.

**Guardiano** `npm run gesto-corsa-2617`: tre film per braccio, in parallelo (semi 72:2:shot:success:night, 73:1:last:fail:dusk, 62:2:shot:fail:dusk). Passa se lo scarto medio del verde e' al massimo 0,5 volte quello del rosso.

| | verde | rosso |
|---|---|---|
| scarto medio | 1,25 u/s | 3,16 u/s |
| semi 72 · 73 · 62 | 0,98 · 2,16 · 0,94 | 2,71 · 4,94 · 2,67 |

**Residuo.** Sopra ~5,4 u/s la corsetta, anche al tetto di passi, non copre la velocita' del corpo. Il caso piu' visibile e' il seme 73, pressing a 9-12 u/s. Per coprirlo servirebbe un gesto costruito sulla clip dello scatto, che oggi si carica dopo i gesti. Non toccato.

**Non regressione.**
- Verdi: chiamata-1697 (verde e rosso), compiti-2432, pressione-1492, mappa-unica.
- La seconda corsa di pressione-1492 e' scaduta a 590 s dopo il braccio verde. La prima corsa era verde completa.

**Video** `giri/giro2617/pressing-prima-dopo.mp4`: seme 73, 384×758, prima a sinistra.
