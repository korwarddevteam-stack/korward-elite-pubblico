# Giro 1660 (PO da assegnare): scritte in inglese o segnaposto rimasti

**Misura.** Ho letto ogni testo salvato dalle due carriere del giro 1603 (registro, diario, notizie, finestre; 7,6 MB). Ho cercato segnaposto (`{…}`, undefined, NaN, null, [object) e parole inglesi.

**Trovato:** un segnaposto, in 50 righe delle «Ultime notizie» della Home: `🎙️ [diplomatico] "Non ne so nulla. Sono concentrato su {club} e…"`.
- Causa: la risposta all'intervista finisce nel registro col testo grezzo.
- Il riquadro dell'intervista sostituiva `{club}` / `{opp}` / `{nome}`, ma la riga del registro no (src/18, `applyInterviewAnswer`).

**Corretto.** La riga del registro sostituisce gli stessi segnaposto del riquadro, con lo stesso club, avversario e nome. Rosso `__CPM_NO_G1660`.

**Inglese:** solo «mental coach» e «big match». Sono parole d'uso nel calcio italiano: lasciate.

**Guardiano** `npm run testi-1660`. Apre un'intervista con la domanda data, tramite il gancio di sola sonda `__CPM_CAREER.forceIv1660`, e clicca la risposta. Poi legge la riga del registro.
- Verde: c'è il nome del club e nessuna `{`.
- Rosso: torna `{club}`.

**Prove:** testi-1660 verde e rosso, interviste-211 (tre bracci), interviste-183, save-compat PASS, test:logic 81/0.
