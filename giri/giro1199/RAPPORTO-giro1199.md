# Giro 1199 · PO-1425 — prova del sito prima di ogni pubblicazione (`npm run prova-sito`)

Ordine del coordinatore (22/12 00:41), dopo «Rimane bloccato» di Antonio. Con la 7.999.523 la partita restava ferma al 95% nell'ingresso in campo per il bambino mascotte, e nessun controllo l'aveva fermata prima della pubblicazione. La correzione l'ha fatta il thread «Riparare il caricamento della partita» (ffb83182, nella 7.999.524) e qui non è toccata.

## La prova (`tests/visual/prova-sito.mjs`)
- **Gira sulla build del sito, non sul sorgente.** Usa `dist-web/` da `node tools/build-dist.mjs --web`, cioè la cartella che il deploy pubblica; con `CPM_SITO_DIR` se ne prova un'altra, per esempio `_site`. È servita in locale e ogni richiesta esterna è bloccata.
- **Telefono emulato.** 412×816 col tocco, cache vuota, service worker bloccato, CPU rallentata ×2. La rete è un tubo a banda condivisa a 2000 KB/s (16 Mbit/s, un 4G discreto: `CPM_KBS`). Sui file del gioco passano 18 MB a partita.
- **Due partite dal salvataggio di prova** (Continua → carriera):
  - *intera*: «Gioca la partita» → formazioni → ingresso in campo completo → partita → primo momento saliente risolto;
  - *salienti*: «Gioca solo i momenti salienti» → (formazioni e ingresso, come vuole il giro 246) → primo momento saliente risolto.
- **È rossa se:**
  1. un velo di caricamento (attesa dei giocatori, attesa della scena, o un riquadro con «caricamento») resta a schermo più di 45 s di fila;
  2. la partita non arriva al primo momento saliente risolto in 240 s;
  3. due schermate a tutto schermo, una non dentro l'altra, si vedono insieme con testo nello stesso punto per più di 3 s. Le dissolvenze fra due schermate durano meno di un secondo e non contano. Si guarda la pila sotto 9 punti dello schermo: sotto un fondo opaco non si vede niente;
  4. errori di pagina o richieste esterne.
- **Durata:** circa 4 minuti (intera ~140 s, salienti ~110 s).
- Ganci di collaudo usati: `?cpmtest=1` più `__CPM_GLB`, `__CPM_T196ON` e `__CPM_PRESENT`. Senza questi tre il banco spegne proprio corpi 3D, attesa dei corpi e taglio del teatro: la prima corsa senza non vedeva il blocco.
- Limite dichiarato: uno strato con `pointer-events:none` non entra nella pila e la prova non lo vede.

## Prova del rosso (`npm run prova-sito:rosso`)
`__CPM_NO_G1200` + `__CPM_NO_G1200B` (il gioco della 7.999.523) e una schermata finta semitrasparente con testo sopra la partita.
- **Intera:** velo «attesa196» a schermo **45,1 s** → rossa. È il blocco al 95% di Antonio. Foto `docs/sviluppo/giro1199/rosso-7999523-velo-95.jpg`.
- **Salienti:** la schermata finta è vista sovrapposta per **4,9 s** → il metro vede.

## Sulla 7.999.524 la prova è ROSSA, per un difetto vero
Con la rete del telefono i giocatori si caricano per 7-8 s. In quel tempo il riquadro «Caricamento dei giocatori» (attesa196) sta SOPRA il cartello «Si accendono i riflettori / Le squadre sono nel tunnel» (walkhold74) e i due testi si leggono uno sull'altro. Foto `docs/sviluppo/giro1199/7999524-caricamento-sopra-riflettori.jpg`: è lo stesso difetto che si vede nella foto di Antonio.
- Misurato: intera 7,7 s, salienti 8,3 s.
- In rete locale dura meno di un secondo, ed è per questo che nessun banco l'aveva visto.

Lo correggo nel giro successivo, un difetto per commit. La prova resta com'è: è rossa perché il difetto c'è.

## Da consegnare
- Al treno e al thread Cloudflare: prima di ogni pubblicazione `cd tests/visual && npm run prova-sito`, da far partire dopo la build del sito. Ogni tanto, e quando si tocca la prova, anche `npm run prova-sito:rosso`.
- In Actions basta `CPM_SITO_DIR=_site`.
