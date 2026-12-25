# Giro 2561 · PO-2788 · Lo speaker all'ingresso in campo

Richiesta di Antonio, 25/12 12:56: «si deve distinguere in generale se l'eroe gioca in una squadra piccola o un club più prestigioso».

## Prima
All'ingresso delle squadre non parlava nessuno: la scena era uguale in uno stadio di provincia e in uno da grande club.

## Adesso
- Quando il tabellone televisivo se n'è andato (4,9 s), al suo stesso posto parla lo speaker (5,2–12,6 s). Mai due riquadri insieme.
- Tre toni, secondo il livello del club di casa (`livello2413`): al microfono e alla buona nel piccolo, sobrio nel medio, da grande evento nel grande.
- Se l'eroe è titolare lo chiama col numero; se gioca in trasferta lo nomina «fra gli ospiti»; se è in panchina non lo chiama.
- Cinque frasi per tono, a rotazione: mai la stessa due gare di fila. Le frasi sulla notte escono solo di notte.
- Non parla al provino e mentre l'ingresso è fermo sulle schede.

Codice: `SPEAKER2561`/`speaker2561` in src/16, riquadro in src/15. Rosso `window.__CPM_NO_G2561` (nessuno speaker, come prima).

## Controlli
- Guardiano nuovo `speaker-2561`: 19.152 combinazioni di testo (0 ripetizioni di fila, 0 frasi fuori posto) e l'ingresso vero in tre partite: club piccolo in casa, trasferta, club grande in casa col testo ingrandito al 130 %. Verde; col rosso il riquadro non c'è.
- Verdi: ingresso-1439, ingresso-277, ingresso-2471, hud-voci, partita-vera, testi-318, design-system, griglia-mobile, save-compat, test:logic, copyright.
- **Non finiti nel tempo massimo di 15 minuti** (tre controlli in parallelo sul banco): `ingresso-206` (5 tipi di partita su 6 passati senza errori, mancano la finale e il suo braccio rosso) , `occasioni-2408` (3 occasioni provate, tutte verdi) e `tunnel-245` (braccio verde passato su 20 stadi, braccio rosso non finito). Si rifanno col giro 2562.
- Non girato: gate completo.

## Nota sul giro 2560
`budget-1631` rifatto da solo: un solo sforo di tempo (pioggia gi14, 85,7 ms contro 81,9), triangoli e disegni nei limiti. Non confrontato con la base: potrebbe essere il banco, non è dimostrato.

Foto: `giro2561/piccolo-grande.jpg` (384×758; a destra testo al 130 %).
