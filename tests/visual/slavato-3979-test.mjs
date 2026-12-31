/* slavato-3979 — CON NEBBIA E FOSCHIA IL PUBBLICO DELL'INGRESSO E IL CAMPO 2D TENGONO I LORO COLORI (giro 3979 · PO-4206).
   Antonio 31/12: «ingresso in campo sembra slavato», «colori sbiaditi anche nel campo 2D». Stessa partita di giorno con foschia: verde, rosso (__CPM_NO_G3979) e, come metro, cielo
   sereno. Quattro momenti dell'ingresso (tempo di scena fisso) e il centro del campo 2D: saturazione e contrasto. Il verde deve stare sopra il rosso e vicino al sereno. Misurato: vedi soglie.
   CPM_OUT cartella foto · CPM_TOD · CPM_WX (mist) · CPM_DPR · CPM_BRACCI=verde,rosso,sereno */
import fs from 'node:fs'; const E = process.env;
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const OUT = E.CPM_OUT || 'out/slavato-3979'; fs.mkdirSync(OUT, { recursive: true });
const sv = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), srv = await startServer(), MOM = [4, 9, 15, 22];
const misura = (pg, b64, r) => pg.evaluate(async ([d, r]) => { const im = new Image(); im.src = 'data:image/png;base64,' + d; await im.decode(); const c = document.createElement('canvas'), W = c.width = im.width, H = c.height = im.height, g = c.getContext('2d'); g.drawImage(im, 0, 0);
  const D = g.getImageData(r[0] * W | 0, r[1] * H | 0, r[2] * W | 0, r[3] * H | 0).data; let S = 0, L = 0, L2 = 0, n = 0; for (let i = 0; i < D.length; i += 16) { const M = Math.max(D[i], D[i + 1], D[i + 2]), m = Math.min(D[i], D[i + 1], D[i + 2]), l = 0.2126 * D[i] + 0.7152 * D[i + 1] + 0.0722 * D[i + 2]; S += M ? (M - m) / M : 0; L += l; L2 += l * l; n++; }
  L /= n; return { sat: +(S / n).toFixed(3), lum: +L.toFixed(1), con: +Math.sqrt(L2 / n - L * L).toFixed(1) }; }, [b64, r]);
async function braccio(nome) { const b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 384, height: 853 }, deviceScaleFactor: +(E.CPM_DPR || 1), isMobile: true, hasTouch: true, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(ctx);
  try { await p.addInitScript(o => { window.__CPM_PRESENT = 1; window.__CPM_WALKTEST74 = 1; window.__CPM_GLB = true; window.__CPM_G2794 = 1; window.__CPM_TOD = o.tod; window.__CPM_TIPO206 = 'derby'; if (o.no) window.__CPM_NO_G3979 = 1; try { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); } catch (e) {} }, { s: sv, tod: E.CPM_TOD || 'day', no: nome === 'rosso' });
    await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=${nome === 'sereno' ? 'partly' : (E.CPM_WX || 'mist')}`, { waitUntil: 'load' }); await sleep(1200);
    try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
    await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800); await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_WALK245 = []; }); await p.evaluate(() => window.__CPM_CAREER.playMatch());
    const R = { ing: [] }, T = Date.now(); let k = 0;
    while (Date.now() - T < 260000) { const s = await p.evaluate(() => ({ ph: window.__CPM_PHASE && window.__CPM_PHASE(), c: window.__CPM_CLOCK ? window.__CPM_CLOCK() : 0, s: (window.__CPM_WALK245 || []).length ? window.__CPM_WALK245[window.__CPM_WALK245.length - 1].s : -1, m: window.__CPM_METEO2D23 }));
      if (/matchday|formations/.test(s.ph || '')) await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent) && !/Salta/i.test(b.textContent)); if (x) x.click(); });
      if (s.ph === 'walkout' && k < MOM.length && s.s >= MOM[k]) { const f = await p.screenshot({ type: 'png' }); fs.writeFileSync(`${OUT}/${nome}-ingresso${k + 1}.png`, f); R.ing.push(Object.assign({ s: s.s }, await misura(p, f.toString('base64'), [0, 0.12, 1, 0.42]))); k++; if (k === MOM.length) await p.evaluate(() => { const x = [...document.querySelectorAll('button')].filter(b => b.offsetParent).find(b => /Salta ingresso/i.test(b.textContent)); if (x) x.click(); }); }
      if (s.ph === 'playing' && s.c >= 3) { const f = await p.screenshot({ type: 'png' }); fs.writeFileSync(`${OUT}/${nome}-campo2d.png`, f); const q = await p.locator('[data-cpm="campo2d"]').first().boundingBox(); R.meteo2d = s.m; R.campo = await misura(p, f.toString('base64'), [(q.x + q.width * 0.25) / 384, (q.y + q.height * 0.25) / 853, q.width * 0.5 / 384, q.height * 0.5 / 853]); break; }
      await sleep(120); }
    return R; } catch (e) { return { err: String(e.message || e).slice(0, 200) }; } finally { await b.close(); } }
const BR = (E.CPM_BRACCI || 'verde,rosso,sereno').split(','), R = {}; await Promise.all(BR.map(async n => { R[n] = await braccio(n); console.log(n, JSON.stringify(R[n])); })); srv.close();
const ko = [], med = (r, c) => r.ing.reduce((a, x) => a + x[c], 0) / Math.max(1, r.ing.length);
if (BR.length === 3) { for (const n of BR) if (R[n].err || !R[n].campo || R[n].ing.length < 3) ko.push('non giudicato ' + n + ' ' + (R[n].err || ''));
  if (!ko.length) { const v = R.verde, r = R.rosso, c = R.sereno; console.log('ingresso sat', med(v, 'sat').toFixed(3), med(r, 'sat').toFixed(3), med(c, 'sat').toFixed(3), 'con', med(v, 'con').toFixed(1), med(r, 'con').toFixed(1), med(c, 'con').toFixed(1));
    if (med(v, 'con') < med(r, 'con') * 1.1) ko.push('ingresso: contrasto non migliore del rosso'); if (med(v, 'sat') < med(r, 'sat') * 1.1) ko.push('ingresso: colori non migliori del rosso');
    if (v.campo.sat < c.campo.sat * 0.9) ko.push('campo 2D sbiadito rispetto al sereno'); if (r.campo.sat > c.campo.sat * 0.9) ko.push('il rosso non e\' sbiadito nel campo 2D'); } }
console.log(`${ko.length ? '❌ FAIL' : '✅ PASS'} slavato-3979${ko.length ? ': ' + ko.join(' · ') : ''}`); process.exit(ko.length ? 1 : 0);
