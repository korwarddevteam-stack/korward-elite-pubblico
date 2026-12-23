# Giro 1469 · PO-1696 — i blocchi rimasti all'avvio (fino a 4,5 s) e al primo highlight (3-3,5 s): attese della scheda grafica simulata, niente da spezzare (solo rapporto)

Coordinatore 23/12 09:25: «riducili solo se l'attesa totale non cresce e l'immagine resta identica; se non c'e' guadagno vero, scrivilo e
fermati li'». Misura sulla punta di main con 1464 + 1467 (worktree, Chrome 161 come il runner, percorso vero, carriera c177,
`/tmp/sonde/b1467.mjs`), profilo CPU per foglia.

## Primo highlight: 3,0-3,6 s

- Programmi nuovi compilati entrando nell'highlight: **uno** (`SpriteMaterial`, 56 ms). Testimone sull'involucro del renderer
  (programmi prima/dopo ogni render, con la fase). La compilazione non e' la causa.
- Il tempo sta in **chiamate sincrone verso la scheda grafica**: `getUniforms` di programmi gia' compilati (3,1 s, aspetta che il
  collegamento finisca) e `chiedi1035` della difesa delle teste (1,4 s: `checkFramebufferStatus`/`isFramebuffer`, sincrone). In gioco
  fluido il campo e' 2D: all'highlight la scena 3D va a schermo per la prima volta e il processo grafico simulato ha un arretrato di
  lavoro (trame, teste, ombre); la prima chiamata sincrona lo paga tutto.

## Avvio: 2,6-4,5 s

Una `getImageData` dei calzettoni (`_socksTex061`): 79 ms a pagina vuota col 161, 3,6 s in partita. Resa lettura da processore
(`willReadFrequently`), il costo passa intero alla lettura dopo (`_shirtGeoPaint`, 3,1 s) — stesso esito del giro 1424.

## Conclusione

Sono attese dell'arretrato della scheda grafica simulata: spostare o spezzare il lavoro del filo principale non le riduce, le sposta
sulla prossima chiamata sincrona (provato due volte). Ridurle vorrebbe dire meno lavoro grafico, cioe' toccare il disegno: fuori ambito.
Sul telefono la scheda e' vera: le righe «letture di pixel» (1461) e «compilazione grafica» (1466) del 📊 diranno se esistono. Mi fermo qui.
