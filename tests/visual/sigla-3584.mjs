#!/usr/bin/env node
/* [giro 3584 · PO-3811] GUARDIANO della sigla nella schermata iniziale — `npm run sigla-3584` (verde e rosso insieme, meno di un minuto). Vuole dist-web fresca.
   Antonio 29/12: «crea una sigla del gioco ed usiamo sempre quella nei video»; la schermata iniziale la suona («Si»).
   A. la home suona «Tutti in campo» dopo il primo tocco, e nient'altro; col gioco in muto o la musica spenta non si sente.
   B. avvio: nessuna musica si scarica prima del primo tocco e il file non pesa piu' del brano di prima.
   C. il file gira senza stacco, senza buchi, a -19 LUFS, e sta nel registro. Rosso __CPM_NO_G3584: il brano d'orchestra di prima.
   (dissolvenze, intro, uscita in carriera e in partita, volume: musica-avvio-430) */
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
import { sito, loud, sleep, ROOT } from './lib/audio-172.mjs'; import { launchBrowser } from './lib/harness.mjs';
const N = 'music/menu/3584-tutti-in-campo', V = 'music/menu/429-a-orchestra', { srv, url } = sito();
async function apri(rosso, cfg) {
  const b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(), rete = [], errs = [];
  p.on('pageerror', e => errs.push(String(e.message).slice(0, 120))); p.on('request', q => { const m = /assets\/audio\/(music\/.*)\.(ogg|mp3)/.exec(q.url()); if (m) rete.push(m[1]); });
  await ctx.addInitScript(([r, c]) => { if (r) window.__CPM_NO_G3584 = true; try { localStorage.setItem('cpm-intro-seen', '1'); if (c) localStorage.setItem('cpm-audio', JSON.stringify(c)); } catch (_e) {} }, [rosso, cfg]);
  await p.goto(url, { waitUntil: 'load', timeout: 60000 }); await p.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 40000 }); await sleep(2500);
  const prima = rete.length; await p.mouse.click(190, 40); const S = () => p.evaluate(() => window.__CPM_MENU429S?.() || null);
  let s = null; for (let i = 0; i < 60; i++) { s = await S(); if (s?.suona) break; if (cfg && i > 16) break; await sleep(500); } const c = await p.evaluate(() => { try { const c = AudioMgr.getCfg(); return { mute: !!c.mute, music: c.on.music }; } catch (_e) { return null; } });
  await b.close(); return { prima, s, rete, errs, c };
}
const [v, r, spenta, muto] = [...await Promise.all([apri(false), apri(true)]), ...await Promise.all([apri(false, { on: { music: false } }), apri(false, { mute: true })])]; srv.close();
const st = [], ok = (n, c, i = '') => st.push([n, !!c, i]);
ok('A la home suona la sigla', v.s?.suona === N && !v.rete.includes(V), JSON.stringify(v.s)); ok('A · il rosso si vede', r.s?.suona === V && !r.rete.includes(N), JSON.stringify(r.s));
ok('A musica spenta: non parte', spenta.c?.music === false && !spenta.s?.suona, JSON.stringify([spenta.c, spenta.s?.suona])); ok('A muto: resta in muto', muto.c?.mute === true, JSON.stringify(muto.c));
const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/audio/LICENZE.json'), 'utf8')).altri, B = n => fs.statSync(path.join(ROOT, 'assets/audio', n)).size;
ok('B nessuna musica prima del primo tocco', v.prima === 0, `${v.prima} file`); ok('B non pesa piu\' di prima', ['.ogg', '.mp3'].every(e => B(N + e) <= B(V + e)), `ogg ${B(N + '.ogg') >> 10} KB (era ${B(V + '.ogg') >> 10})`);
for (const e of ['ogg', 'mp3']) { const f = path.join(ROOT, 'assets/audio', `${N}.${e}`), g = reg[`${N}.${e}`], b = execFileSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '48000', '-f', 'f32le', '-'], { maxBuffer: 1 << 28 }), x = new Float32Array(b.buffer, b.byteOffset, b.length >> 2);
  let buchi = 0; for (let i = 0; i + 4800 < x.length; i += 4800) { let m = 0; for (let j = i; j < i + 4800; j++) m = Math.max(m, Math.abs(x[j])); if (m < 0.01) buchi++; }
  const d = x.slice(1).map((q, i) => Math.abs(q - x[i])).sort(), p99 = d[Math.floor(d.length * .99)], salto = Math.abs(x[0] - x[x.length - 1]), l = loud(f).lufs, dur = x.length / 48000;
  ok(`C ${e}: giro senza stacco, nessun buco, -19 LUFS, nel registro`, !buchi && salto <= p99 && Math.abs(l + 19) < 0.7 && Math.abs(dur - g.durata_s) < 0.06 && g.cc0 && g.byte[e] === B(`${N}.${e}`), `buchi ${buchi} · salto ${salto.toFixed(3)} <= ${p99.toFixed(3)} · ${l} LUFS · ${dur.toFixed(2)} s`); }
ok('pagine senza errori', !v.errs.length && !r.errs.length, [...v.errs, ...r.errs].slice(0, 3).join());
st.forEach(([n, o, i]) => console.log((o ? '✓ ' : '✗ ') + n + (i ? ' — ' + i : ''))); const male = st.filter(x => !x[1]).length;
console.log(male ? `ROSSO sigla-3584: ${male} su ${st.length}` : `VERDE sigla-3584: ${st.length}/${st.length}`); process.exit(male ? 1 : 0);
