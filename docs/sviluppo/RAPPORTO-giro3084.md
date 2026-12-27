# Giro 3084 · PO-3311 — una Home chiusa non resta piu' in memoria

**Cosa cambia per chi gioca:** niente a schermo; la memoria non cresce a ogni ritorno nella Home.

**Causa misurata:** `adatta1575` (testata della carriera, src/01) e la barra delle sezioni (giro 1538, src/18) mettevano a ogni apertura un ascoltatore
su `window` che nessuno toglieva. L'ascoltatore teneva viva la Home chiusa intera, e a ogni cambio di finestra si rimisuravano anche quelle morte.

**Correzione:** `_ascolta3084`: un ascoltatore solo e un elenco delle righe vive; chi non e' piu' nella pagina esce dall'elenco.

| Cinque uscite e rientri nella carriera | prima | dopo |
|---|---|---|
| ascoltatori di `resize` su window | 8 -> 38 | 3 -> 3 |
| testate e barre chiuse ancora in memoria (su 10) | 10 | 0 |

**Guardiano** `npm run schermate-chiuse-3084` (~40 s, verde e rosso insieme; controlla anche che la barra si rimisuri ancora). Rosso `__CPM_NO_G3084`.

**Girati:** compatta-1575 (due bracci), barra-1538, barra-1547, testo-2256 (due bracci), test:logic, mappa-unica. **Non girati:** gate completo,
partita-vera, career-critical.

**Trappola per le sonde:** `waitForSelector` e `evaluateHandle` di Playwright tengono viva la schermata finche' la maniglia non si libera
(`dispose`): in memoria-2483 facevano sembrare ~5.000 nodi persi a partita.
