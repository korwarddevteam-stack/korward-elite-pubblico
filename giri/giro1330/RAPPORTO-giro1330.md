# Giro 1330 · PO-1557 — Apertura dell'app: la Home della carriera libera subito

**Richiesta (coordinatore 22/12, blocco 1330-1339):** apertura dell'app dal tocco sull'icona alla Home utilizzabile, a freddo e a caldo,
rete lenta e processore x4; misurare dove va il tempo e tagliare ciò che si può rimandare senza cambiare l'aspetto.

## Misura (sito `dist-web` servito compresso come Cloudflare, telefono 412x816, rete 1000 KB/s + 150 ms, processore x4)
Sonda `/tmp/sonde/ap.mjs` (non committata): salvataggio S12, «Continua», Home della carriera (`avanza23` visibile), compiti lunghi
(PerformanceObserver) e profilo CPU.

| | menu pronto | Home carriera | tocchi bloccati nei 10 s dopo la Home | compito più lungo | pagina quieta |
|---|---|---|---|---|---|
| prima (`__CPM_NO_G1330`) | 3,4 s | 4,3 s | **1.295 ms** | 465 ms | 8,2 s |
| dopo | 3,5 s | 4,5 s | **138 ms** | 188 ms | 4,7 s |

(«tocchi bloccati» = somma della parte oltre 50 ms dei compiti lunghi, cioè quanto un tocco può restare senza risposta.)

**Causa (profilo CPU):** entrando in carriera `prepara233('partita')` scarica le quattro mappe dei capelli 2048 e `rid1035` le riduce a 1024
con `createImageBitmap(<img>)`: in Chromium da un `<img>` la riduzione gira sul filo principale, quattro compiti da ~450 ms (2 s nel
profilo) proprio mentre la Home compare. Il resto del precaricamento (i modelli) non crea compiti lunghi oltre i 200 ms.

## Correzione (src/11, `rid1035`)
La bitmap si fa dal **file** (`fetch` con `cache:'force-cache'` → Blob → `createImageBitmap(blob, stessi parametri)`): il browser decodifica
e riduce in un filo a parte. Il file è già nella cache (l'`<img>` lo ha appena scaricato). Se il file non si legge si torna alla riduzione
dall'`<img>`. Aspetto invariato: pixel identici (guardiano). Rosso `window.__CPM_NO_G1330`.

## Guardiano `npm run apertura-1330` (verde + rosso)
Banco, processore x4, pagina nuova per braccio: quattro immagini decodificate come in prepara233, poi `rid1035`.
Verde: 4 bitmap 1024 dal file, compito più lungo 110 ms, impronte dei pixel identiche al rosso. Rosso: compito più lungo 1.528-1.965 ms.
Riga MAPPA `src/1[17]-`.

## Controlli
apertura-1330 verde+rosso · capelli-1035 verde · test:logic 81/81 · mappa-unica verde.

## Note
- Salvataggio S12 la prima volta: `recuperaGiornateMancate` simula le giornate saltate (10 s a processore x4, una volta sola, poi salvato):
  è il recupero delle gare mancate, solo su salvataggi rimasti indietro; non toccato.
- A caldo (ricaricando la pagina) il gioco torna alla schermata di prima e non mostra «Continua»: la sonda non lo misura ancora.
