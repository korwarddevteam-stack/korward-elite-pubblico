# Rapporto giro 984 (PO-1035) — il procuratore passa davanti

Modello: Sonnet 5.5 (ordine di priorità). Scelta di Antonio 15/12 12:36: «Il procuratore passa davanti».

## Causa misurata
`src/18-career-app.jsx`: le due scene del procuratore («Il primo incontro», «Il confronto» trimestrale) aspettavano `!_fila23`, la fila che contiene anche l'impulso della settimana (`weekLiveModal`) e la verifica del mister (`monthlyReviewModal`). Con uno dei due aperto la scena non compariva (rosso del guardiano: scena vista 0 su 4).

## Cosa cambia
- Se il procuratore è in attesa (`agentIntro` o confronto `due`), impulso e verifica si nascondono (restano nello stato) e la scena compare subito; chiusa la scena tornano (verde: 4 su 4).
- La scena aspetta ancora le altre finestre della fila (mercato, intervista, momento, offerta, rinnovo, festa, prompt partita…): non le scavalca.
- Rosso `__CPM_NO_G984` = fila di prima.

## Cosa NON cambia
Nessun campo del salvataggio (nessun bump SAVE), nessuna regola su quando scatta la chiamata, nessuna soglia di altri guardiani.

## Controlli
- `npm run procuratore-984`: verde 4/4 (impulso/verifica × incontro/confronto: scena vista, blocco nascosto, blocco di ritorno), rosso 4/4 (scena non compare).
- `mappa-unica` verde (riga src/18-). `save-compat` 15 pass / 0 fail. `career-critical` verde. `test:logic` eseguito.
- Non girati: gate completo, partita-vera, catena grafica (cambia solo l'ordine delle finestre in carriera).

## Aperto
Il caso con altre finestre della fila già aperte (es. offerta di mercato) resta come prima: il procuratore aspetta. Non posso confermare dal vivo sul telefono: il guardiano misura la presenza delle finestre, non la resa.
