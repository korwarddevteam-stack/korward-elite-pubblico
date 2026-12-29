// Korward Elite PWA — service worker (network-first, no-cache per il documento principale)
// 5.69.0: il DOCUMENTO principale viene sempre scaricato con cache:'reload' → bypassa la cache HTTP del
//   browser/CDN, così dopo un deploy si vede SUBITO l'ultima versione online (la cache resta solo per l'OFFLINE).
//
// [giro 120 · PO-322 TWA] CACHE LEGATA A GAME_VERSION + APERTURA SENZA RETE.
//   Misurato (tests/visual/sw-cache-120.mjs sulla build del sito): dopo UN avvio online la seconda apertura senza rete
//   NON partiva («This site can't be reached»): il documento del primo avvio arriva PRIMA che il service worker
//   controlli la pagina, quindi non finiva in nessuna cache; e anche dopo due visite mancavano 31 file (icone, capelli…).
//   Ora, quando la pagina lo registra come `sw.js?v=<GAME_VERSION>` (src/00-head.html):
//     - la cache si chiama `korward-<versione>`: una versione nuova la ricrea e l'attivazione cancella le vecchie;
//     - all'installazione precarica il guscio (manifest, icone) — senza mai far fallire l'installazione;
//     - la pagina gli manda l'elenco dei file stessa-origine che ha GIA' caricato (GLB, texture, audio) e lui li mette
//       in cache: cio' che e' arrivato prima che controllasse la pagina non va piu' perso;
//     - senza rete, una navigazione trova la pagina anche con un ?parametro diverso (ignoreSearch) e ripiega sulla radice.
//   La strategia resta NETWORK-FIRST per tutto: con la rete si vede sempre l'ultima versione pubblicata.
//   Registrato senza `?v=` (rosso della pagina __CPM_NO_G120S, o una pagina vecchia) si comporta ESATTAMENTE come prima.
const VERSIONE = new URL(self.location.href).searchParams.get('v');
const CACHE = VERSIONE ? 'korward-' + VERSIONE : 'korward-v4'; // [rebrand] era 'elevora-v3' — l'activate elimina le cache non correnti, quindi il rename migra da solo
// la pagina NON e' nel guscio: arriva gia' con l'elenco della pagina (location.href), e precaricarla qui la riscaricava (6,4 MB in piu' misurati)
const GUSCIO = ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
// [giro 149 PO-351] i file audio CC0 (Ogg/Opus, 1,5 MB) entrano nel guscio: l'audio si scarica al PRIMO GESTO, che puo' arrivare
//   prima che il service worker controlli la pagina → senza precarica la seconda apertura senza rete restava alla sintesi.
//   Elenco generato da assets/audio/LICENZE.json (tools/audio-149/prepara-audio.py); il guardiano audio-149 lo confronta col registro.
//   [giro 161] +3 file: l'«ohh» dello stadio e i due brani delle cerimonie (sempre dal registro).
//   L'MP3 di riserva NON si precarica (serve solo ai browser senza Opus): lo mette in cache la strategia network-first al primo uso.
const AUDIO149 = ['./assets/audio/sfx/ball/calcio-1.ogg','./assets/audio/sfx/ball/calcio-2.ogg','./assets/audio/sfx/ball/calcio-3.ogg','./assets/audio/sfx/ball/calcio-4.ogg','./assets/audio/sfx/ball/passaggio-1.ogg','./assets/audio/sfx/ball/passaggio-2.ogg','./assets/audio/sfx/ball/passaggio-3.ogg','./assets/audio/sfx/ball/testa-1.ogg','./assets/audio/sfx/ball/testa-2.ogg','./assets/audio/sfx/ball/palo-1.ogg','./assets/audio/sfx/ball/palo-2.ogg','./assets/audio/sfx/ball/rete-1.ogg','./assets/audio/sfx/ball/contrasto-1.ogg','./assets/audio/sfx/ball/contrasto-2.ogg','./assets/audio/sfx/ball/parata-1.ogg','./assets/audio/sfx/ball/parata-2.ogg','./assets/audio/sfx/referee/fischio-1.ogg','./assets/audio/sfx/referee/fischio-2.ogg','./assets/audio/sfx/referee/fischio-doppio.ogg','./assets/audio/sfx/referee/fischio-finale.ogg','./assets/audio/sfx/crowd/boato-1.ogg','./assets/audio/sfx/crowd/boato-2.ogg','./assets/audio/sfx/crowd/applausi-1.ogg','./assets/audio/sfx/crowd/applausi-2.ogg','./assets/audio/sfx/crowd/esulta-1.ogg','./assets/audio/sfx/crowd/fischi-1.ogg','./assets/audio/sfx/crowd/ohh-1.ogg','./assets/audio/sfx/ui/click-1.ogg','./assets/audio/sfx/ui/click-2.ogg','./assets/audio/sfx/ui/click-3.ogg','./assets/audio/sfx/ui/nav-1.ogg','./assets/audio/sfx/ui/indietro-1.ogg','./assets/audio/sfx/ui/conferma-1.ogg','./assets/audio/sfx/ui/errore-1.ogg','./assets/audio/sfx/ui/popup-1.ogg','./assets/audio/sfx/ui/chiudi-1.ogg','./assets/audio/sfx/notifications/positiva-1.ogg','./assets/audio/sfx/notifications/negativa-1.ogg','./assets/audio/sfx/notifications/info-1.ogg','./assets/audio/sfx/ui/settimana-1.ogg','./assets/audio/sfx/career/busta-1.ogg','./assets/audio/sfx/career/contratto-1.ogg','./assets/audio/sfx/career/rinnovo-1.ogg','./assets/audio/sfx/career/record-1.ogg','./assets/audio/sfx/career/convocazione-1.ogg','./assets/audio/sfx/career/traguardo-1.ogg','./assets/audio/sfx/career/livello-1.ogg','./assets/audio/sfx/career/retrocessione-1.ogg','./assets/audio/sfx/career/rivelazione-1.ogg','./assets/audio/music/awards/fanfara-1.ogg','./assets/audio/music/menu/spiaggia-loop.ogg','./assets/audio/music/career/avventura-loop.ogg','./assets/audio/music/awards/trionfo.ogg','./assets/audio/music/ceremony/il-mondo-e-nostro.ogg','./assets/audio/music/ceremony/cacciatori-di-tempeste.ogg','./assets/audio/music/menu/3584-tutti-in-campo.ogg','./assets/audio/music/ceremony/inno-centrocampo.ogg','./assets/audio/sfx/crowd/letto-1.ogg','./assets/audio/sfx/crowd/letto-2.ogg','./assets/audio/sfx/crowd/caldo-1.ogg','./assets/audio/sfx/crowd/caldo-2.ogg','./assets/audio/sfx/crowd/esulta-2.ogg','./assets/audio/sfx/crowd/fischi-2.ogg','./assets/audio/sfx/crowd/ohh-2.ogg','./assets/audio/sfx/ui/conferma-morbida.ogg','./assets/audio/sfx/ui/apri-morbida.ogg','./assets/audio/sfx/notifications/positiva-morbida.ogg','./assets/audio/sfx/notifications/negativa-morbida.ogg','./assets/audio/sfx/notifications/info-morbida.ogg','./assets/audio/sfx/ui/settimana-morbida.ogg'];

const inCorso1070 = new Map();/* [giro 1070] url -> copia in cache non ancora finita */
// [giro 1417 · PO-1644, «i modelli gia' scaricati restano sul telefono fra un avvio e l'altro e dopo un aggiornamento?» — guardiano
//   sw-modelli-1417] I FILE DI assets/ (corpi 3D, teste, audio, trame) STANNO IN UNA CACHE CHE NON SI CHIAMA CON LA VERSIONE. Prima
//   tutto viveva in `korward-<versione>` e l'attivazione di ogni versione nuova (tre al giorno) la cancellava: dopo un aggiornamento,
//   senza rete o con la rete che non risponde, i modelli non c'erano piu' (la cache del browser non aiuta: il sito li dichiara
//   max-age=0, must-revalidate). Ora: con la rete resta NETWORK-FIRST (si vede sempre il file pubblicato); la copia va in
//   `korward-modelli-1`, che l'attivazione non tocca; se la rete non da' risposta entro 6 s e la copia c'e', si usa la copia (la rete
//   intanto finisce e la aggiorna); senza rete la copia. Registrato senza `?v=` tutto come prima.
const MODELLI1417 = 'korward-modelli-1';
// [giro 3036 · PO-3263, Antonio 26/12 «occhio ai tempi di caricamento delle scene 3D, a volte ci mettono davvero tanto»] UN MODELLO GIA'
//   CONTROLLATO DA QUESTA VERSIONE NON TORNA IN RETE. Con network-first ogni scena, a ogni avvio, richiedeva di nuovo uno per uno i suoi
//   10-30 file gia' sul telefono (il sito li dichiara max-age=0, must-revalidate): con poco campo ogni file aspettava la rete fino a 6 s. Un
//   file di assets/ cambia solo con una versione nuova: dopo la prima risposta buona sotto questa versione si annota (nella cache della
//   versione, che l'aggiornamento cancella) e da li' in poi si usa la copia. Dopo un aggiornamento si torna a chiedere, una volta per file, e
//   l'attesa di una rete muta scende da 6 a 3 s. Le richieste che pretendono la rete (cache 'reload'/'no-store') e quelle a pezzi (Range) passano di la'.
const segno3036 = u => { const x = new URL(u); return new URL('./__visto3036?u=' + encodeURIComponent(x.pathname + x.search), self.location.href).href; };
const segna3036 = u => caches.open(CACHE).then(c => c.put(segno3036(u), new Response('1'))).catch(() => {});
const pronto3036 = req => (req.cache === 'reload' || req.cache === 'no-store' || req.headers.has('range')) ? Promise.resolve(null)
  : /\/copertina-[a-z]-[0-9a-f]{12}\.(avif|webp)$/.test(new URL(req.url).pathname) ? caches.open(MODELLI1417).then(c => c.match(req, { ignoreVary: true })).catch(() => null)/* [giro 2996] copertina: impronta nel nome, subito dalla memoria anche dopo un aggiornamento */
  : caches.open(CACHE).then(c => c.match(segno3036(req.url))).then(v => v ? caches.open(MODELLI1417).then(c => c.match(req, { ignoreVary: true })) : null).catch(() => null);
// [giro 3638 · PO-3865, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] DOPO UN AGGIORNAMENTO SI RICHIEDONO SOLO I FILE
//   CAMBIATI. Il 3036 dimenticava tutto a ogni versione (fino a tre al giorno): ogni file delle scene tornava in rete una volta anche se
//   identico, fino a 3 s l'uno con la rete che tace. Il sito pubblica impronte.json (tools/build-dist.mjs --web: file -> impronta del
//   contenuto). All'installazione si confrontano le impronte della versione di prima con le nuove: un file gia' controllato e rimasto uguale
//   resta controllato. Senza elenco (sito vecchio, rete muta oltre 4 s) tutto come prima. Guardiano impronte-3638.
const IMPRONTE3638 = './impronte.json';
const porta3638 = async () => {
  const stop = new AbortController(), t = setTimeout(() => stop.abort(), 4000);
  try {
    const r = await fetch(IMPRONTE3638, { cache: 'reload', signal: stop.signal }); if (!r.ok) return;
    const testo = await r.text(), nuove = JSON.parse(testo), c = await caches.open(CACHE), base = new URL('./', self.location.href).pathname;
    await c.put(IMPRONTE3638, new Response(testo, { headers: { 'Content-Type': 'application/json' } }));
    for (const nome of await caches.keys()) {
      if (nome === CACHE || nome === MODELLI1417 || !nome.startsWith('korward-')) continue;
      const cv = await caches.open(nome), v = await cv.match(IMPRONTE3638); if (!v) continue;
      const vecchie = await v.json(), uguali = (await cv.keys()).filter(q => { const u = new URL(q.url); if (!u.pathname.endsWith('/__visto3036')) return false;
        const f = (u.searchParams.get('u') || '').split('?')[0]; const k = f.startsWith(base) ? f.slice(base.length) : ''; return !!k && !!nuove[k] && nuove[k] === vecchie[k]; });
      await Promise.all(uguali.map(q => c.put(q, new Response('1'))));
    }
  } catch (_e) { /* si richiede tutto una volta, come prima */ } finally { clearTimeout(t); }
};
const isModello1417 = u => { try { const x = new URL(u); return x.origin === self.location.origin && /\/assets\//.test(x.pathname); } catch (_e) { return false; } };

self.addEventListener('install', e => {
  if (!VERSIONE) { self.skipWaiting(); return; }
  e.waitUntil(
    caches.open(CACHE)
      // uno per uno e senza propagare gli errori: un file mancante non deve impedire l'installazione
      .then(c => Promise.all(GUSCIO.map(u => fetch(new Request(u, { cache: 'reload' })).then(r => { if (r.ok) return c.put(u, r); }).catch(() => {}))))
      // [giro 3041 · PO-3268, Antonio 26/12 «spingi sulle ottimizzazioni»] I SUONI NON SI RISCARICANO A OGNI VERSIONE. Prima i 70 file
      //   audio (3 MB) entravano nella cache CON la versione: a ogni aggiornamento (fino a tre al giorno) l'activate la cancellava e
      //   l'install li riscaricava tutti, in concorrenza coi primi modelli della scena (misurato: 70 file ogg a ogni versione). Ora stanno
      //   nella cache dei modelli (giro 1417, non si chiama con la versione): se ci sono gia' restano, se sono nella cache della versione
      //   di prima si copiano, solo i mancanti vanno in rete. Il file in uso si rinnova comunque dalla rete (strada dei file di assets/).
      //   Ritirata: rimettere la riga di prima (GUSCIO.concat(AUDIO149) nella cache della versione). Guardiano suoni-3041.
      .then(() => caches.open(MODELLI1417)).then(cm => Promise.all(AUDIO149.map(u => cm.match(u).then(h => h || caches.match(u)
        .then(o => o ? cm.put(u, o) : fetch(new Request(u, { cache: 'reload' })).then(r => { if (r.ok) return cm.put(u, r); }))).catch(() => {}))))
      .then(porta3638, porta3638)/* [giro 3638] prima dell'attivazione, che cancella la cache della versione di prima */
      .then(() => self.skipWaiting(), () => self.skipWaiting())
  );
});

self.addEventListener('activate', e =>
  e.waitUntil(
    // cache-busting: rimuove ogni cache non corrente, poi prende il controllo di tutte le tab aperte
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && !(VERSIONE && k === MODELLI1417)).map(k => caches.delete(k))))/* [giro 1417] la cache dei modelli resta */
      .then(() => self.clients.claim())
  )
);

// [giro 120] «metti in cache cio' che ho gia' caricato»: solo stessa origine, solo cio' che non c'e' gia', mai errori fuori.
self.addEventListener('message', e => {
  const d = e.data;
  if (!VERSIONE || !d || d.tipo !== 'cpm-cache' || !Array.isArray(d.urls)) return;
  e.waitUntil(Promise.all([caches.open(CACHE), caches.open(MODELLI1417)]).then(([c0, cm]) => Promise.all(d.urls.slice(0, 400).map(u => {
    try { if (new URL(u).origin !== self.location.origin) return null; } catch (_e) { return null; }
    const c = isModello1417(u) ? cm : c0;/* [giro 1417] */
    return (inCorso1070.get(u) || Promise.resolve()).then(() => c.match(u)).then(h => h || fetch(u).then(r => { if (r.ok) return c.put(u, r).then(() => c === cm ? segna3036(u) : null); }).catch(() => {}));
  }))).catch(() => {}));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = req.url;
  // [giro 923 PO-636] version.json (la versione online, per l'avviso di aggiornamento) NON passa dal service worker: ne' risposta
  //   dalla cache ne' copia in cache. Senza rete la pagina non deve credere a una versione vecchia, deve semplicemente non saperla.
  if (/\/version\.json(\?|$)/.test(url)) return;
  // documento principale (navigazione o HTML) → forza il fetch fresco, mai dalla cache HTTP
  // [giro 1070 PO-1300, provvisori] librerie e gioco del sito (lib-<impronta>.js, app-<impronta>.js, tools/build-dist.mjs --web): il nome
  //   cambia col contenuto, quindi CACHE-FIRST senza rischio di versione vecchia. Prima stavano dentro la pagina e ogni apertura
  //   riscaricava 9,9 MB e ricompilava tutto (misura in build-dist.mjs). Senza `?v=` (rosso __CPM_NO_G120S) resta network-first.
  if (VERSIONE && req.method === 'GET' && (/\/(app[12]?|lib)-[0-9a-f]{12}\.js$/.test(new URL(url).pathname)/* [giro 3039] anche app1/app2 */ || /\/font-[0-9a-f]{12}\.woff2$/.test(new URL(url).pathname)/* [giro 3040] e i caratteri */)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(h => h || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })))
      .catch(() => fetch(req)));
    return;
  }
  if (VERSIONE && req.method === 'GET' && isModello1417(url)) {/* [giro 1417] modelli: rete prima, copia stabile, copia se la rete tace 3 s */
    e.respondWith(pronto3036(req).then(gia => {
    if (gia) return gia;/* [giro 3036] */
    const rete = fetch(req).then(r => { if (r.ok) { const clone = r.clone(); const p = caches.open(MODELLI1417).then(c => c.put(req, clone)).then(() => segna3036(req.url)).catch(() => {}).then(() => { inCorso1070.delete(req.url); }); inCorso1070.set(req.url, p); } return r; });
    const copia = () => caches.match(req, { ignoreVary: true });
    return new Promise(res => {
      let fatto = false; const dai = r => { if (!fatto && r) { fatto = true; res(r); } };
      const t = setTimeout(() => { copia().then(h => dai(h)).catch(() => {}); }, 3000);
      rete.then(r => { clearTimeout(t); if (r.ok || fatto) return dai(r); return copia().then(h => dai(h || r)); },
        () => { clearTimeout(t); copia().then(h => { if (h) dai(h); else if (!fatto) { fatto = true; res(Response.error()); } }); });
    });
    }));
    return;
  }
  const isDoc = req.mode === 'navigate' || url.includes('CARRIER-MANAGER-AV.html') || url.endsWith('/');
  // [giro 1070] la NAVIGAZIONE passa la richiesta del browser cosi' com'e' (cache 'no-cache': rivalida sempre, quindi resta network-first
  //   e l'ultima versione si vede subito). Con una Request ricostruita (cache 'reload') il browser, che all'avvio del service worker
  //   manda gia' in rete la navigazione in parallelo, non poteva riusarla: la pagina arrivava DUE volte (misurato con avvio-1070).
  //   Rosso: __CPM_NO_G1070 non esiste nel service worker; la ritirata e' rimettere la riga di prima.
  const fetchReq = isDoc ? (req.mode === 'navigate' ? new Request(req, { cache: 'no-cache' }) : new Request(url, { cache: 'reload' })) : req;
  e.respondWith(
    fetch(fetchReq)
      .then(r => {
        // [7.46.2 BL-01] cache-on-first-fetch per TUTTI gli asset GET (CDN React/Three/Babel + GLB + icone):
        //   prima si conservava SOLO il documento → CDN irraggiungibile = boot morto (single point of failure E1).
        //   Le risposte CROSS-ORIGIN dei CDN sono OPACHE (type 'opaque', ok=false): si cachano comunque (lecito)
        //   e vengono riservite identiche. Semantica network-first INVARIATA: la cache si usa solo nel .catch.
        if (req.method === 'GET' && (r.ok || r.type === 'opaque')) {
          const clone = r.clone();
          // [giro 1070] la copia in corso si ricorda: l'elenco della pagina (messaggio cpm-cache) arriva spesso PRIMA che la put sia
          //   finita, e il file si riscaricava per intero (misurato: la pagina scaricata due volte a ogni apertura).
          const p = caches.open(CACHE).then(c => c.put(req, clone)).catch(() => {}).then(() => { inCorso1070.delete(req.url); });
          inCorso1070.set(req.url, p);
        }
        return r;
      })
      .catch(() => {
        if (!VERSIONE || req.mode !== 'navigate') return caches.match(req);
        // [giro 120] senza rete una navigazione trova la pagina anche con un ?parametro diverso, poi la radice
        return caches.match(req).then(h => h || caches.match(req, { ignoreSearch: true })).then(h => h || caches.match('./'));
      })
  );
});
