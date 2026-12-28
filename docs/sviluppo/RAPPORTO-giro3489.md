# Giro 3489 · PO-3716 — Firma del contratto e discorso del presidente già pronti al tocco

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Che cosa cambia
- **Firma del contratto** (trasferimento e rinnovo): la scena si monta di nascosto mentre si legge la proposta. Al tocco su «Accetta» è già lì.
- **Discorso del presidente** (Natale, ringraziamento, cena): si monta mentre la sua card è sulla Home. Il discorso di conforto nello spogliatoio non è coperto.
- Se la proposta si chiude senza firmare, la scena preparata si smonta. Usa il meccanismo del giro 3441 (`ScenaPronta3441`). Rosso `__CPM_NO_G3489`.
- **Tuta del club** (src/12): la dipinge il processo a parte del giro 3435, come gli altri abiti. Prima era esclusa e fermava la pagina circa 1,4 s.

## Riparazione del giro 3452
Il 3452 (calzettoni) e il 3435 (abiti a parte) erano nati su rami diversi. Uniti, il processo a parte moriva su `_g3452 is not defined` e ogni abito tornava
a dipingersi nella pagina, senza errori visibili: `abiti-3435` dava 13 abiti su 13 non dipinti a parte. Ora la riga ha la sua guardia. Il difetto non è mai andato online (793 non contiene il 3452).

## Misure (banco, processore 2×, scheda grafica simulata; telefono vero non misurato)
| scena | prima | dopo |
|---|---|---|
| firma con un altro club | 9,3 s | 0,4-0,7 s |
| brindisi di Natale | 11,7 s | 0,5-0,6 s |

Una misura del «prima» per scena; il «dopo» più volte. Durante la lettura il fermo più lungo della schermata era 1,6-1,8 s; tolta la pittura della tuta dalla pagina, nella firma è sceso a 1,1 s.

## Guardiani
- `npm run pronta-3489` (riga src/16 della MAPPA): carriera vera, tocchi veri; N brindisi, F firma, R proposta rimandata. Il rosso boccia i due tempi e solo quelli.
- `abiti-3435`: aggiunte tre tute (rossa, nera, gialla), identiche punto per punto a quelle dipinte nella pagina.
- Verdi: pronta-3489 (due bracci), abiti-3435 (due bracci), firma-1019, firma-volto-2446, presidente-2588, arrivo-2560, crescita-2567, apertura-1343, memoria-scene-3398, calze-svelte-3452, mappa-unica.
- `pronta-3442`: rosso con due pagine insieme (fermo 1975 ms), verde da solo (1449 ms su 1500): margine piccolo.
- `pronta-3441` (parata): **rosso** nei punti B (fermo 1,8-2,1 s) e C, anche col 3489 spento; verde coi volti pronti spenti (3396/3397). Non viene da questo giro: i volti già pronti entrano tutti insieme. Si ripara nel giro 3490.

Non girati: gate completo, partita-vera, catena.
