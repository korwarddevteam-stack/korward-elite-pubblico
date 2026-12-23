# Giro 1423 · PO-1650 — memoria-275 rosso sul runner: la 1ª partita contata prima dei corpi

Treno grande 51155370941: `FAIL memoria-275: scene 1 · renderer 2→2 · corpi animati 874→1090 · …`. Il criterio verde e' «una scena
sola e, all'avvio della 2ª partita, corpi animati <= 1,05 x quelli della 1ª». Scene 1: nessuna partita trattenuta.

## Misura

| sonda · browser | corpi animati 1ª → 2ª | esito |
|---|---|---|
| prima · 158 (banco) | 1076 → 1090 | verde |
| prima · 161 (runner) | 63 → 1090, poi 874 → 1090 | rosso (come il runner) |
| dopo · 161 | 1076 → 1090 (corpi pronti dopo 10,8 s) | verde |

Sotto `?cpmtest=1` il fischio d'inizio non aspetta i corpi (`_CPM_TEST` in src/15), quindi la tappa «avvio-1» si prendeva appena
la partita era in `playing`. Col 158 i corpi erano gia' tutti in scena, col 161 no: la 1ª tappa ne contava una parte.

## Correzione (solo sonda)

`memoria-275.mjs`: le tappe «avvio-N» aspettano `__CPM_PRONTI196().pronti` (la prontezza che nel gioco vero trattiene il fischio,
giro 196), tetto 120 s, con il tempo stampato. Rosso della correzione: `CPM_NO_P1422=1` = sonda di prima, col 161 rossa (874 → 1090).
Criterio e soglia invariati. Vale anche per memoria-938, che usa le stesse tappe.

## Aperto (non di questo giro)

Il rosso storico `CPM_ROSSO=__CPM_NO_MEM275` (giro 53) non trattiene piu' la partita vecchia nemmeno con la sonda di prima: col 161
esce «il rosso non riproduce» (scene 1). Non e' nello script npm del guardiano; la scena vecchia oggi la libera anche il rilascio a
passi del giro 219. Da decidere se ritirarlo o dargli un interruttore che spenga entrambe le liberazioni.
