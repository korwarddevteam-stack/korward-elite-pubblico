# Rapporto giri 1070-1072 · PO-1300-1302 (numeri PROVVISORI, da confermare dal treno)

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
