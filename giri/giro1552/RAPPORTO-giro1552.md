# Giro 1552 · PO-1779 — prima apertura dei tester nuovi su rete lenta

Richiesta (coordinatore, 23/12): «prima apertura a cache vuota con rete lenta: quanti MB scarica prima della Home e prima della prima
partita, che cosa si può rimandare senza cambiare la grafica». Qui guardo tempi e peso; la chiarezza delle schermate al primo avvio la
guarda il thread delle interruzioni del telefono.

## Come ho misurato

Sonda `tests/visual/prima-apertura-1552.mjs` (non guardiano). Serve `dist-web` (build del sito, 7.999.650) come Cloudflare Pages:
HTTP/2, testi in gzip, etag e `max-age=0, must-revalidate`, `.glb` non compressi (letto sul sito vero il 23/12: i `.glb` arrivano come
`model/gltf-binary` senza `content-encoding`). Banda condivisa fra le risposte aperte 400 KB/s (circa 3 Mbit/s, un 4G scarso),
latenza 150 ms, processore x4, telefono 412x816, cache vuota, service worker acceso. I byte si contano dal server, quindi anche quelli
del service worker.

Tre trappole della misura, tolte prima di credere ai numeri:
- con HTTP/1.1 il browser apre 6 connessioni e i file fanno la fila: numeri diversi dal sito vero, che è HTTP/2;
- con un certificato di prova rifiutato Chrome non tiene la cache HTTP: il service worker sembrava riscaricare 9 MB (falso). Con il
  certificato accettato (`--ignore-certificate-errors-spki-list`) i doppioni sono 0 e arrivano 50 risposte 304;
- «fase playing» arriva sotto i veli d'attesa: il calcio d'inizio vero è quando i veli `attesa703`/`attesa196` sono tolti.

## Numeri (prima della correzione)

| tappa | tempo dall'apertura | scaricato |
|---|---|---|
| Home pronta | 7,0-7,2 s | 2,27 MB (pagina 0,18 · librerie 0,21 · gioco 1,87, tutti in gzip; 7,85 MB aperti) |
| subito dopo | | icone 512 e maskable 0,62 MB (le chiede Chrome dal manifest) |
| tester nuovo, 20 s nella creazione | provino in gioco a 77,8 s | 22,9 MB · attesa dopo «Inizia il provino» **45,4 s** |
| tester nuovo, 45 s nella creazione | provino in gioco a 77,1 s | 22,9 MB · attesa **18,5 s** |
| salvataggio, Continua → Gioca | calcio d'inizio a 64-78 s | 16-22 MB |

Il tempo è quasi tutto banda: 22,9 MB a 400 KB/s sono 57 s. Di quei 22,9 MB:
- ~17 MB sono i modelli 3D della partita (corpi CGTrader lod1 3,55 · lod2 3,04 · clip 2,90 + 0,62 + 0,18 · corpo «regular» 2,09 ·
  21 clip «regular» 2,2 · testa 0,36 · capelli 0,84): li aspetta la partita (`__CPM_PRONTI196`), non si possono rimandare;
- 2,9 MB sono i 70 suoni (`.ogg`), scaricati al primo tocco (`loadSamples`) e dal service worker;
- 0,65 MB il mister della premiazione (`actor-presenter.glb`), preparato sotto il velo di proposito (giro 219);
- 0,62 MB le icone.

## Correzione: i modelli viaggiano compressi

I `.glb` in gzip pesano il 28-71% (corpo regular 2,2 → 0,63 MB · lod1 3,7 → 2,1 · lod2 3,2 → 1,6 · clip mixamo 3,0 → 2,2).
- `tools/build-dist.mjs --web`: accanto a ogni `.glb` che scende almeno del 10% scrive `<file>.glb.gz` (gzip 9; controlla che si
  riapra identico byte per byte, altrimenti la build si ferma) e mette l'elenco nella pagina (`window.__CPM_GZ1552`). 58 file,
  54,1 → 34,0 MB. Solo il sito: la build di Play e il banco non cambiano.
- `src/11` `loadGLB` → `_carica1552`: se il file è nell'elenco scarica la copia `.gz` (byte arrivati annotati per la barra d'attesa
  come prima), la apre con `DecompressionStream` e passa al lettore **gli stessi byte del `.glb`**: modelli e grafica identici. Se la
  copia manca, arriva già aperta dalla rete, o il browser non sa decomprimere, torna al caricamento di prima.
- `.github/workflows/deploy-pages.yml`: il sito copiava `assets/` dalla radice; ora copia anche le `.glb.gz` da `dist-web` e si ferma se
  non ce n'è nessuna.

## Dopo

| | prima | dopo |
|---|---|---|
| tester nuovo, 20 s nella creazione: attesa dopo il tocco | 45,4 s | **25,9 s / 24,9 s** (due corse) |
| provino in gioco dall'apertura | 77,8 s | 59,2-59,6 s |
| scaricato fino al provino | 22,9 MB | 15,9 MB |
| tester nuovo, 45 s nella creazione: attesa | 18,5 s | 16,7 s (lo scaricamento finisce a 53 s; il resto è la preparazione a processore x4) |

Costo nel browser (guardiano, rete locale veloce, processore x4): compiti lunghi del filo principale uguali (1,04 s contro 1,02-1,18 s
in tutto; il più lungo 154-195 ms contro 199-249), modelli pronti in 2,4 s contro 1,9-2,0 s: la decompressione costa ~0,4 s a x4. Su
qualunque rete mobile vale molto meno della banda risparmiata (stima: si pareggia solo oltre ~20 MB/s). Non confermato sul telefono.

## Guardiano

`npm run gz-1552` (riga MAPPA su `src/11`/`src/17` e su `sw.js`/`build-dist`): costruisce il sito, lo serve come Cloudflare, due pagine
nuove con i modelli della prima partita (`prepara233('partita')`, 26 file). Verde: impronte dei modelli identiche fra i bracci, nel verde
tutti dalla copia `.gz`, byte ≤ 75% del rosso. Misurato: 7,84 contro 14,53 MB (0,54), 0 impronte diverse. Rosso `CPM_ROSSO1552=1`
(verde col caricamento di prima): esce rosso. Rosso del gioco: `window.__CPM_NO_G1552`; ritirata della build `CPM_NO_GZ1552=1`.

Nota sull'impronta: l'ordine dei figli nella scena di lod1/lod2 cambia già fra due pagine col caricamento di prima (rosso contro rosso,
misurato due volte), quindi l'impronta è per oggetto e poi ordinata.

Girati e verdi: `gz-1552` (verde + rosso), `web-237`, `avvio-1070`, `sw-modelli-1417`, `deploy-326`, `mappa-unica`, `test:logic` 81/81.
Non girati: catena completa, `validate-situations`, `partita-vera` (il gioco cambia solo nel modo di scaricare i file).

## Da sapere

- Chi ha già il gioco ha i `.glb` nella cache stabile del service worker: dopo l'aggiornamento scarica una volta le copie compresse
  (metà peso). Senza rete il `.gz` fallisce e il gioco apre il `.glb` della cache, come prima.
- Chi pubblica su Cloudflare deve portare anche `dist-web/assets/**/*.glb.gz`. Senza, il gioco funziona lo stesso ma con una richiesta
  in più (fallita) per modello.

## Voce nuova (non fatta, decide Antonio)

Rimandare i suoni al primo avvio: 2,9 MB (70 file) scaricati al primo tocco, mentre si scaricano i corpi del provino (circa 7 s a
400 KB/s). Rimandarli cambia l'audio della prima partita (suoni sintetici finché non arrivano i campioni), quindi non l'ho toccato.
Un tentativo di trattenerli insieme al mister della premiazione non ha dato un numero affidabile: non concluso.
