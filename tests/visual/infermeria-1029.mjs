#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D molto credibili e di qualita' alta»] GUARDIANO: L'INFERMERIA NON E' UN FONDO BIANCO. La scena
   (InfermeriaStage1018, visita) si monta da sola sul banco (?cpmtest=1, corpi accesi, 412x915), pagina nuova per braccio; foto 4 s dopo che
   il velo si e' alzato (giro 3221: a tempo fisso si fotografava il velo in tutti e due i bracci; velo mai alzato = non giudicato, rosso).
   VERDE: (A) la stanza vestita c'e' (testimone __CPM_INF1018.stanza1029: piastrelle, battiscopa, vinile, controsoffitto con plafoniere);
   (B) la quota di pixel quasi bianchi (tutti i canali >= 228) scende almeno di un terzo rispetto al rosso; (C) nessun errore di pagina.
   ROSSO window.__CPM_NO_G1029I: la stanza di prima. Foto out/infermeria-1029/{prima,dopo}.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OUT = new URL('./out/infermeria-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029I = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => { try { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 })); return true; } catch (e) { return String(e && e.message || e); } }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__CPM_INF1018 && window.__CPM_INF1018.pronta, null, { timeout: 120000 }).catch(() => {});
    R.velo = await page.waitForFunction(() => !_veloAttivo1029(), null, { timeout: 60000 }).then(() => false, () => true);
    await sleep(4000); const buf = await page.screenshot({ type: 'jpeg', quality: 80 }); fs.writeFileSync(new URL(rosso ? 'prima.jpg' : 'dopo.jpg', OUT), buf);
    R.bianco = await page.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] >= 228 && d[i + 1] >= 228 && d[i + 2] >= 228) n++; return +(n / (d.length / 4)).toFixed(3); }, buf.toString('base64'));
    R.m = await page.evaluate(() => ({ pronta: !!(window.__CPM_INF1018 && window.__CPM_INF1018.pronta), stanza: !!(window.__CPM_INF1018 && window.__CPM_INF1018.stanza1029) }));
  }
  R.pe = pe; await ctx.close(); return R;
}
const [V, Ro] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
console.log(JSON.stringify({ V, Ro }));
const ok = x => x.mont === true && x.m && x.m.pronta && !x.velo;
const A = ok(V) && V.m.stanza, B = ok(V) && ok(Ro) && V.bianco <= Ro.bianco * 0.67, C = V.pe.length === 0;
const rossoOk = ok(Ro) && !Ro.m.stanza;
console.log('esiti', JSON.stringify({ A, B, C }), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (A && B && C && rossoOk) console.log(`✅ infermeria-1029 VERDE: pixel quasi bianchi ${(V.bianco * 100).toFixed(1)}% contro ${(Ro.bianco * 100).toFixed(1)}%`);
else { console.log('❌ infermeria-1029 ROSSO'); process.exit(1); }
