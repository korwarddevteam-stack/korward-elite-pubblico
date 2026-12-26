#!/usr/bin/env node
/* [giro 1610 · PO-1837] SONDA A PASSI DI TEMPO delle braccia fuori partita. La sonda braccia-cens-1580 gira in tempo vero: sul banco sono 10-20
   disegni in 12 secondi, e un gomito storto per mezzo secondo si perde. Qui l'orologio della pagina e' finto: aperta la scena, si va avanti a
   passi di 1/30 di secondo e si disegna davvero solo il fotogramma da guardare. Le righe misurate sono quelle di aggancio1580 (stesse colonne).
   Uso: node braccia-passi-1610.mjs scena[,scena]   CPM_SEC (20)   CPM_FOTO=2,4.5 foto a quei secondi dall'apertura   CPM_ZOOM=<corpo> foto
   ingrandita su quel corpo con la stessa camera   CPM_FLAG=__X,__Y   CPM_PROPS='{"tipo":"derby"}'   CPM_ETI=etichetta dei file d'uscita. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import fs from 'node:fs';
const D88 = { frase1: '', frase2: '', frase: '', parole: '', brindisi: 'A noi!', chi: 'Il presidente', capRuolo: 'Il presidente', capNome: 'presidente|campagna', ids: [], vr: 1, scelte: null, tipo: 'grazie', luogo: 'trattoria', testata: 'Il grazie del club' };
SCENE.cena = ['DiscorsoStage2588', { club: 'sal', avatarId: 0, heroNum: 77, heroName: 'Marco Valenti', mister: { name: 'Carlo Bruni' }, compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel'].map(n => ({ name: 'A. ' + n })), dati: D88 }, 915];
export const OUT = process.env.OFF_OUT || '/tmp/off/';
const src = fs.readFileSync(new URL('./braccia-cens-1580.mjs', import.meta.url), 'utf8');
const i0 = src.indexOf('function aggancio1580()'), i1 = src.indexOf('\nasync function misura(');
if (i0 < 0 || i1 < 0) throw new Error('aggancio1580 non trovato in braccia-cens-1580.mjs');
const AGG = src.slice(i0, i1).replace('return R(s, cm); }; return r; };', 'const P = window.__P1610; if (P && s && s.isScene) { P.r = r; P.s = s; P.c = cm; if (P.salta) return; } return R(s, cm); }; return r; };');
if (!AGG.includes('__P1610')) throw new Error('disegno non agganciato');
export function orologio1610() { /* performance.now, Date.now, requestAnimationFrame e timer su un orologio solo; `passo(ms)` lo porta avanti a mano */
  const pn = performance.now.bind(performance), dn = Date.now, raf = window.requestAnimationFrame.bind(window), sti = window.setInterval.bind(window);
  const P = window.__P1610 = { t: 0, mano: false, salta: false, q: new Map(), tm: new Map(), n: 1 }; const d0 = dn(), p0 = pn();
  performance.now = () => P.mano ? P.t : (P.t = pn() - p0); Date.now = () => Math.round(d0 + performance.now());
  window.requestAnimationFrame = f => { const id = P.n++; P.q.set(id, f); return id; }; window.cancelAnimationFrame = id => { P.q.delete(id); };
  const tim = (f, ms, rip, a) => { const id = P.n++; P.tm.set(id, { f, a, t: performance.now() + (+ms || 0), rip: rip ? Math.max(4, +ms || 0) : 0 }); return id; };
  window.setTimeout = (f, ms, ...a) => tim(f, ms, 0, a); window.setInterval = (f, ms, ...a) => tim(f, ms, 1, a); window.clearTimeout = window.clearInterval = id => { P.tm.delete(id); };
  const timer = () => { const t = performance.now(); for (const [id, x] of [...P.tm]) if (x.t <= t && P.tm.has(id)) { if (x.rip) x.t = t + x.rip; else P.tm.delete(id); try { typeof x.f === 'function' ? x.f(...x.a) : 0; } catch (e) { P.err = String(e); } } };
  const quadro = () => { const q = [...P.q.values()]; P.q.clear(); const t = performance.now(); for (const f of q) try { f(t); } catch (e) { P.err = String(e); } };
  P.passo = ms => { P.mano = true; P.t += ms; timer(); quadro(); };
  sti(() => { if (!P.mano) timer(); }, 4); const giro = () => { if (!P.mano) quadro(); raf(giro); }; raf(giro); }
export async function apri(b, porta, nome, { flag = [], props = {}, sec = 20, foto = [], zoom = null, eti = '', passo = 1000 / 30, dsf = 1, pagina = null, conta = null } = {}) {
  const [comp, pr, alto] = nome === 'sala' ? ['SalaStampa1187', { avatarId: 3, club: { id: 'mer', n: 'FC Merseyside', a: 'MER', c: '#8e1f33', c2: '#f0b33a', lg: 'Premier Division' }, ctx: 'win', eroe: 'Carrascito', partita: { hs: 2, as: 1 }, opp: 'Test' }] : SCENE[nome]; fs.mkdirSync(OUT, { recursive: true });
  const ctx = await b.newContext({ viewport: { width: +(process.env.OFF_W||1920), height: +(process.env.OFF_H||1080) }, deviceScaleFactor: +(process.env.OFF_DSF||dsf) }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (pagina) await pagina(page); if (conta) await page.addInitScript(f => { window.__C1610 = new Function(f); }, conta); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([f, LUCE]) => { window.__CPM_GLB = true; window.__CPM_EROE23 = { nome: 'Marco Korward', volto: null, avatarId: 0, ruolo: 'Attaccante' }; window.__B80_OFF = 1; window.__LUD=LUCE[0];window.__LUA=LUCE[1]; for (const k of f) window[k] = 1; }, [flag, (process.env.OFF_LUCE || '1,1').split(',').map(Number)]); await page.addInitScript(orologio1610); await page.addInitScript({ content: AGG + '\naggancio1580();' });
  await page.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000, polling: 200 }).catch(() => {});
  await sleep(800);
  const v23 = await page.evaluate(() => new Promise(r => { try { _caricaVolti23(); } catch (e) {} const t0 = Date.now(); const k = () => (VOLTI23.idx || Date.now() - t0 > 30000) ? r(VOLTI23.stato) : requestIdleCallback ? setTimeout(k, 100) : 0; k(); }));
  console.log('volti23', nome, v23);
  const mont = await page.evaluate(([comp, props]) => { try { const C = window[comp] || eval(comp); const cl=k=>typeof props[k]==='string'?(CLUBS.find(c=>c.id===props[k])||null):null; for(const k of ['club','opp']) if(typeof props[k]==='string'){const q=cl(k); if(!q) throw new Error('club '+props[k]); props[k]=q;} if(props.volto!=null){window.__CPM_EROE23.avatarId=props.avatarId;} document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'el1610'; el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, { ...pr, ...props }]);
  /* i corpi arrivano in tempo vero: il conto a mano parte al primo disegno con un corpo visibile */
  const t0 = Date.now(); let su = false; while (Date.now() - t0 < 90000) { su = await page.evaluate(() => { const P = window.__P1610; if (!P.s) return false; let n = 0; P.s.traverseVisible(o => { if (o.isSkinnedMesh) n++; }); if (n) { P.mano = true; P.salta = true; const S = window.__B80; S.on = true; S.righe = []; S.fot = 0; performance.now(); S.t0 = P.t; } return n > 0; }); if (su) break; await sleep(100); }
  const files = []; if (mont === true && su) { const N = Math.round(sec * 1000 / passo); let k = 0; const F = [...foto].sort((x, y) => x - y);
    while (k < N) { const pf = F.length ? Math.round(F[0] * 1000 / passo) : N; const fino = Math.min(N, pf, k + 60);
      await page.evaluate(async ([n, p]) => { for (let i = 0; i < n; i++) { window.__P1610.passo(p); if (window.__C1610) window.__C1610(); await new Promise(r => { const m = new MessageChannel(); m.port1.onmessage = r; m.port2.postMessage(0); }); } }, [fino - k, passo]); k = fino;
      if (F.length && k === pf) { const s = F.shift(); const z = zoom == null ? [null] : zoom; for (const id of z) { const d = await page.evaluate(id => { const P = window.__P1610, S = window.__B80, on = S.on; S.on = false; P.salta = false; const c = P.c; let rec = null;
            if (id != null) { const el = P.r.domElement, W = el.width, H = el.height; P.s.traverseVisible(o => { if (o.isSkinnedMesh && o.skeleton._b80 && o.skeleton._b80.id === id) rec = o.skeleton; }); if (rec) { c.updateMatrixWorld(true); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const v = new THREE.Vector3(); for (const bn of rec.bones) { if (/thigh|calf|foot|ball|toe|ik/i.test(bn.name)) continue; bn.getWorldPosition(v).project(c); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
                const l = Math.max((x1 - x0) * W, (y1 - y0) * H) / 2 * 1.35, cx = (x0 + x1) / 2 * W / 2 + W / 2, cy = H / 2 - (y0 + y1) / 2 * H / 2; c.setViewOffset(W, H, cx - l / 2, cy - l * H / W / 2, l, l * H / W); } }
            if(!P._lu){P._lu=1;P.info=[];P.s.traverse(o=>{if(o.isLight){P.info.push(o.type+':'+o.intensity.toFixed(2)+(o.castShadow?'S':''));if(o.isDirectionalLight){o.intensity*=(window.__LUD||1);if(o.shadow)o.shadow.radius=6;}else if(o.isAmbientLight||o.isHemisphereLight)o.intensity*=(window.__LUA||1);}});}P.r.render(P.s, c); const u = P.r.domElement.toDataURL('image/jpeg', 0.92); if (rec) c.clearViewOffset(); P.salta = true; S.on = on; return u; }, id);
          if (process.env.OFF_SEQ) { const f = `${OUT}${String(pf).padStart(5,'0')}.jpg`; fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); continue; } const f = `${OUT}${nome}${eti}-${s}s${id != null ? '-c' + id : ''}.jpg`; fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); files.push(f); } } } }
  const r = await page.evaluate(() => window.__B80 || {}); r.pe = pe; console.log('luci',await page.evaluate(()=>window.__P1610.info)); r.mont = mont; r.su = su; r.err1610 = await page.evaluate(() => window.__P1610.err || null); r.files = files; await ctx.close();
  fs.writeFileSync(`${OUT}${nome}${eti}.json`, JSON.stringify(r)); return r; }
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const E = process.env, srv = await startServer(), b = await launchBrowser();
  const op = { flag: (E.CPM_FLAG || '').split(',').filter(Boolean), props: JSON.parse(E.CPM_PROPS || '{}'), sec: +(E.CPM_SEC || 20), foto: (E.CPM_FOTO || '').split(',').filter(Boolean).map(Number), zoom: E.CPM_ZOOM ? E.CPM_ZOOM.split(',').map(x => x === '-' ? null : +x) : null, eti: E.CPM_ETI || '', dsf: +(E.CPM_DSF || 1) };
  await Promise.all((process.argv[2] || Object.keys(SCENE).join(',')).split(',').map(async n => { const r = await apri(b, srv.address().port, n, op); console.log(`${n}: su ${r.su} · disegni ${r.fot || 0} · corpi ${Object.keys(r.corpi || {}).length} · righe ${(r.righe || []).length}${r.mont !== true ? ' · ' + r.mont : ''}${r.err ? ' · ' + r.err : ''}${r.err1610 ? ' · ' + r.err1610 : ''}${r.pe.length ? ' · errori ' + r.pe[0] : ''}`); }));
  await b.close(); srv.close(); }
