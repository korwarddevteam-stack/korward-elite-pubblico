# Giro 1864 · PO-2091 · Chi ha tirato resta nel quadro quando esce l'esito

Richiesta di Antonio (23/12, 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Nota di versione
Dopo un tiro dalla fascia, quando si apre il riquadro dell'esito, chi ha tirato resta ben visibile: prima finiva per un attimo sotto il tabellone e sullo schermo si vedeva quasi solo prato.

## Difetto misurato
Telefono 384×758, corpi accesi, camera del fotogramma disegnato. Scena 19, tiro murato dalla fascia: aperto il riquadro il petto dell'eroe arriva a 0,07-0,10 della finestra, testa sotto il tabellone, per circa 0,7 s. Nelle scene 46 e 49 sale fino a 0,13-0,16. In altre 8 scene di tiro (0, 5, 14, 22, 30, 53, 62, 72) il petto resta oltre 0,18.

## Causa
All'apertura del riquadro la tela sale di 18vh (giro 96B). La camera non ne teneva conto: chi stava già in alto usciva dalla finestra, finché partiva la chiusura del giro 1803.

## Correzione (`src/12`, rosso `__CPM_NO_G1864`)
Con la stessa durata della salita (0,32 s) il fotogramma disegnato si inclina in su quanto basta a tenere la testa sotto quel bordo. Il pallone già nel quadro non esce dal basso. La regia non legge questa correzione. Esultanze, cerimonie e serie di rigori escluse.

## Controlli
- `esito-alto-1864` (nuovo, riga `src/12` della mappa): verde 0,176 e 0,276; rosso 0,068, 12 passi sotto 0,13.
- Verdi con entrambi i bracci: `intervento-1800`, `fallita-1803`, `quadro-1859`, `cross-finale-1802`, `finale-1801`. Verdi `mappa-unica` e `test:logic`.
- `camera-241`: 22 azioni su 22 con l'eroe nel quadro. Resta rosso per due punti che non riguardano questo giro: gi55 (pallone nel portiere sul palo, già noto) e il braccio rosso, che vede il difetto in 2 testimoni su 8 invece di 3 (non rifatto sulla base).
- `scatto-1860` riparato: contava anche il fotogramma di esito della scena di riscaldamento (scena 0) e scambiava il cambio di scena per uno scatto dell'ottica, una volta sì e una no, anche con `__CPM_NO_G1864`. Ora guarda solo l'esito della scena giudicata. Verde e rosso ok, soglie invariate.
- Controllo completo: PASS, 0 failure, 191 scene. Una prima corsa, con altre prove insieme sulla stessa macchina, aveva dato 9 rossi (quasi tutti «pallone ancora in viaggio»); rifatta scarica è pulita.
- **Video:** `/mnt/project-files/giri/giro1864/prima-dopo.mp4`.

## Non coperto
Telefono vero. Schermo largo: lì la tela non sale e il codice non si accende.
