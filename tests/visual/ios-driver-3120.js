/* [giro 3120] pilota dentro la pagina, iniettato dal server di ios-simulatore-3120.mjs: gira in Safari del simulatore iPhone e riferisce al server.
   Stati (sessionStorage 'drv'): home → carriera → ricarica → [secondo piano] → partita → fine. Niente tocchi veri (click da codice): l'audio, che
   pretende un gesto vero, qui non si prova. */
(function () {
  if (window.__drv) return; window.__drv = 1; window.__CPM_AUDIO402 = 1; window.__drvViva = 1;
  window.__acs = []; ['AudioContext', 'webkitAudioContext'].forEach(function (k) { var A = window[k]; if (!A) return; var W = function () { var c = new (Function.prototype.bind.apply(A, [null].concat([].slice.call(arguments))))(); window.__acs.push(c); return c; }; W.prototype = A.prototype; try { window[k] = W; } catch (e) {} });
  var S = function () { try { return JSON.parse(sessionStorage.getItem('drv') || '{}'); } catch (e) { return {}; } };
  var set = function (o) { var s = S(); for (var k in o) s[k] = o[k]; sessionStorage.setItem('drv', JSON.stringify(s)); };
  var rep = function (ev, d, shot) { try { fetch('/__rep', { method: 'POST', body: JSON.stringify({ ev: ev, d: d || {}, shot: shot || null, t: Date.now() }), keepalive: true }); } catch (e) {} };
  window.addEventListener('error', function (e) { rep('pageerror', { m: String(e.message).slice(0, 240), f: String(e.filename).slice(-60), l: e.lineno }); });
  window.addEventListener('unhandledrejection', function (e) { rep('rejection', { m: String(e.reason && e.reason.message || e.reason).slice(0, 240) }); });
  document.addEventListener('visibilitychange', function () { rep('visibilita', { stato: document.visibilityState, stessaPagina: !!window.__drvViva }); });
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var until = async function (f, ms) { var end = Date.now() + ms; while (Date.now() < end) { try { var v = f(); if (v) return v; } catch (e) {} await sleep(300); } return null; };
  var clickText = function (rx) { var b = [].slice.call(document.querySelectorAll('button')).find(function (x) { return rx.test((x.textContent || '').trim()); }); if (b) { b.click(); return true; } return false; };
  var root = function () { var r = document.getElementById('root'); return r && r.children.length > 0; };
  var snap = function () { var s = window.__CPM_CAREER.snapshot(); return { nome: s.name, stagione: s.season, settimana: s.week, ovr: s.ovr, club: s.club && s.club.n }; };
  var fps = function (ms) { return new Promise(function (res) { var n = 0, t0 = performance.now(); (function f() { n++; if (performance.now() - t0 < ms) requestAnimationFrame(f); else res(+(n / ((performance.now() - t0) / 1000)).toFixed(1)); })(); }); };
  async function run() {
    var st = S().stage || 'home';
    if (S().bg === 'atteso') { rep('ritorno-secondo-piano', { paginaRicaricata: true, stage: st }); set({ bg: 'fatto' }); }
    if (st === 'home') {
      await until(root, 120000); await sleep(2500);
      var c = document.createElement('canvas'), c2 = document.createElement('canvas'); var d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)'; document.body.appendChild(d);
      var cs = getComputedStyle(d); var caps = { ua: navigator.userAgent, webgl2: !!c.getContext('webgl2'), webgl1: !!c2.getContext('webgl'), audioCtx: !!(window.AudioContext || window.webkitAudioContext), serviceWorker: 'serviceWorker' in navigator, indexedDB: !!window.indexedDB, innerW: innerWidth, innerH: innerHeight, dpr: devicePixelRatio, safeTop: cs.paddingTop, safeBottom: cs.paddingBottom, scrollOrizzontale: document.documentElement.scrollWidth > innerWidth + 1, titolo: document.title };
      d.remove(); rep('home', caps, 'home'); set({ stage: 'carriera' }); location.href = '/CARRIER-MANAGER-AV.html?cpmtest=1'; return;
    }
    if (st === 'carriera' || st === 'ricarica') {
      if (st === 'carriera' && !localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', window.__DRV_SAVE);
      await until(root, 120000); await sleep(1500); clickText(/continua/i);
      if (!await until(function () { return window.__CPM_CAREER; }, 90000)) { rep('carriera-ko', { m: 'carriera non montata' }, 'carriera-ko'); set({ stage: 'partita' }); location.reload(); return; }
      await sleep(1200); var a = snap();
      if (st === 'carriera') { set({ A: a }); rep('carriera', a, 'carriera'); set({ stage: 'ricarica' }); location.reload(); return; }
      var A = S().A; rep('salvataggio', { prima: A, dopoRicarica: a, uguali: JSON.stringify(A) === JSON.stringify(a) });
      try { window.__CPM_CAREER.dismiss(); } catch (e) {}
      try { window.__CPM_CAREER.apriGala(); } catch (e) { rep('gala-ko', { m: String(e.message) }); }
      var okg = await until(function () { return window.__CPM_GALAFOV137; }, 150000); await sleep(3500);
      var cv = [].slice.call(document.querySelectorAll('canvas')).map(function (x) { return { w: x.width, h: x.height }; }).slice(0, 2);
      var f = await fps(4000); rep('scena-3d', { montata: !!okg, canvas: cv, fps: f }, 'scena-3d');
      set({ bg: 'atteso', stage: 'partita' }); window.__drvViva = 1; rep('chiedi-secondo-piano', {}); await sleep(60000);
      rep('secondo-piano-senza-risposta', {}); set({ bg: 'fatto' }); location.reload(); return;
    }
    if (st === 'partita') {
      if (!S().avviata) { localStorage.removeItem('cpm-v3'); set({ avviata: 1 }); location.reload(); return; }
      await until(root, 120000); await sleep(1500);
      if (!await until(function () { return clickText(/nuova carriera/i); }, 30000)) { rep('partita-ko', { m: 'Nuova carriera non trovato' }, 'partita-ko'); set({ stage: 'fine' }); location.reload(); return; }
      await sleep(900); var i = document.querySelector('input[type="text"],input:not([type])'); if (i) { var sv = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set; sv.call(i, 'Prova iPhone'); i.dispatchEvent(new Event('input', { bubbles: true })); }
      await until(function () { return clickText(/INIZIA I PROVINI/i); }, 20000); await sleep(600);
      if (!await until(function () { return clickText(/Inizia il provino/i); }, 60000)) { rep('partita-ko', { m: 'Inizia il provino non trovato' }, 'partita-ko'); set({ stage: 'fine' }); location.reload(); return; }
      var visti = {}, m0 = null, m1 = null, hl = false, end = Date.now() + 300000;
      while (Date.now() < end) {
        var ph = window.__CPM_PHASE ? window.__CPM_PHASE() : null; var m = window.__CPM_CLOCK ? window.__CPM_CLOCK() : null;
        if (ph && !visti[ph]) { visti[ph] = 1; rep('fase', { fase: ph, minuto: m }, 'fase-' + ph); }
        if (ph === 'playing' && m0 == null && m != null) m0 = { m: m, t: Date.now() };
        if (m0 && m != null && m > m0.m) m1 = { m: m, t: Date.now() };
        if (ph && /^hl_(choose|result)$/.test(ph)) { hl = true; await sleep(1800); rep('highlight', { fase: ph }, 'highlight-3d'); break; }
        await sleep(700);
      }
      rep('partita', { fasiViste: Object.keys(visti), highlight3D: hl, minutoIniziale: m0 && m0.m, minutoFinale: m1 && m1.m, secondiPerMinuto: (m0 && m1 && m1.m > m0.m) ? +(((m1.t - m0.t) / 1000) / (m1.m - m0.m)).toFixed(2) : null, fps: await fps(3000), audio: { creati: window.__acs.length, stati: window.__acs.map(function (c) { return c.state; }), nota: 'senza tocco vero iOS lascia il contesto sospeso' } });
      set({ stage: 'fine' }); rep('fine', {}); return;
    }
  }
  run().catch(function (e) { rep('driver-ko', { m: String(e && e.message || e) }); });
})();
