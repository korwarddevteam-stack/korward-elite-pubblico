// [giro 1545 · PO-1772, scelta di Antonio 23/12 15:45 «Sotto il campo (3)»] col testo grande la telecronaca del gioco fluido sta in una
// fascia SOTTO il campo 2D, a sinistra di «Salienti»: non copre giocatori ne' il tasto. 
// Partita di carriera vera (salvataggio S12) col testo grande delle Opzioni (+30%) a 412x915, 360x800 e 360x640, e a testo normale
// a 412x915. Pretende: col testo grande la riga sta sotto il fondo del campo, dentro il riquadro, senza toccare «Salienti»; dal giro
// 3190 (Antonio 27/12) la fascia c'e' anche a testo normale, alta fissa. Rosso CPM_ROSSO=1 (__CPM_NO_G1545): la riga torna sopra il campo. CPM_FOTO=1: foto in out/telecronaca-1545/.
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO=process.env.CPM_ROSSO==='1',FOTO=!!process.env.CPM_FOTO,OUT='out/telecronaca-1545',FL=ROSSO?['__CPM_NO_G1545','__CPM_NO_G3190']:[];if(FOTO)fs.mkdirSync(OUT,{recursive:true});
const CASI=[[412,915,'30'],[360,800,'30'],[360,640,'30'],[412,915,'0']];
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const err = []; const esiti = [];
for (const [W,H,TG] of CASI) {
const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); page.on('pageerror', e => err.push(e.message));
await page.addInitScript(([s,tg,fl]) => { window.__CPM_GLB = false; for(const k of fl)window[k]=1; localStorage.setItem('cpm-match-speed', '2'); localStorage.setItem('cpm-v3', JSON.stringify(s)); localStorage.setItem('cpm-testo-grande', tg); }, [save,TG,FL]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2000);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
for (let i = 0; i < 16; i++) { if (await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing')) break;
  await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent !== null); const x = bs.find(b => /Diplomatico|Siamo pronti|Continua|Chiudi|Prosegui|Avanti|Salta e gioca|Salta formazioni e ingresso/i.test(b.textContent||'')); x && x.click(); }); await sleep(1500); }
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 40000 }).catch(() => {});
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 2311, policy: 'seeded', tickMs: 150 }));
let n=0,bad=0; const t0=Date.now(); let ult=null;
while(Date.now()-t0<60000&&n<4){ const m=await page.evaluate(()=>{const c=document.querySelector('[data-cpm="com661"]');if(!c||window.__CPM_PHASE()!=='playing')return null;
  try{if(c.getAnimations({subtree:true}).some(x=>x.playState==='running'))return null;}catch(e){}/* l'entrata della riga scivola di 14 px: si misura a riga ferma */
  const box=c.closest('[data-cpm="vista3d-box"]'),cv=document.querySelector('[data-cpm="campo2d"]');if(!box||!cv)return null;const r=e=>e.getBoundingClientRect();
  const sal=[...box.querySelectorAll('button')].find(x=>/Salienti|Campo 2D/.test(x.textContent||'')&&!x.dataset.discreto490);
  const a=r(c),q=r(box),k=r(cv),s=sal?r(sal):null;const inter=(u,v)=>u&&v&&!(u.right<=v.left||v.right<=u.left||u.bottom<=v.top||v.bottom<=u.top);
  return {fascia:!!document.querySelector('[data-fascia1545]'),sotto:a.top>=k.bottom-2,dentro:a.bottom<=q.bottom+1&&a.top>=q.top,sal:!!s,tocca:inter(a,s),com:[Math.round(a.top),Math.round(a.bottom)],campo:[Math.round(k.top),Math.round(k.bottom)]};});
  if(m){n++;ult=m;const ok=(m.fascia&&m.sotto&&m.dentro&&m.sal&&!m.tocca);if(!ok){bad++;console.log('  fuori posto '+JSON.stringify(m));}if(FOTO&&n===2)await page.screenshot({path:`${OUT}/${ROSSO?'rosso':'verde'}-${W}x${H}-t${TG}.png`});await sleep(2500);} else await sleep(400);}
await ctx.close(); esiti.push({caso:`${W}x${H} testo ${TG}`,n,bad,ult}); console.log(`${W}x${H} testo ${TG}: ${n} campioni, ${bad} fuori posto · ultimo ${JSON.stringify(ult)}`);
}
await b.close(); srv.close();
if(err.length)console.log('errori: '+err.slice(0,2).join(' | '));
const giud=esiti.every(e=>e.n>=2);const grandiOk=esiti.filter(e=>!/testo 0/.test(e.caso)).every(e=>e.bad===0),normOk=esiti.filter(e=>/testo 0/.test(e.caso)).every(e=>e.bad===0);
const verde=giud&&grandiOk&&normOk&&!err.length;
console.log(`[${ROSSO?'rosso':'verde'}] telecronaca-1545: ${giud?(verde?'col testo grande la riga sta sotto il campo':'difetto'):'NON GIUDICATO'} → ${verde?'VERDE':'ROSSO'}`);
process.exit(ROSSO?((giud&&!grandiOk&&!normOk)?0:1):(verde?0:1));
