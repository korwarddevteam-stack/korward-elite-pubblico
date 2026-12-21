# Rapporto giri 1070-1075 · PO-1300-1305 (numeri PROVVISORI, da confermare dal treno)

Ramo `claude/project-thread-tgk881` (korward-elite-pubblico). Richiesta di Antonio, 20/12 sera: «Rendiamo questo gioco meraviglioso,
rapido e performante!». Misure sul banco della sessione con la CPU rallentata 4 volte (simile a un telefono medio) salvo dove detto.

## Pezzo 1 · giro 1070 / PO-1300 · l'app si riapre in mezzo secondo (commit d509a16)
- Causa misurata: il gioco del sito era un unico index.html da 9,9 MB con tutto il codice dentro. A ogni apertura il telefono lo
  riscaricava due volte (corsa fra la navigazione e il service worker) e ricompilava 9,9 MB di script in linea (la cache del codice
  di Chrome vale solo per gli script esterni).
- Correzione: `build-dist --web` scrive `lib-<impronta>.js` (React, Three) e `app-<impronta>.js` (il gioco) accanto a una pagina
  da 263 KB; il service worker li tiene in cache per impronta (prima la cache, poi la rete) e la navigazione non si scarica due volte.
- Prima/dopo (rete simulata 10 Mbit/s, 2ª apertura in poi): 3,0-3,1 s fino alla home e 19,8 MB letti → 0,40-0,46 s e 0,26 MB.
- Guardiano `avvio-1070` (verde + rosso `CPM_DIST_INLINE=1`). Verdi anche sw-cache-120, web-237, avviso-923, twa-120 12/12,
  deploy-326, licenze-184, validate-dist --web, test:logic 51/51.
- ⚠️ Cloudflare: i file `dist-web/lib-*.js` e `app-*.js` vanno copiati nella cartella del sito accanto a index.html (deploy-pages.yml
  lo fa e lo verifica). Ritirata: `CPM_DIST_INLINE=1`.

## Pezzo 2 · giro 1071 / PO-1301 · «Vai al prossimo momento» più svelto (commit 46ca0c6)
- Misura: una settimana della corsa costa 1,7-2,2 s, di cui 4 passi x 320 ms di attesa fissa sul telefono (sul banco 220).
- Correzione: anche il telefono usa 220 ms (−0,4 s a settimana). Provato anche 40 ms (0,8 s/settimana) ma cambiava il
  comportamento (spariva una fermata di mercato): BOCCIATO.
- Guardiano `passo-1071` (verde + rosso `__CPM_NO_G1071`); save-compat 15/0, test:logic 51/51.

## Pezzo 3 · giro 1072 / PO-1302 · la prima partita non si blocca sui piedi delle clip (commit cbd124e)
- Misura (sonda `scatti-1072`, partita vera alla prima installazione): il tratto più lungo senza pausa all'entrata in campo era
  di 5,7 s, quasi tutto `_suola366` (riparazioni «a terra» dei giri 366/381, una volta per installazione grazie alla cache 703).
- Correzione: per la quota del punto più basso basta una riga di matrice per osso e per lettura invece di 4 applyMatrix4 per vertice.
  Tracce riparate IDENTICHE bit per bit; misure 4,1 s → 1,2 s sul banco (x3,4). Dopo, quel tratto non compare più fra i primi.
- Guardiano `suola-1072` (verde + rosso `__CPM_NO_G1072`). Verdi volano-366, avvio-703, test:logic 51/51. scivolate-381: il braccio
  verde ha dato i numeri attesi (dopo mediana 0,000) ma la corsa intera supera i 10 minuti della sessione: la giudica il treno.


## Pezzo 4 · giro 1073 / PO-1303 · le scene 3D non cercano i volti a ogni fotogramma (commit 578dfe2)
- Misura (sonda nuova `costo-scene-1073`: JavaScript per fotogramma, l'unico numero che vale anche per il telefono): parata ~13 ms,
  autografi 3,8 ms a scena ferma (22,7 mentre cuoce i volti), firma 3,0, spogliatoio 3,3 (CPU piena del banco).
- Causa: nelle scene dove il velo non scatta (parata) il controllo «volti in arrivo» visitava tutti i 7.203 oggetti a ogni fotogramma
  per sempre (1,6 ms). Ora ogni testa nasce iscritta e la visita si fa solo se una è ancora in cottura. Velo identico (volti-1029 verde).
- Guadagno netto misurato piccolo e rumoroso (~0,7 ms/fotogramma, 4 corse per braccio). Guardiano `volti-1073` (verde + rosso).

## Pezzo 5 · giro 1074 / PO-1304 · nella parata i tifosi fuori quadro non si ricalcolano (commit d4317ea)
- Misura: 5.150 dei 7.203 oggetti della parata sono tifosi spenti fuori quadro (giro 1040) con 84 ossa l'uno; three li ricalcolava
  comunque. Ora il ramo spento salta il ricalcolo e si ricalcola forzato quando si riaccende.
- JavaScript per fotogramma 12,3 → 10,7 ms (2 corse per braccio). Matrici dei tifosi accesi identiche (scarto 0 su 400), parata-1029
  verde. Guardiano `parata-1074` (verde + rosso).

## Pezzo 6 · giro 1075 / PO-1305 · misura sul telefono vero (commit 2b292aa)
- Aprendo il sito con `?misura=1` (una volta, poi resta acceso; `?misura=0` lo spegne) il gioco registra da solo: fotogrammi lenti,
  blocchi e memoria per momento (menu, scena 3D, gioco fluido, highlight). Il tasto 📊 in basso a sinistra mostra il riepilogo con
  «Copia» da incollare in chat. Spento non esiste. Guardiano `misura-1075` (verde + rosso).
- tocco-213 è rosso anche senza questa modifica («offerta scegli club» non trovata): da guardare a parte.
- Salvataggio: già misurato (RAPPORTO-salvataggio-ripresa): ~1 ms a salvataggio, non è un collo.

## Misure su GitHub Actions (misura-produzione-1034, corsa 50693345407)
- memoria-938: 343 MB alla 3ª partita (budget 400; giro 1034: 327).
- Scene: parata 318.646 triangoli e 560 corpi (3 fps sul runner), autografi 12,9 Mpx di texture, spogliatoio 124 MB di heap:
  invariate rispetto al giro 1034.

## Non girato / rossi già esistenti
- audio-149 e dist-web-partita sono rossi identici anche sulla build di prima (licenza inno 8 MB e apertura partita sul banco): non
  dipendono da questi giri.

## Partite successive (cache piena, sonda scatti-1072 con CPM_TMAX)
- Dalla 2ª partita i tratti fra 0,9 e 2 s (anche all'ingresso degli highlight) sono per più di metà «(program)», cioè il disegno
  della scheda grafica SOFTWARE del banco; il JavaScript del gioco in quei tratti pesa 50-120 ms a pezzo (cottura teste a fette).
  Sul banco non c'è altro da togliere con sicurezza: il resto si giudica solo su un telefono vero (profilo remoto di Chrome).

## Restano (voci nuove proposte al treno)
- Fotogramma di prova e compilazione dei programmi all'entrata in campo (`_provaA720`/`_prova16`, readPixels): sul banco 2,5 s ma è
  la scheda grafica software; va misurato sul telefono prima di toccarlo.
- Cottura delle teste (`_cuoci470g`, ~2,4 s a CPU x4 alla prima partita) senza Worker né cache 48→28 (esclusi da Antonio).
- Scena della parata (318k triangoli, 560 corpi).

## Pezzo 7 · giro 1076 / PO-1306 (provvisori) · la memoria non cresce più a ogni partita

**Misura (GitHub Actions, corsa 50707319768, 6 partite di carriera, CPU ×4, memoria-275 con agganci di collaudo tolti all'ultimo avvio).**
Heap dopo GC all'avvio di ogni partita: 278 → 639 → 988 → 1.353 → 1.700 → 2.271 MB; a agganci `__CPM` tolti 2.251 MB (budget 400: **rosso**).
Object3D 13.691 → 163.332, scene in memoria 1 → 12, tele 34,9 → 289 Mpx. Ogni partita restava in memoria per intero.
Sul banco, stessa sonda: 268 → 460 → 818 MB, scene 1 → 2 → 4.

Prima di questo giro (giro 1038, PO-1235) lo stesso punto pulito dopo 6 partite era 319 MB con scene stabili: la crescita è nata col **giro 1073** (pezzo 4).
Causa: la tabella dei volti in arrivo `_AR1073` teneva un riferimento forte a ogni corpo con un volto cotto. `testa470` la riempie anche in partita
(src/12, `_pelleFig240`), ma la pulizia gira solo nelle scene di cerimonia: in campionato nessuno la svuotava, e ogni corpo teneva viva la sua scena.

Correzione (src/16): chiave e corpo sono `WeakRef` (senza `WeakRef` si torna alla visita di sempre). Il risparmio del giro 1073 resta.
Rosso `__CPM_NO_G1076` = riferimenti forti.

Guardiano `npm run memoria-1076`: scena autografi montata e smontata, agganci tolti, GC forzato, poi si contano i corpi ancora vivi nella tabella.
Verde: 4 voci, 0 corpi vivi. Rosso: 4 voci, 4 corpi vivi. Ripassati volti-1073 (verde + rosso), mappa-unica, test logici 51/51.

Nota sulla sonda: oltre la 3ª partita memoria-275 va lanciata con `CPM_CARRIERA1235=1` (i provini sono tre); il workflow lo fa da solo.
**Dopo la correzione (Actions, corsa 50725233451, commit 9521961, stesse condizioni):** a agganci `__CPM` tolti alla 6ª partita
heap dopo GC **302 MB** (prima 2.251), Object3D 13.852 (prima 163.332), scene **1** (prima 12), tele 44,4 Mpx (prima 289). memoria-938 **verde** (budget 400).
È in linea col giro 1038 (319 MB dopo 6 partite). Con gli agganci accesi i numeri crescono ancora a ogni partita: è lo strumento di collaudo
(già misurato nel giro 1038), non il gioco.
